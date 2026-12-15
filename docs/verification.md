# Verification

Run these from the repository root with Node 24.19.0 and npm 11.9.0, in order:

```sh
npm ci
npm run check
npm run lint
npm run format:check
npm test
npm run test:fault
npm run build
npm run test:dom
npm run test:e2e
```

- `npm test` runs the deterministic tests and the four real fast-check properties. `FC_NUM_RUNS=1000 npm run test:property` is a focused higher-sampling check; it does not repair an incorrect oracle. Replay controls are in docs/testing-invariants.md.
- `npm run test:fault` must detect both deliberately wrong disposable copies (canonical query leak and prize-action-to-allow).
- `npm run build` fails unless the built HTML, assets, canonical, privacy and marker contracts pass.
- `npm run test:dom` checks the compiled browser scripts and packages the noindex offline preview.
- `npm run test:e2e` runs the Chromium/axe suite against its own loopback preview. A browser that cannot start is a blocked check, not a pass.

## Container

Build and smoke-test the Node image with the local preview container commands in docs/coolify.md. scripts/smoke-host.mjs checks the loopback container's source/artifact identity, root/assets/health, genuine 404 responses, CSP and security headers, and indexing metadata.

GitHub Actions (.github/workflows/checks.yml) runs the source chain above in one job and builds and smoke-tests the image in a second job, both on the exact checked-out SHA, with read-only permissions and no image push or deployment. Browser diagnostics and screenshots are kept for 7 days. scripts/ci-policy.mjs and its tests reject unapproved actions, triggers, artifact paths and publication commands.

## Mutation

`npm run test:mutation:dry` and `npm run test:mutation` run Stryker 10.0.0 with stryker.config.json. The scope is src/lib/site-config.mjs and src/lib/scenario-rules.mjs, tested by tests/config.test.mjs, tests/scenarios.test.mjs and tests/actual-contracts.pbt.test.mjs, with perTest coverage, ignoreStatic=true, concurrency 1 and no in-place or incremental execution. stryker.env supplies FC_SEED=20261006 and FC_NUM_RUNS=100 unless already set, and both scripts refuse to run when FC_PATH is set. Reports go to the ignored reports/mutation/ directory. High 80/low 60 are display bands; break:null means each run needs reviewed accounting.

Reviewed accounting from the scoped run of 6 October 2026: 154 of 156 mutants killed, with two equivalent survivors in site-config.mjs, #109 (`url.origin !== PRODUCTION_ORIGIN` replaced with false) and #111 (`url.pathname !== '/'` replaced with false). Both are equivalent under the preceding exact raw-input guard, which only lets the two literal approved apex strings through. The report credits all kills to the deterministic config and scenario files; the property file covered 133 of 156 mutants with zero credited first kills because the TAP runner stops at the first killing file. That records reported credit, not that the properties cannot detect those faults.

## What these checks do not establish

Manual mobile/desktop screenshot review, true 200% zoom, visible focus and assistive-technology behavior are separate checks. Local, CI and container results do not establish Coolify, proxy, TLS, DNS, served identity, log retention or rollback behavior on a public host; those are in docs/coolify.md. A source push, a passing CI run or a health 200 is not a public release.
