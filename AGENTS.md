# Repository guidance

This project is AICommentModeration.com's static guide. Follow docs/project-specification.md and preserve the owner's README heading and description.

## Stack

Use Node 24.19.0, npm 11.9.0 and Astro 7.3.6 with the committed npm lockfile (npm ci). Content is prerendered by Astro and served by its standalone Node adapter on port 8080. Runtime routes provide /healthz, /build.json and a 404 fallback. Do not introduce nginx or TinaCMS. Coolify builds the Dockerfile; settings, release and rollback are in docs/coolify.md. Keep docs/routes.md and docs/environment.md current. The repository is licensed under PolyForm Shield 1.0.0 (LICENSE; COMMERCIAL.md for other uses).

## Scope and branches

Branch new work from current main and preserve unrelated edits. Do not commit, push, merge, deploy, change DNS, create provider accounts or spend without the corresponding approval. Never force-push by default. Source publication, release and production changes each require their own dated authority.

## Verification

Run npm ci, npm run check, npm run lint, npm run format:check, npm test, npm run test:fault, npm run build, npm run test:dom and npm run test:e2e (details in docs/verification.md). The normal Node suite must discover the actual fast-check properties. Keep independent invariants and known faults in docs/testing-invariants.md. Preserve replay validation and existing assertions. Scoped Stryker with --ignoreStatic applies to the domain logic; preserve its scope and the reviewed survivor/property participation accounting in docs/verification.md.

Record results against the tested source state and environment. Prior CI success does not verify new local edits. Inspect real mobile/desktop screenshots for UI changes, keyboard focus, 200% zoom and assistive-technology behavior. Browser/DOM/container/production observations are separate gates; never reinterpret blocked startup as a passing test.

Preserve established test contracts and thresholds. Validate review findings against current source and reproduce behavioral defects before fixes. Generated output, dependencies, reports and real environment files stay ignored; do not hand-edit generated CSP/build output to hide failures.

## Boundaries

Fixtures are fictional. No CMS, account, form, tracker, OAuth, model API, external inference, real channel access, database or paid service is selected. Keep source strings rendered as text and editorial destinations allowlisted. Do not copy another project's brands, domains, recipients, identifiers, credentials or private data. Do not claim independent product reviews, guaranteed accuracy or Moderaty support beyond its documented YouTube comment surface.

Builds emit indexable pages; only error pages are noindex. A build does not authorize publication. A public commit marker contains only schemaVersion 1, a validated source SHA or null for an unidentified build and relative public output paths with SHA-256 digests; it must not contain account/build-system credentials or repository paths. Analytics stays absent and all routes are ineligible. Adding collection or provider behavior requires its selected contract and authority.

## Handoff

Report changed behavior, exact commands/results, current local source identity and pending operator/release checks. Manual accessibility/visual review and actual Coolify/proxy/TLS/DNS/release/recovery evidence remain pending. No owner license, legal or contact gate applies to this site (owner decision, 15 October 2026). Local green, a source push or health 200 cannot establish a public release.

## Global Rules

### Scope discipline

Change only what I explicitly ask you to change. Never remove, restyle, or "clean up" anything else (design, images, animations, layout, code, settings). If I ask for a text rewrite, touch text only. Standard development steps the repo requires (tests, evidence, checks) are expected; this rule means never changing or removing existing work based on assumptions about what I meant.

### Confirm first

For any task that modifies something (files, sites, code, settings), first list exactly what you will change and what you will leave untouched, then wait for my approval before doing it.

### Tests

Test core mechanics, not scenarios. Test each mechanic in isolation with invariants (rules that always hold) and metamorphic properties (change one input, check the direction of the result) over generated inputs. Never assert on one named scenario, date, seed or exact outcome. Every test must fail when its mechanic is broken.
