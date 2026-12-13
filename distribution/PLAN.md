# Distribution plan: EU E-Invoice Tool

Audience: DE/NL/EU freelancers and small businesses who must issue or receive XRechnung / Factur-X invoices; developers searching for validators. Site: https://gerardd95.github.io/eu-einvoice-tool/
Principle: no spam, one honest post per channel, disclose authorship, answer real questions. Never buy links, never create fake accounts.

## Done without any login (automated)
- IndexNow ping (Bing, Yandex, Naver, Seznam) on every deploy: `scripts/indexnow.mjs`, key file in `dist/`.
- sitemap.xml with hreflang (en/de/nl + guides), canonical, JSON-LD, robots.txt.
- Cookie-free visit counter (`public/count.js`), numbers flow to the business dashboard.
- GitHub topics and homepage set on the repo (GitHub search + topic pages).

## Ranked channels
| # | Channel | Needs | Why / expected | Status |
|---|---|---|---|---|
| 1 | Google Search Console + Bing Webmaster (sitemap) | user login (no identity docs) | Only way to see queries/impressions; Bing imports from GSC | see coordinator checklist |
| 2 | Awesome-einvoicing list (facturxapi/awesome-einvoicing, Validators) | personal GitHub + named operator in Impressum | Targeted developer audience, evergreen | BLOCKED: list requires an identifiable operator (name + address) in the Impressum; owner decision. Draft entry below |
| 3 | Answers on existing questions (Stack Overflow / Stack Exchange, GitHub Discussions of mustangproject, e-invoice-eu, KoSIT validator) | account on each (GitHub is enough for Discussions) | High-intent searchers; only answer when the tool actually solves the question, disclose it is yours | drafts: `DRAFTS.md` section C |
| 4 | Show HN | HN account | One-shot spike; English audience; EN16931 is niche, expect small | draft A |
| 5 | dev.to / Hashnode article (EN), also German version on dev.to | account (GitHub OAuth) | Evergreen long-tail, backlinks | draft B |
| 6 | Reddit: r/selbststaendig, r/Finanzen-adjacent freelancer subs, r/de_EDV, r/thenetherlands (ZZP) | account; check each sub's self-promotion rule first | Direct audience for the 2025/2027 German B2B e-invoice obligation | draft D (DE) and E (NL) |
| 7 | Dutch/German freelancer forums (ZZP Nederland forum, Selbststaendig-Forum) | forum account | Same | reuse D/E, answer questions instead of dropping links |
| 8 | Directories: AlternativeTo, SaaSHub, Product Hunt | account each | Low traffic, some SEO links | one-line copy in DRAFTS.md |

## Measurement
Counter keys `eu-einvoice-tool-*` (visits, page views, referrer bucket). Check the dashboard weekly; record in the registry `metrics/`.
