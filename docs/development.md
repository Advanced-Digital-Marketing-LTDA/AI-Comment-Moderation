# Development

AICommentModeration.com is an English-language guide to choosing an AI-assisted comment moderation workflow, with prerendered Astro pages, review pages and small local interactions. It contains ten fictional scenarios, a workflow chooser, a review checklist, current YouTube native options and a disclosed Moderaty product section.

## Run locally

Use Node 24.19.0 and npm 11.9.0. No account or provider credentials are required.

```sh
npm ci
npm run dev -- --port 4321
```

The Astro npm scripts run the Astro CLI with `node --env-file=astro.env`, which sets ASTRO_TELEMETRY_DISABLED=1 without shell-specific environment assignments unless the environment already sets it; a value already set in the environment wins. astro.config.mjs loads an optional `.env`. `npm run build` runs `astro build`, then scripts/generate-hosting.mjs and scripts/check-output.mjs (both with an optional `.env`), and stops at the first failing stage. `npm run preview` serves the built output on loopback; `npm start` runs the production Node server (port 8080 by default).

The ordinary `npm test` suite includes deterministic tests and four real fast-check properties. `test:dom` checks the compiled browser scripts against a DOM implementation and creates a self-contained preview at `deliverables/AICommentModeration-preview.html`. Open that HTML file in a browser to inspect the guide without a server. It includes all styles/scripts and remains noindex.

For real browser checks, install Playwright's Chromium or use an existing Chromium. This example uses a POSIX shell:

```sh
npx playwright install chromium
CHROMIUM_PATH=/path/to/chromium npm run test:e2e
```

In Windows PowerShell, set `$env:CHROMIUM_PATH = 'C:\path\to\chrome.exe'`, then run `npm run test:e2e`. CHROMIUM_PATH is optional; the default uses Playwright's installed Chromium.

The Playwright suite starts its own preview at port 4531. It covers interaction, routing, no-JS, responsive widths and axe checks. A suitable execution environment must permit the server/browser. Do not reinterpret a launch failure as a passed test. The full verification chain is in docs/verification.md; property replay is in docs/testing-invariants.md.

## Project files

- `src/pages/index.astro`: one guide with stable S01–S11 anchors
- `src/data/scenarios.mjs`: versioned fictional fixtures
- `src/lib/scenario-rules.mjs`: deterministic preset and workflow rules
- `src/lib/site-config.mjs`: exact-origin, canonical and external-link policy
- `tests/fixture-policy.mjs`: independent literal 10×2 outcome oracle
- `scripts/check-output.mjs`: built HTML/asset/canonical/privacy contracts
- `scripts/verify-fault.mjs`: two deliberately wrong disposable copies that must fail
- `src/lib/build-provenance.mjs`: strict safe source marker and independent file-digest verification
- `tests/helpers/property-options.mjs`: strict property-test control helper, kept verbatim from [Site-Bootstrap-ADM at 916df29d](https://github.com/Bonobo791/Site-Bootstrap-ADM/commit/916df29d7410b4a9a5048ed69819b5da448a2ecf)
- `docs/content-evidence.md`: content sources and limits

The standalone Node server adapter is selected. No CMS generation, database, account, form, analytics, cookies, OAuth or model API is selected. The explorer computes fixed fictional decisions locally. All ten cases and both mode explanations are in HTML. Checklist state lasts only in the tab. The guide sends no runtime third-party requests.

Original CSS, workflow illustration, icon and social SVG/PNG were authored for this project. No platform logos, user comments, customer data, copied testimonials or external fonts are used.
