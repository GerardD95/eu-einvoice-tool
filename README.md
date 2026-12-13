# EU E-Invoice Tool

Free, stateless, client-side generator and validator for EU e-invoices: **XRechnung (UBL)** and **Factur-X / ZUGFeRD (CII, EN 16931 profile)**.

- Invoice data never leaves the browser; no backend, no database, no cookies.
- Create: form -> UBL (XRechnung 3.0 / Peppol BIS) or CII XML.
- Validate: drop a UBL/CII file -> core EN 16931 + XRechnung (BR-DE) rule checks, IBAN checksum, totals consistency.
- Native UI and guide pages in DE / NL / EN (`/`, `/de/`, `/nl/`) with hreflang, sitemap, robots, JSON-LD, security headers. Inline field validation (IBAN mod-97, VAT ID patterns), mobile line cards, opt-in localStorage for seller data. Audience notes: [AUDIENCE.md](AUDIENCE.md).

> **Not legal or tax advice.** The built-in validator covers a *subset* of business rules and is not a replacement for the official KoSIT validator/Schematron. Generated files must be verified before use in production.

## Conformance testing
CI runs `scripts/kosit-validate.sh`, which validates generated UBL and CII invoices (standard, mixed VAT rates, reverse charge, exempt, no BIC/due date) with the official KoSIT validator 1.6.3 and the XRechnung 3.0.2 configuration (2026-08-31). All 8 fixtures pass schema and Schematron. Run locally with Java 11+: `./scripts/kosit-validate.sh`. The in-browser checker is a subset of these rules; the official validator remains authoritative.

## Known limitations (MVP)
- The Factur-X/ZUGFeRD button outputs the CII XML only; PDF/A-3 embedding is not implemented and the UI says so.
- The Impressum is a minimal non-commercial notice; full operator details are needed before any monetization.
- No PDF/A-3 embedding for Factur-X (XML only). PDF/A-3 conformance (XMP metadata, ICC output intent, embedded fonts) is not reasonably achievable client-side with a small dependency-free tool, so it is out of scope for now.
- The browser validator does not run the full Schematron / code lists.
- CII output uses the plain EN 16931 guideline ID (Factur-X/ZUGFeRD), not the XRechnung CII customization.
- Single currency, no allowances/charges, no credit notes, no attachments.

## Develop
```sh
npm test          # node:test unit tests (no dependencies)
npm run build     # -> dist/ (env: SITE_URL, ANALYTICS_SNIPPET)
npm run dev       # build + serve dist locally
```
Requires Node 20+. No npm dependencies.

## Hosting
Live (interim): https://gerardd95.github.io/eu-einvoice-tool/ via `.github/workflows/pages.yml`. GitHub Pages terms restrict commercial use, so migrate to Cloudflare Pages before any ads, affiliate links or paid tier.

## Deploy (Cloudflare Pages, free)
Option A, dashboard (no CLI): Cloudflare dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git -> select this repo. Build command `npm run build`, output directory `dist`. Set `SITE_URL` to the final URL.

Option B, CLI: `npx wrangler login` then `npm run deploy`.

A free Cloudflare account (no card) is needed. Hosting is a free tier; do not buy a domain until traffic justifies it.

## Docs
- [METRICS.md](METRICS.md): how to measure traffic and usage.
- [MONETIZATION.md](MONETIZATION.md): plan only; nothing is implemented without approval.

License: MIT.
