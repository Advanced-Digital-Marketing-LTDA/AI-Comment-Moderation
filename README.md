# AI-Comment-Moderation

AI Comment Moderation website.

Source for [AICommentModeration.com](https://aicommentmoderation.com), an English-language guide to choosing an AI-assisted comment moderation workflow. Astro prerenders the guide; a standalone Node server serves it with local browser interactions.

## How it works

Readers can select one of ten fictional comments and compare cautious and stricter review policies. The explorer displays predefined decisions, reasons and missing context using local rules. Its label, "Illustrative rules, not a live AI prediction," describes the behavior: it does not run an AI model or moderate a real comment.

The workflow chooser covers YouTube, social platforms, websites/CMSs and API-based workflows. The site presents my reviews of AI comment moderation tools; its Moderaty section covers top-level YouTube comments only. The six-item checklist keeps state in the current tab without writing browser storage. All ten examples and both policy explanations remain readable when JavaScript is unavailable.

## What's included

- One responsive guide with section navigation, FAQs, sources and ownership/privacy information
- Fictional examples, the workflow chooser, review checklist and print styles
- Canonical metadata, robots.txt, a sitemap of every page, llms.txt, social assets and a real 404 page
- A Dockerfile and nonroot standalone Astro/Node server with security headers, a health check and an artifact identity marker
- Unit tests, fast-check properties, deliberate-fault checks, compiled-DOM tests, Playwright/axe browser checks and container CI
- Development, deployment, verification, route, environment and data-lifecycle documentation in [docs/](docs/)

There is no CMS, account system, contact form, database, analytics collector, model API or platform connection. No provider credentials are required. The guide makes no moderation-accuracy or ranking guarantee.

## Stack

Node **24.19.0** and npm **11.9.0**, as pinned in [.node-version](.node-version) and [package.json](package.json). Astro **7.3.6** and @astrojs/node **11.1.6** build prerendered content in `dist/client/` and a standalone server in `dist/server/`. The Node container runs as the node user on port **8080**, with runtime `/healthz` and `/build.json` routes and a real 404 fallback. There is no nginx or TinaCMS. Coolify builds it from the [Dockerfile](Dockerfile); settings, release and rollback steps are in [docs/coolify.md](docs/coolify.md).

## Commands

| Task    | Command                                                                                                                                                 |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Install | `npm ci`                                                                                                                                                |
| Dev     | `npm run dev` (http://127.0.0.1:4321)                                                                                                                   |
| Build   | `npm run build` (builds `dist/` and checks the built output)                                                                                            |
| Start   | `npm start` (production server on port 8080; set HOST and PORT to change it)                                                                            |
| Verify  | `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, `npm run test:fault`, then after a build `npm run test:dom` and `npm run test:e2e` |

`npm run test:e2e` needs Chromium (`npx playwright install chromium`). The full chain, the container smoke test and mutation testing are in [docs/verification.md](docs/verification.md); local development details are in [docs/development.md](docs/development.md).

## Builds

`npm run build` emits indexable HTML for the guide and review pages (the 404 page stays noindex); robots.txt allows crawling and lists the sitemap. SITE_URL accepts only https://aicommentmoderation.com, with an optional trailing slash. SITE_COMMIT is optional; an invalid SHA fails the build, and a build without it records commit:null. The runtime `/build.json` route serves the source SHA and SHA-256 digests of public output files with noindex/no-store. See [.env.example](.env.example) for the build settings.

## License

AI-Comment-Moderation is licensed under the [PolyForm Shield License 1.0.0](LICENSE).
Commercial use is permitted when it complies with that license. For uses not
permitted by PolyForm Shield, see [commercial licensing](COMMERCIAL.md).
Third-party components keep their own licenses.
