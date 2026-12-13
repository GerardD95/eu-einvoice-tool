# METRICS

Goal: decide in 4-6 weeks whether the tool has organic traction, before any monetization work. All free, cookieless, no personal data.

## Tools
1. **Cloudflare Web Analytics** (free, cookieless): enable in Cloudflare dashboard -> Web Analytics -> add site. Paste the beacon `<script ... data-cf-beacon=...>` into the `ANALYTICS_SNIPPET` build env var (Pages -> Settings -> Environment variables). The CSP in `public/_headers` already allows `static.cloudflareinsights.com`. Gives page views, visitors, referrers, countries, top pages.
2. **Google Search Console** (free): verify the site, submit `/sitemap.xml` (it contains hreflang alternates for /, /de/, /nl/ and the guides; watch the per-language Performance split in Search Console). Gives impressions, clicks, queries, average position: the key leading indicator for SEO.
3. **Cloudflare Pages/Workers analytics** (free): request counts, bandwidth.
4. **Custom events (optional)**: `app.js` calls `window.plausible?.('generate_ubl' | 'generate_cii' | 'validate')`. Only activates if a Plausible-compatible script is added (Plausible Cloud is paid; self-hosted Umami/Plausible need hosting; skip unless wanted). Without it, usage is inferred from page views of `/` and engagement.

## Zero-account baseline (works today on GitHub Pages)
GitHub Pages has no built-in site analytics. `scripts/traffic.sh` shows repo-page views/referrers (not website visits), useful only as a weak signal of where links are posted. Real site measurement needs one of the free logins above (Search Console is the most valuable; Cloudflare Web Analytics once on Cloudflare).

## Submitting the sitemap (Google Search Console)
1. Go to https://search.google.com/search-console and add a **URL-prefix** property for `https://gerardd95.github.io/eu-einvoice-tool/` (project sites on GitHub Pages cannot use DNS verification).
2. Verify with the HTML-file or meta-tag method: add the provided `<meta name="google-site-verification" ...>` to `scripts/build.js` layout head (or put the verification HTML file in `public/` and copy it in the build), push, then click Verify.
3. Sitemaps -> enter `sitemap.xml` -> Submit. Also optionally Bing Webmaster Tools (can import from Search Console).
4. Note: `robots.txt` is only honored at a domain root; on a project subpath it is harmless but ignored. It becomes effective after moving to a root domain (e.g. `*.pages.dev`).

## Weekly checklist
| Metric | Source | Target to continue |
|---|---|---|
| Search impressions / clicks | Search Console | clicks > 50/week by week 6 |
| Unique visitors | CF Web Analytics | > 200/week by week 6 |
| Top landing pages & queries | both | which guide page ranks |
| Referrers (HN, Reddit, directories) | CF Web Analytics | identify channels worth repeating |
| Generate/validate events | custom events (if enabled) | > 20% of visitors use the tool |
| Bounce / return visits | CF Web Analytics | returning visitors signal paid-tier potential |

## Decision rules
- Week 6 with < 100 visitors/week and no impressions growth: stop or pivot; do not spend more.
- Steady growth: add ads/affiliate per MONETIZATION.md (after approval).
- Paid tier only if returning users or requests for batch/API appear (collect via a plain mailto/feedback link, never by tracking users).
