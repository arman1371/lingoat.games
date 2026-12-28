# Deployment

## Hosting: Cloudflare Workers

The app is a static single-page app (Vite build in `dist/`), so any static host works. lingoat.games runs on
Cloudflare Workers with static assets (`wrangler.jsonc`): free static hosting, plus a Worker on the same domain for
word photos (R2) and problem reports (Durable Object). The hosts compared when choosing:

|                       | Cloudflare                                                                                 | Vercel (Hobby)                            | Netlify (Free)              | Render (Static)                 |
| --------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------- | --------------------------- | ------------------------------- |
| Static hosting        | ✅ unlimited bandwidth                                                                     | ✅ 100 GB/mo                              | ✅ 100 GB/mo, 300 build min | ✅ 100 GB/mo                    |
| Preview per branch/PR | ✅                                                                                         | ✅                                        | ✅                          | ✅                              |
| Terms                 | personal & commercial                                                                      | **non-commercial only**                   | personal & commercial       | personal & commercial           |
| Free back-end later   | ✅ Pages Functions/Workers, **D1** (SQL), **KV**, **R2** (audio files) in the same account | serverless functions, KV/Postgres add-ons | functions, blobs            | separate paid/sleeping services |
| Cold starts           | none for static                                                                            | none                                      | none                        | free web services sleep         |

Why it matters for the roadmap: when progress should sync across devices, or pre-generated audio is
wanted, Cloudflare offers D1/KV/R2 on the free tier without changing host or domain. The app already
isolates storage behind `src/store/repository.ts`, so a D1-backed implementation can replace
`localStorage` without touching the stores or UI.

## Steps (Workers Builds – the current "Create" flow)

1. Push the repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Import a repository**, select the repo.
3. Project name: `lingoat-games` (must match `name` in `wrangler.jsonc`).
4. Build settings
   - Build command: `npm run build`
   - **Deploy command: `npx wrangler deploy`**
   - Root directory: `/`
   - No `NODE_VERSION` variable needed: Cloudflare reads the Node version from `.nvmrc` (`22`)
5. Save and deploy. The production branch deploys to your `*.workers.dev` URL; other branches get preview URLs.
   Non-production branches run `npx wrangler preview`, which requires the (empty) `"previews": {}` block in `wrangler.jsonc`.

**Word photos**: `wrangler.jsonc` also names the Worker `worker/index.ts` and binds the R2 bucket `lingoat-images`
as `IMAGES` (create it once in the dashboard: R2 → Create bucket). Only `/img/*` runs the Worker, everything
else is a static asset as before. See [docs/images.md](images.md).

**Problem reports**: `/api/*` also runs the Worker (`/api/report` files a GitHub issue). It needs two secrets and one
build variable, and declares a Durable Object and a rate limiter in `wrangler.jsonc`; see
[report-a-problem.md](report-a-problem.md).

`wrangler.jsonc` points Wrangler at `dist/` and sets `not_found_handling: "single-page-application"`, so deep links
(`/levels/a1-1/units/a1-1-hallo`) serve `index.html`. Manual deploy from your machine: `npm run deploy`.

### Alternative: classic Cloudflare Pages

Pages has no deploy command: build `npm run build`, output `dist`; Node comes from `.nvmrc`. Do **not** add a
`/* /index.html 200` rule to `_redirects` there (flagged as an infinite loop; Pages falls back to `index.html` itself).

Notes

- `public/_headers` sets long-lived caching for hashed assets and `no-cache` for `index.html` and the
  service worker, so new releases reach installed PWAs quickly.
- The service worker (vite-plugin-pwa, `autoUpdate`) precaches the shell and every level chunk for offline play.
  Profile shows an "Install app" button when the browser fires `beforeinstallprompt` (`src/lib/installPrompt.ts`), and an
  "Add to Home Screen" hint on iOS.

## Other hosts

- **Netlify**: build `npm run build`, publish `dist`, and add `public/_redirects` with `/*  /index.html  200`.
- **Vercel**: framework preset Vite; add a `vercel.json` with `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`.
- **Render**: Static Site, build `npm ci && npm run build`, publish `dist`, rewrite rule `/*` → `/index.html`.

## CI

`.github/workflows/ci.yml` runs on every push and pull request. Independent jobs run in parallel: lint and
typecheck, unit tests split into 4 Vitest shards (their blobs are merged by `unit-coverage`, which enforces the
coverage thresholds), and the Playwright suite (desktop + mobile) split into 15 shards that each build their
own copy. Every job restores `node_modules` from a cache keyed on `package-lock.json` (`.github/actions/setup`).
The `verify` job is green only when all of them are, so branch protection needs just `verify` (and
`SonarCloud`). SonarCloud reuses the merged coverage report. Superseded pull request runs are cancelled. Cloudflare builds only when you push; keep CI as the
gate by enabling branch protection on the default branch.
