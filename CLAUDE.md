# Lingoat – notes for Claude

Vite + React 19 + TypeScript + Tailwind 4 SPA with games for learning German, French and English (English is offered
to Persian speakers only). All three courses run from A1.1 to C2.2; each level is a content pack. Read `docs/architecture.md` and `docs/adding-content.md` before changing structure.

## Rules of this repo

- Every feature needs unit tests **and** e2e coverage (Vitest + Playwright). New game engine ⇒ logic test,
  component test, playability solver, e2e entry.
- Content is data validated by zod (`src/content/schema.ts`); only tags from `src/content/tags.ts`.
- Randomness only through `src/lib/rng.ts` (seeded) – never `Math.random()` inside a game.
- UI strings go through `t()` (`src/i18n`, one dictionary per UI language, see `docs/architecture.md` → UI languages); learning
  content stays in `src/content`. Use logical Tailwind classes (`ms-`/`pe-`/`start-`/`text-start`) so right-to-left works.
- Every bundled font needs its licence file in `public/licenses/fonts/` and an entry in `src/lib/fonts.ts` (OFL: keep the notice).
- Accessibility is a hard requirement: axe must stay green (`e2e/a11y.spec.ts`), no nested interactive
  elements, no `autoFocus`, keyboard path for every game.
- `src/content/**` must not import React or browser APIs (e2e imports it in Node).
- Word photos: only through `scripts/images` (Pixabay, see `docs/images.md`); never commit image files or the
  `PIXABAY_API_KEY`; every word keeps its emoji as fallback (`WordImage`).

## Image credits

Image licensing and credits must always be correct,
complete and current. Check this on **every** change that touches images, however small: adding photos, replacing
or removing them, changing `overrides.json`, rerunning `scripts/images`, changing the manifest, the credits page
(`src/pages/CreditsPage.tsx`), or the legal pages (`src/legal/legal.ts`).

- Every photo in the app must have a manifest entry (`src/content/images/manifest.json`: Pixabay page, author,
  author id) and so appear on Profile → Image credits. Never ship a photo without its credit, and drop the credit
  when its photo is removed.
- Only use sources whose licence allows our use (today: Pixabay Content License, via `scripts/images`). Never add
  photos from Google Images, other websites or scraped sources, and never copy a licence claim without checking
  the source's current terms. If a licence is unclear, stop and ask the owner.
- Respect Pixabay's API terms (`docs/images.md`): no hotlinking, no mass downloads, rate limits.
- When photos are replaced (wrong photo, `overrides.json`), the manifest entry must change to the new author and
  page in the same change.
- Keep the credits text consistent in the credits page, the README ("Image credits") and the Impressum
  (`src/legal/legal.ts`); update all three if the source or licence changes.
- Run `src/content/images/images.test.ts` and report anything doubtful about licensing, people in photos or
  brands in photos to the owner instead of deciding alone.

## UI design system

`DESIGN/` is the base for all UI design. Read `DESIGN/USAGE.md` and `DESIGN/DESIGN.md` before designing or
restyling any screen, component or game; `DESIGN/tokens.css` is the source of truth for colours, type, radii,
shadows and motion, and `DESIGN/components.html` shows the reference components.

- Keep its look: teal brand (`#0f766e`), chunky 4px bottom-edge buttons, flat surfaces, thick borders, pill
  geometry, spring motion, Goaty as the mascot, Fredoka + Plus Jakarta Sans.
- Don't invent new colours, radii or shadows; add them to `DESIGN/tokens.css` first (and the derived files).
- Don't paste `DESIGN/tokens.css` into `src/`: `--bg`, `--accent`, `--success` and `--danger` mean different things in
  `src/index.css`. Map the values onto the app's tokens there instead.
- The app runs on the `DESIGN/` palette (`--primary` `#0f766e`, dark `#14b8a6`). `src/index.css` maps it onto the
  app's semantic tokens; the 13 game colours share the six DESIGN hues. Use the semantic tokens (`bg-primary`,
  `border-line`, `shadow-[0_4px_0_var(--edge)]`), never hard-coded hex. Buttons and field labels are uppercase Fredoka 800.
- A DESIGN hue that can't carry white text at 4.5:1 (danger red, eel blue) has a darker solid for text-bearing
  fills (`--danger` and `--info` in `src/index.css`, `--danger-solid` in `DESIGN/tokens.css`); the DESIGN hue stays decorative.
- Mobile first: phones are the primary screen. Respect all four safe-area insets, keep touch targets ≥ 44px
  (48px in games), and design at 360px before adding `md:`/`lg:` layouts.
- Contrast and axe rules still win: white text needs ≥ 4.5:1 on its background.
- `DESIGN/` is documentation only and is excluded from Prettier. Never import it from `src/`.

## Commands

`npm run check` = lint + typecheck + unit tests + build + e2e. In the sandbox set
`PW_CHROMIUM_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome` for Playwright.
Never run `pkill -f "vite preview"` from a shell whose command line contains that text.
Don't run the e2e suite locally: GitHub Actions runs it on every PR. Locally run lint, typecheck, unit tests and build; use `npx playwright test <spec>` only when the user asks for one spec.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.
When the user types `/graphify`, use the installed skill (`.claude/skills/graphify/SKILL.md`) before doing anything else.

Rules:

- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- Don't run `graphify update .` locally: a GitHub CI job refreshes `graphify-out/` and commits it (`chore(graph)`). Never commit local `graphify-out/` changes.
