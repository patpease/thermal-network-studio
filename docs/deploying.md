# Deploying

A Cloudflare **Worker** serving the built site as static assets, plus the relay
under `/api/*`. No database, no KV, no secrets, no environment variables:
nothing is kept, so there is nothing to configure beyond the Worker itself.

Target: **`https://thermalnetwork.peasestudio.com`** — a custom-domain route
in `wrangler.jsonc`. `BRAND.host` in `src/config/branding.ts` says the same
thing; they move together. The workers.dev address is switched off
(`workers_dev: false`), so the custom domain is the only one.

Branch builds deploy with `npx wrangler preview`, which refuses to run without
a `previews` block in `wrangler.jsonc`. It is there and empty; do not remove
it, or every non-production build fails after a green build step.

## Workers, not Pages

They are different products, and the difference has broken two sibling
deploys. A Pages-style `functions/` directory is ignored under Workers, and the
wrong `not_found_handling` answers `200` with the app shell for every unknown
path — including a relay route that was never deployed.

## Option A — Workers Builds from GitHub (how the siblings deploy)

In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**
→ `patpease/thermal-network-studio`.

| Setting | Value |
|---|---|
| Project name | `thermal-network-studio` (must match `name` in `wrangler.jsonc`) |
| Production branch | `main` |
| Root directory | *(blank — the repository root; `package.json` is there)* |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Environment variables | none |

**The root directory is the setting that has bitten a sibling.** Psychrometric
Studio keeps its app in `web/`; this repository does not. Leave it blank.

Workers Builds runs `npm ci` itself from the lockfile, on Node 22 (set
`NODE_VERSION=22` under build variables only if the build log shows an older
Node).

## Option B — from a terminal

```bash
npx wrangler login        # once, opens the browser
npm run deploy            # typecheck + build + wrangler deploy
```

## The three settings that fail quietly

All in `wrangler.jsonc`, each commented there:

- **`main: "worker/index.ts"`** — without a script every request is served
  from assets and `/api/*` answers `200 text/html`.
- **`run_worker_first: true`** — without it an asset never reaches the script
  and the security headers appear only on the 404.
- **`not_found_handling: "none"`** — no client-side router here; the SPA
  setting would turn every typo, and every missing bundle, into a `200`.

## What the Worker reaches

Exact hosts, pinned in `src/relay/relay.ts` (a suffix match would make the
relay an open proxy):

| Host | For | Limits to know |
|---|---|---|
| `overpass.private.coffee`, then `overpass-api.de` | buildings | Public. private.coffee has no rate limit and asks to be told before large-scale use; the main instance allows 4 queries at a time per IP. The relay moves on when one is down, busy (429, 5xx incl. Cloudflare's 521, or a "too busy" remark) or slower than 30 s, and falls back to FEMA structures if neither answers. `servedBy` and `attempts` in the answer, and one log line per load, say what happened. Sends a User-Agent; caches a boundary for 7 days |
| `archive-api.open-meteo.com` | a year of weather | 10,000 calls/day free; cached 30 days per ~1 km |
| `geocoding-api.open-meteo.com` | place search | cached 30 days |
| `geocoding.geo.census.gov` | point → county | cached a year |

The browser itself talks only to this Worker and to `tiles.openfreemap.org`
(the basemap, D17). Those, plus Cloudflare's analytics beacon, are the only
origins in the CSP.

## Feedback: one secret

The feedback form opens GitHub issues with one Worker secret,
`GITHUB_FEEDBACK_TOKEN`: a fine-grained GitHub token with **Issues: read and
write** on the tool repositories and nothing else. Add it under the Worker's
Settings, Variables and Secrets, or with
`npx wrangler secret put GITHUB_FEEDBACK_TOKEN`. Deploys keep it.

Without it, or once it expires, the form still opens: it keeps the visitor's
words and offers a prefilled GitHub issue or an email. A refused token is one
line in Workers Logs, `{"event":"feedback","result":"refused","status":401}`.
The rate limit (three a minute from one address) is in `wrangler.jsonc` and
needs no setup.

## Before the first deploy

```bash
npm ci
npm run typecheck && npm test && npm run build
npx wrangler deploy --dry-run --outdir .wrangler/dry-run   # bundles the Worker
npm run preview:worker    # the real runtime, on :8790
```

In `preview:worker`, check by hand — none of this is covered by the suite:

- `/` returns `200` with `Content-Security-Policy`, `Strict-Transport-Security`,
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- `/api/nope` returns a JSON `404`, not the shell
- `/assets/nope.js` returns `404` with `Cache-Control: no-store`
- the console is clean of "Refused to …" CSP errors with the map loaded
- search a place, draw a boundary, and the panel fills — this is the only
  end-to-end check of Overpass, Open-Meteo and the Census geocoder together
- the Census lookup fills the town and state on the award card
- `POST /api/buildings` answers, and its `servedBy` is one of the three Overpass hosts (the mirrors could not be reached from the build sandbox; check them here)
- a chart's "Save as PNG" and the award's download both save a styled PNG
  with **no** "Refused to apply inline style" in the console. Both work only
  because they avoid `style` attributes (presentation attributes on the
  chart clone; a `<style>` element inside the award SVG). The dev server has
  no CSP and cannot show this failure.
- a share link opened in a new tab restores the boundary, design and
  challenge
- at 390 px wide: the tab bar reads Map · Site · Design · Results · Learn,
  drawing works by tap, and the page does not scroll sideways

All nine were checked on the production build in `wrangler dev` on
26 Sep 2026, against the live services.

## After the first deploy

Repeat the nine checks against `https://thermalnetwork.peasestudio.com`,
then:

- **Hard-refresh twice** after any later deploy and look for a blank page.
  Heat Balance Studio lost a deploy to a 404 cached as immutable; the Worker
  now sends `no-store` on every non-2xx, and this is how to see that it does.
- If the map is blank but the panel works, open the console: a CSP "Refused
  to connect" names the origin to add — and the change belongs in
  `worker/handler.ts` with a test in `tests/worker.test.ts`, never only in
  the dashboard.

## The tool's address

Every award and LinkedIn post carries `AWARD_LINK_BASE`
(`src/config/branding.ts`), which is `https://` + `BRAND.host`, and every
chart export prints the host. Since 27 Sep 2026 that is
`thermalnetwork.peasestudio.com`, bound as a custom-domain route in
`wrangler.jsonc`. If it ever moves, change the route and `BRAND.host` in the
same commit (D18).
