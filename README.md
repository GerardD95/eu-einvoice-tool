# EU E-Invoice Tool

Free, stateless, client-side generator and validator for EU e-invoices: **XRechnung (UBL)** and **Factur-X / ZUGFeRD (CII, EN 16931 profile)**.

- Invoice data never leaves the browser; no backend, no database, no cookies.
- Create: form -> UBL (XRechnung 3.0 / Peppol BIS) or CII XML.
- Validate: drop a UBL/CII file -> core EN 16931 + XRechnung (BR-DE) rule checks, IBAN checksum, totals consistency.
- SEO guide pages (EN/NL), sitemap, robots, JSON-LD, security headers.

> **Not legal or tax advice.** The built-in validator covers a *subset* of business rules and is not a replacement for the official KoSIT validator/Schematron. Generated files must be verified before use in production.

## Known limitations (MVP)
- No PDF/A-3 embedding for Factur-X (XML only). Planned: client-side via pdf-lib.
- No full Schematron / code-list validation (e.g. VATEX codes, unit code lists). Planned: run official KoSIT rules (Saxon-JS or a Worker).
- Single currency, no allowances/charges, no credit notes, no attachments.
- Generated XML is structurally modelled on the specs but has not been verified against the official KoSIT validator in this repo; do this before launch promotion (see "Next steps").

## Develop
```sh
npm test          # node:test unit tests (no dependencies)
npm run build     # -> dist/ (env: SITE_URL, ANALYTICS_SNIPPET)
npm run dev       # build + serve dist locally
```
Requires Node 20+. No npm dependencies.

## Deploy (Cloudflare Pages, free)
Option A, dashboard (no CLI): Cloudflare dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git -> select this repo. Build command `npm run build`, output directory `dist`. Set `SITE_URL` to the final URL.

Option B, CLI: `npx wrangler login` then `npm run deploy`.

A free Cloudflare account (no card) is needed. Hosting is a free tier; do not buy a domain until traffic justifies it.

## Docs
- [METRICS.md](METRICS.md): how to measure traffic and usage.
- [MONETIZATION.md](MONETIZATION.md): plan only; nothing is implemented without approval.

License: MIT.
