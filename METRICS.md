# METRICS

Goal: decide in 4-6 weeks whether the tool has organic traction, before any monetization work. All free, cookieless, no personal data.

## Tools
1. **Cloudflare Web Analytics** (free, cookieless): enable in Cloudflare dashboard -> Web Analytics -> add site. Paste the beacon `<script ... data-cf-beacon=...>` into the `ANALYTICS_SNIPPET` build env var (Pages -> Settings -> Environment variables). The CSP in `public/_headers` already allows `static.cloudflareinsights.com`. Gives page views, visitors, referrers, countries, top pages.
2. **Google Search Console** (free): verify the site, submit `/sitemap.xml`. Gives impressions, clicks, queries, average position: the key leading indicator for SEO.
3. **Cloudflare Pages/Workers analytics** (free): request counts, bandwidth.
4. **Custom events (optional)**: `app.js` calls `window.plausible?.('generate_ubl' | 'generate_cii' | 'validate')`. Only activates if a Plausible-compatible script is added (Plausible Cloud is paid; self-hosted Umami/Plausible need hosting; skip unless wanted). Without it, usage is inferred from page views of `/` and engagement.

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
