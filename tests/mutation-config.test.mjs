import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));

test('the lint gate includes both operational TypeScript routes', async () => {
  const { ESLint } = await import('eslint');
  const eslint = new ESLint();
  for (const file of ['src/pages/robots.txt.ts', 'src/pages/sitemap.xml.ts']) {
    assert.equal(await eslint.isPathIgnored(file), false, file);
    const config = await eslint.calculateConfigForFile(file);
    assert.ok(config.languageOptions.parser.parseForESLint, file);
  }
});

test('mutation dependencies and scripts use exact official versions and keep the property controls', async () => {
  const manifest = await readJson('package.json');
  assert.equal(manifest.devDependencies['@stryker-mutator/core'], '10.0.0');
  assert.equal(manifest.devDependencies['@stryker-mutator/tap-runner'], '10.0.0');
  const stryker =
    'node --env-file=stryker.env node_modules/@stryker-mutator/core/bin/stryker.js run stryker.config.json';
  for (const [name, suffix] of [
    ['test:mutation', ''],
    ['test:mutation:dry', ' --dryRunOnly'],
  ]) {
    const script = manifest.scripts[name];
    assert.match(
      script,
      /^node -e ".*process\.env\.FC_PATH !== undefined.*process\.exit\(1\).*" && /,
      name,
    );
    assert.ok(script.endsWith(` && ${stryker}${suffix}`), name);
  }
  const { parseEnv } = await import('node:util');
  assert.deepEqual(parseEnv(await readFile('stryker.env', 'utf8')), {
    FC_SEED: '20261006',
    FC_NUM_RUNS: '100',
  });
});

test('mutation scope includes both real policy modules and all independent policy properties', async () => {
  assert.ok(existsSync('stryker.config.json'), 'Scoped Stryker configuration is missing');
  const config = await readJson('stryker.config.json');
  assert.deepEqual(config.mutate, ['src/lib/site-config.mjs', 'src/lib/scenario-rules.mjs']);
  assert.equal(config.testRunner, 'tap');
  assert.deepEqual(config.plugins, ['@stryker-mutator/tap-runner']);
  assert.equal(config.coverageAnalysis, 'perTest');
  assert.equal(config.ignoreStatic, true);
  assert.equal(config.concurrency, 1);
  assert.equal(config.incremental, false);
  assert.equal(config.inPlace, false);
  assert.deepEqual(config.tap.testFiles, [
    'tests/config.test.mjs',
    'tests/scenarios.test.mjs',
    'tests/actual-contracts.pbt.test.mjs',
  ]);
  assert.deepEqual(config.tap.nodeArgs, [
    '--test-reporter=tap',
    '-r',
    '{{hookFile}}',
    '{{testFile}}',
  ]);
  assert.equal(config.tap.forceBail, true);
  assert.deepEqual(config.reporters, ['clear-text', 'progress', 'html', 'json']);
  assert.equal(config.htmlReporter.fileName, 'reports/mutation/index.html');
  assert.equal(config.jsonReporter.fileName, 'reports/mutation/mutation.json');
  assert.deepEqual(config.thresholds, { high: 80, low: 60, break: null });
  assert.equal(config.mutator?.excludedMutations?.length ?? 0, 0);
  for (const generated of [
    'dist/**',
    'node_modules/**',
    '.astro/**',
    'evidence/**',
    'deliverables/**',
    'reports/**',
    'test-results/**',
    'playwright-report/**',
    'deploy/generated/**',
  ])
    assert.ok(
      config.ignorePatterns.includes(generated),
      `${generated} must stay outside the sandbox`,
    );
});
