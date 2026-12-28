# Legal pages (Germany)

Not legal advice: a careful baseline. German text is binding, English is a courtesy translation.

- **Operator details are build variables, never source**: `VITE_OPERATOR_NAME`, `VITE_OPERATOR_STREET`,
  `VITE_OPERATOR_CITY`, `VITE_OPERATOR_EMAIL` (see `.env.example`), plus the optional `VITE_OPERATOR_CONTACT_URL`. The real ones live in the Cloudflare project
  (Settings, Build, Variables). Without them the legal pages show a "not configured" notice, so a clone never
  shows anyone else's name or address. Tests and CI use a fake operator (`vite.config.ts`, `playwright.config.ts`,
  `ci.yml`). Never commit real details. **A fork must set its own and review the texts for its own setup** (hosting,
  report flow, any tracking it adds); the texts describe the original deployment on Cloudflare.
- **Second contact channel (§ 5 DDG)**: the Impressum needs a way to reach the operator quickly and directly; an email
  address alone may not be enough. `VITE_OPERATOR_CONTACT_URL` (https only, anything else is ignored) adds a
  "Kontaktformular" link to the Impressum and a paragraph to the privacy policy (§ 7) naming the third party that runs
  the form (Online-Impressum / Clear-Media in the original deployment; a fork with another provider must reword it).
  It is optional and not needed for the pages to count as configured.
- Texts: `src/legal/legal.ts`. Pages: `src/pages/LegalPage.tsx` at `/impressum`, `/datenschutz` and `/haftungsausschluss` (also under `/fr` and `/en`).
- `/haftungsausschluss` is the AI-content disclaimer and liability limit. It names no operator, so it shows even when the
  operator variables are missing. The footer shows a one-line AI warning that links to it. German law does not allow
  excluding liability for intent, gross negligence, injury to life, body or health, or product liability; the text
  respects that. Have a lawyer review it before relying on it.
- Links: footer on every screen except `/play` (`LegalFooter` in `src/app/AppLayout.tsx`), three rows on the profile,
  and a link in the "Report a problem" dialog. The game screen stays free of legal links.
- Search engines: only the legal pages are `noindex` (a `<meta name="robots">` rendered by the page, plus
  `X-Robots-Tag` in `public/_headers`, which lists every language prefix: add a block there for each new one). Never add them to `robots.txt`: a blocked crawler cannot see the noindex.
- No cookie banner: only strictly necessary localStorage, no analytics, no external fonts (self-hosted).

Update the texts **before** adding any of: analytics or error tracking, ads, donations or payments, accounts or
newsletters, embedded third-party content (videos, maps, fonts from a CDN), or new data sent to a server.
Also keep the operator email monitored (the Impressum requires fast contact).
