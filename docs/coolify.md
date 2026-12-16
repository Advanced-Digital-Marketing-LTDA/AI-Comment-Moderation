# Deployment and rollback on Coolify

Use the Dockerfile build pack. Astro 7.3.6 and @astrojs/node 11.1.6 prerender content into dist/client and build dist/server/entry.mjs. The final Node 24.19.0 image runs as node. Production dependencies stay in the image; development tooling is pruned. There is no nginx, CMS, database or persistent content volume.

| Setting           | Value                                        |
| ----------------- | -------------------------------------------- |
| Repository        | Bonobo791/AI-Comment-Moderation              |
| Source            | Selected reviewed branch/commit              |
| Build pack        | Dockerfile                                   |
| Base directory    | /                                            |
| Dockerfile        | /Dockerfile                                  |
| Exposed port      | 8080                                         |
| Runtime HOST      | 0.0.0.0                                      |
| Runtime PORT      | 8080                                         |
| Build SITE_URL    | https://aicommentmoderation.com              |
| Build SITE_COMMIT | Selected full lowercase source SHA; optional |

The image starts with `node ./dist/server/entry.mjs`. Its health check uses Node fetch against /healthz; Coolify uses that image-owned check for a non-Compose Dockerfile application. A successful health response proves the Node server is responding; compare /build.json with the selected source and public file bytes separately. Runtime settings do not rebuild canonical URLs or indexing metadata. No secrets, database or persistent volume are needed. The site requires an apex-root deployment and does not support a path prefix.

## Release build

`npm run build` creates indexable pages in `dist/`; only error pages are noindex. `SITE_URL` defaults to the intended apex and accepts only https://aicommentmoderation.com with an optional trailing slash. For a release artifact, build from a reviewed, clean checkout of the approved commit and set both values. In a POSIX shell:

```sh
SITE_URL=https://aicommentmoderation.com \
  SITE_COMMIT="$(git rev-parse HEAD)" npm run build
```

In Windows PowerShell, set `$env:SITE_URL = 'https://aicommentmoderation.com'` and `$env:SITE_COMMIT = (git rev-parse HEAD)`, then run `npm run build`. A marker supplied from HEAD does not prove an uncommitted tree equals that commit; a build without SITE_COMMIT records commit:null. In Coolify, set SITE_URL and SITE_COMMIT as build variables and update SITE_COMMIT when selecting a new release commit. The build command writes files only; it does not publish them.

## Local preview container

```sh
(
set -eu
test -z "$(git status --porcelain)" || { echo 'Commit or discard local changes before identifying this preview as HEAD.' >&2; exit 1; }
docker build --build-arg SITE_URL=https://aicommentmoderation.com --build-arg SITE_COMMIT="$(git rev-parse HEAD)" -t aicommentmoderation:preview .
preview_container=$(docker run -d --name aicm-preview -p 127.0.0.1:8080:8080 aicommentmoderation:preview)
trap 'docker rm -f "$preview_container" >/dev/null 2>&1 || true' EXIT
attempt=0
until [ "$(docker inspect --format '{{.State.Health.Status}}' "$preview_container")" = healthy ]; do
  attempt=$((attempt + 1))
  [ "$attempt" -lt 30 ] || { docker logs "$preview_container"; exit 1; }
  sleep 1
done
node scripts/smoke-host.mjs http://127.0.0.1:8080 "$(git rev-parse HEAD)"
)
```

The smoke helper accepts only a loopback HTTP target; it is not a public-release verifier.

The root page uses artifact-specific CSP hashes and security headers through the adapter's static header registry. The /index.html and /404.html aliases receive the same HTTP frame protection and also carry CSP meta policies; crawler and media files use native adapter headers. Runtime errors, health and the build marker use Astro routes and middleware. Fingerprinted assets use immutable caching; public media uses adapter defaults. /404.html is a readable noindex error template (200); unknown URLs return a genuine 404. /healthz.txt no longer exists. Headers are stored outside the public client directory.

## Release sequence

1. Run the verification chain in docs/verification.md on the exact release source, plus manual screenshots, keyboard focus, 200% zoom and assistive-technology review.
2. Confirm release authorization, domain/DNS ownership and routing, the HTTPS certificate and redirects, preview access protection and host/proxy log retention. Noindex is not access protection.
3. Configure the existing Coolify proxy to forward to port 8080 and deploy the approved commit with the settings above.
4. Verify the served artifact:

```sh
curl --fail --silent --show-error -H 'Cache-Control: no-cache' https://aicommentmoderation.com/build.json
curl --fail --silent --show-error https://aicommentmoderation.com/healthz
curl --silent --show-error -D - https://aicommentmoderation.com/
curl --silent --show-error -D - https://aicommentmoderation.com/missing-page/
curl --silent --show-error -I http://aicommentmoderation.com/
```

The /build.json commit must equal the approved full SHA, and its SHA-256 digests must match the served files. /healthz must return ok. The root page must carry its canonical URL, index,follow robots metadata, local assets and security headers; a missing page must return a real 404 with noindex/no-store. HTTP must reach HTTPS through the reviewed redirect policy. A health 200 alone does not identify the source.

Deployment, DNS, TLS, domain ownership, proxy behavior and public release each require their own operator checks and authority. Preparing a build, pushing source or passing CI does not deploy the site or change DNS.

## Rollback and recovery

- Before the first release, keep a known-good immutable image or artifact and record Coolify's exact rollback operation for it.
- To roll back, redeploy the last known-good commit (or its retained image) with its own SITE_COMMIT, then repeat the served-artifact checks above. Do not accept a stale marker or cached content as success.
- Git-backed recovery: check out the known-good commit in a clean checkout, run `npm ci`, the verification chain and `npm run build`, and compare the expected content and /build.json marker before deploying it.
- There is no database, migration, content store or runtime secret to restore. Host and proxy logs, access and alerts belong to the authorized host operator.
