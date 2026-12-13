# Ready-to-post drafts (EU E-Invoice Tool)
Replace nothing except the account-specific bits. Always disclose "I built this". URL: https://gerardd95.github.io/eu-einvoice-tool/

## A. Show HN
Title: Show HN: Free XRechnung / Factur-X invoice generator that runs entirely in the browser

Body:
I built a small, MIT-licensed tool to create and validate EN 16931 e-invoices (XRechnung UBL, Factur-X/ZUGFeRD CII XML) without signup, upload or cookies. Everything runs client-side; your invoice data never leaves the browser. Generated XML is verified against XRechnung 3.0.2 with the official KoSIT validator (1.6.3); the in-browser validator covers a subset of the business rules, so it is a pre-check, not a replacement. UI and guides are in English, German and Dutch, since Germany has required B2B e-invoice receipt since 2025 and the Netherlands/EU are following.
Limits: Factur-X output is the CII XML only (no PDF/A-3 embedding yet) and is not legal or tax advice. Source: https://github.com/GerardD95/eu-einvoice-tool
Feedback welcome, especially on validation edge cases that I get wrong.

## B. Article (dev.to / Hashnode): "Generating a valid XRechnung without a server"
Outline (800-1000 words):
1. The problem: what XRechnung / Factur-X / EN 16931 are, and why freelancers suddenly need them (cite the official sources).
2. Why client-side: no data leaves the browser, so nothing for GDPR processing agreements.
3. What a minimal valid UBL invoice contains (BT-1 invoice number, BT-2 date, seller/buyer, VAT breakdown, BR-DE rules: Leitweg-ID / buyer reference).
4. Which BR-DE rules the in-browser pre-check covers (e.g. BR-DE-3/4 seller city and postcode) and why the official KoSIT validator is still the final check. Verify every claim against the repo before publishing.
5. Try it: link to the tool; link to source; invite issues.
Tags: webdev, javascript, xml, opensource. Canonical URL: https://gerardd95.github.io/eu-einvoice-tool/ (set if the platform allows).

## C. Answer template (only for matching questions)
"For a quick check you can generate and validate the XML in the browser here: <link> (disclosure: I maintain it; free, MIT, nothing is uploaded). For this specific error (<BR-xx>), the cause is <explanation>; the fix is <fix>."

## D. Reddit / Forum (DE)
Titel: Kostenloser XRechnung-/ZUGFeRD-Generator, der komplett im Browser läuft (ohne Anmeldung)
Text: Seit 2025 müssen Unternehmen in Deutschland E-Rechnungen empfangen können, ab 2027/2028 auch ausstellen. Ich habe ein kleines Open-Source-Tool gebaut (MIT), das XRechnung (UBL) und Factur-X/ZUGFeRD-XML erzeugt und prüft - ohne Account, ohne Upload, ohne Cookies. Link: <url>. Es ist keine Rechts- oder Steuerberatung. Mich interessiert vor allem, welche Pflichtfelder bei euch Probleme machen. (Vorher die Regeln des Subreddits zu Eigenwerbung prüfen.)

## E. Reddit / Forum (NL)
Titel: Gratis tool om e-facturen (XRechnung/Factur-X) te maken, draait in je browser
Tekst: Voor ZZP'ers met Duitse klanten: ik heb een open-source tool (MIT) gemaakt die XRechnung en Factur-X XML genereert en controleert, zonder account, upload of cookies. <url>. Geen juridisch of fiscaal advies. Feedback over ontbrekende velden is welkom.

## F. Directory one-liners
- Name: EU E-Invoice Tool. Tagline: Free, private XRechnung & Factur-X generator and validator. Category: Invoicing / Developer tools. Pricing: Free, open source (MIT).

## G. Awesome-einvoicing entry (only after the Impressum names an operator, per their CONTRIBUTING)
`[EU E-Invoice Tool](https://gerardd95.github.io/eu-einvoice-tool/) — page title: <copy the live <title>>; generates and checks XRechnung (UBL) and Factur-X/ZUGFeRD (CII) XML in the browser; MIT ([source](https://github.com/GerardD95/eu-einvoice-tool)). Submitted by the operator.` Also add a line to their CHECKS.md (fetch date, HTTP 200, licence, citation).
