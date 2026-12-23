# knxplorer.app

Website for [KNXplorer](https://knxplorer.app) — KNX bus monitor for iPhone, iPad and Mac. Astro (static) on Cloudflare Workers.

> **Merging to `main` deploys to production** (`.github/workflows/deploy.yml`). Every PR gets a preview URL as a comment (`.github/workflows/preview.yml`).

## Deploy

- **Production:** push/merge to `main` → test, build, `wrangler deploy`, smoke test against https://knxplorer.app (`scripts/smoke.sh`). Manual re-run: Actions → Deploy → Run workflow.
- **Preview:** each PR → `wrangler versions upload --preview-alias pr-<n>` → `https://pr-<n>-knxplorer-app.<subdomain>.workers.dev`, smoke-tested, URL commented on the PR. The live site is untouched.
- **Secrets** (repo → Settings → Secrets → Actions): `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers"), `CLOUDFLARE_ACCOUNT_ID`. Same names as getskydeck.app.
- **Domains:** `knxplorer.app` and `www.knxplorer.app` are Custom Domains of the Worker (`wrangler.jsonc` → `routes`); `www` 301-redirects to the bare domain (`src/worker.ts`). Until launch the domain is still attached to the old Cloudflare Pages project `knxplorer-app` (coming-soon page): remove it there before the first production deploy, otherwise `wrangler deploy` fails on the existing DNS record.
- **Local:** `npx wrangler login`, then `npm run build && npx wrangler deploy`.

## Commands

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `localhost:4321`          |
| `npm run build`   | Build to `./dist/`                      |
| `npx wrangler dev` | Run the built Worker locally (incl. language redirect) |
| `npm test`        | Unit tests (language negotiation, help content) |

## Structure

| Route (en)  | Route (de)       | Source                    |
| :---------- | :--------------- | :------------------------ |
| `/`         | `/de`            | `src/views/Landing.astro` |
| `/support`  | `/de/support`    | `src/views/Support.astro` |
| `/privacy`  | `/de/privacy`    | `src/views/LegalDoc.astro` |
| `/legal`    | `/de/impressum`  | `src/views/LegalDoc.astro` |

- **The app links to `/privacy` and `/support`** — keep those paths stable.
- `src/pages/**` are one-line wrappers; layout lives in `src/views` + `src/components`.
- **All copy** lives in `src/i18n/en.ts` and `src/i18n/de.ts` (same shape; `de` is typed against `en`). Strings may contain inline HTML.
- **Support FAQ and guides are not edited here.** They come from the app repo (`KNXplorer/Features/Settings/Sources/Settings/Resources/Help/help.{de,en}.json`, also shown in the app under Settings → Help & Tips). Change them there, run `make sync-help WEB=<path to this repo>` in the app repo, and commit the copied `src/content/help/*.json` (and `public/help/*.png`) here. `src/help/help.ts` renders their inline Markdown (`src/help/markdown.ts`).
- Route map, hreflang and site constants: `src/i18n/config.ts`.
- Light/dark follow `prefers-color-scheme` only (no toggle). Tokens: `src/styles/global.css`.
- Fonts are self-hosted via Fontsource (no Google Fonts requests — GDPR).

## Language = system (Worker)

Like light/dark, the page language follows the system — there is no language switch. `src/worker.ts` (adapter `workerEntryPoint`) reads `Accept-Language` and sends a 302 to the counterpart page (route map in `src/i18n/routes.ts`): German preferred over English (q-values, then order) → German page, otherwise → English page. Logic: `src/i18n/negotiate.ts`, tests: `npm test`.

- No redirect for crawlers (UA contains bot/crawl/spider/…), requests without `Accept-Language`, non-GET/HEAD or assets — both language URLs stay indexable; hreflang/x-default are in the HTML.
- Only page paths run through the Worker (`assets.run_worker_first` in `wrangler.jsonc`); responses carry `Vary: Accept-Language`.
- `assets.html_handling: drop-trailing-slash` serves `/x/index.html` at `/x`, matching canonical/hreflang URLs (German home is `/de`).
- The static pages work without the Worker; the redirect is only an addition.

Local check: `npm run build && npx wrangler dev --local`, then `curl -sI -H 'Accept-Language: de-DE,de;q=0.9,en;q=0.8' localhost:8787/` (→ 302 `/de`) and `curl -sI -H 'Accept-Language: en-US' localhost:8787/de` (→ 302 `/`).

## Launch switches (`src/i18n/config.ts`)

The app is live (iOS since December 2026): the hero and header link to the App Store and every page carries the Smart App Banner (`app-id=1667641210`); the pre-launch beta CTA and its switch are gone.

- `site.screenshotsAvailable` — `true` loads real screenshots instead of the placeholders. Files come from `make shots-web` in the app repo: `public/shots/{en,de}/{scene}-{light,dark}.png`, iPhone screen inside Apple's official iPhone 18 Pro Max bezel (black for light, silver for dark), no caption, 735×1500. Scenes: `home` (hero), `monitor`, `project-rooms`, `monitor-filter`, `ga-detail`, `send`, `busmonitor`. Each slot is a `<picture>`: the light page shows `-light`, the dark page `-dark` (`src/components/ShotSlot.astro`). Apple's terms: the bezel is flattened into each PNG and never lives here as a file of its own (this repo is public); show it as is, with no shadow, tilt, crop, animation or anything on top.

## Placeholders

Provider data (Impressum, privacy controller) lives in `src/i18n/provider.ts`, same as the SkyDeck imprint. If copy ever needs a placeholder again, use `<mark class="ph" data-placeholder>[…]</mark>`; legal pages containing one show a draft banner automatically.

Prices in `src/i18n/{en,de}.ts` (`plans`) must match App Store Connect.

**Before PostHog ships (app or website):** update the privacy policy first. `privacy.summary`, `meta.privacyDescription` and the website section in `src/i18n/{en,de}.ts` still say "no analytics / no third-party SDKs". Add a PostHog section like getskydeck.app/privacy (what is collected, EU hosting, cookieless mode on the website).

## Assets

- `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` — from `KNXplorer/marketing/icon/final/icon-light.svg`.
- `public/og-{en,de}.png` — 1200×630 Open Graph images.
