# Audience

## Who

1. **Primary: German freelancers, Kleinunternehmer and small businesses** (and their bookkeepers) who must issue e-invoices from 1 Jan 2027 / 1 Jan 2028 and receive them since 1 Jan 2025. They want to send *one* compliant invoice without buying software.
2. **Secondary: Dutch/Belgian ZZP'ers and SMEs** invoicing German or Belgian clients who ask for an XRechnung or Peppol-compatible UBL.
3. **Tertiary: English-speaking devs/finance people** who need a quick generator/validator or sample XML.

## Context
Time-poor, not technical, anxious about getting it wrong (rejected invoice = late payment, Vorsteuerabzug risk). They usually arrive from a search like "XRechnung erstellen kostenlos" or "e-factuur maken" after a client or accountant request. Many use Word/Excel/Lexoffice today.

## Language and tone
- **German:** formal "Sie", official vocabulary (Rechnungsnummer, Leitweg-ID, USt-IdNr., Steuernummer, Liefer-/Leistungsdatum, Steuerbefreiungsgrund, Kleinunternehmer § 19 UStG). Dates and money in German form. No anglicisms where a standard term exists.
- **Dutch:** informal "je/jij" (ZZP culture), terms: btw, btw-nummer, factuurregel, vervaldatum, btw verlegd.
- **English:** terse, factual; developer-friendly.
- No marketing fluff, no hype. State the outcome first ("XRechnung kostenlos erstellen, ohne Anmeldung, ohne Upload").

## Trust signals they look for
- Data stays in the browser (stated in the hero, verifiable: open source, MIT).
- Honest scope: what is validated, which standard version (XRechnung 3.0.2, KoSIT validator 1.6.3), what is **not** done (no PDF/A-3 embedding yet).
- Concrete official sources (BMF, FOD Financiën, KoSIT) with dated statements.
- Short one-line disclaimer; Impressum/colofon, privacy, GitHub link.

## UI conventions
Invoice form like Lexoffice/sevDesk: sections Rechnung / Verkäufer / Käufer / Zahlung / Positionen; inline field errors in plain language with rule ID secondary; sensible defaults (today, +14 days, 19 % VAT); mobile-friendly stacked line cards; light and dark mode; keyboard operable and labelled for screen readers.

## What makes them convert (use the tool, return, share)
1. A download that works the first time (KoSIT-validated output).
2. Understandable errors that say how to fix the field.
3. Clear next step after download (validate, send via mail/portal).
4. Not being asked for an account or card. Support/waitlist asks stay soft and come only after a successful download.
