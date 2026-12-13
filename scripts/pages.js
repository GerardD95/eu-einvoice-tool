// Content pages. Facts are hedged on purpose: rules change, always link to official sources.
export const SITE_NAME = 'EU E-Invoice Tool';

const official = `<p><small>Sources and official information: <a href="https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108974/Registry+of+supporting+artefacts+to+implement+EN16931" rel="noopener">European Commission EN 16931 registry</a>, <a href="https://xeinkauf.de/xrechnung/" rel="noopener">KoSIT / XStandards Einkauf (XRechnung)</a>, <a href="https://fnfe-mpe.org/factur-x/" rel="noopener">FNFE-MPE (Factur-X)</a>. Rules and deadlines change; verify with the authorities or a tax adviser.</small></p>`;

export const pages = [
  {
    slug: 'xrechnung', lang: 'en', alt: { de: 'de/xrechnung-erstellen', nl: 'nl/peppol' },
    title: 'XRechnung: create and validate an XRechnung invoice (free)',
    description: 'What XRechnung is, which fields are mandatory (Leitweg-ID, seller contact) and how to create an XRechnung UBL file for free in your browser.',
    body: `<h1>XRechnung: what it is and how to create one</h1>
<p>XRechnung is Germany's national e-invoice format (a CIUS of the European standard EN&nbsp;16931). It is a pure XML invoice, available in UBL or UN/CEFACT CII syntax, and is the format required for invoices to German public authorities.</p>
<h2>Fields that often trip people up</h2>
<ul>
<li><strong>Buyer reference (BT-10), the Leitweg-ID</strong>: required by XRechnung (rule BR-DE-15). Public bodies tell you which one to use.</li>
<li><strong>Seller contact</strong>: name, phone and e-mail are required (BR-DE-5/6/7).</li>
<li><strong>Addresses</strong>: city and postcode for seller and buyer.</li>
<li><strong>VAT ID or tax number</strong> of the seller.</li>
<li><strong>Totals</strong> must add up to the cent; VAT is calculated per rate and category.</li>
</ul>
<p><a href="./"><strong>Create an XRechnung (UBL) now</strong></a> or <a href="./">validate an existing file</a>. Processing happens locally in your browser.</p>
<h2>Limits of this tool</h2>
<p>The built-in checks implement a subset of the EN&nbsp;16931 and XRechnung business rules. They do not replace the official KoSIT validator with the full Schematron rule set; use that for final verification, especially for public-sector invoices.</p>
${official}`,
  },
  {
    slug: 'factur-x', lang: 'en', alt: { de: 'de/zugferd' },
    title: 'Factur-X / ZUGFeRD explained and a free XML generator',
    description: 'Factur-X and ZUGFeRD are hybrid PDF+XML e-invoices. Learn the profiles and generate the EN 16931 XML for free, client-side.',
    body: `<h1>Factur-X / ZUGFeRD explained</h1>
<p>Factur-X (France) and ZUGFeRD (Germany) are the same hybrid format: a human-readable PDF/A-3 invoice with an embedded machine-readable XML file (UN/CEFACT CII syntax, usually named <code>factur-x.xml</code>). Both are aligned with EN&nbsp;16931.</p>
<h2>Profiles</h2>
<table><tr><th>Profile</th><th>Use</th></tr>
<tr><td>MINIMUM / BASIC WL</td><td>Very little data, not a full EN 16931 invoice</td></tr>
<tr><td>BASIC</td><td>Lines included, subset of EN 16931</td></tr>
<tr><td><strong>EN 16931 (COMFORT)</strong></td><td>Full standard; what this tool generates</td></tr>
<tr><td>EXTENDED</td><td>Additional business data</td></tr></table>
<p><a href="./">Generate the EN&nbsp;16931 CII XML</a> in your browser. Embedding it in a PDF/A-3 is not part of this tool yet; the XML alone is accepted by many systems.</p>
<p>Note: under the German rules a PDF-only invoice no longer counts as an e-invoice; a structured format such as XRechnung or ZUGFeRD (profile EN&nbsp;16931 or above) is needed.</p>
${official}`,
  },
  {
    slug: 'e-invoicing-eu', lang: 'en', alt: { de: 'de/e-rechnung-pflicht', nl: 'nl/e-factureren-verplicht' },
    title: 'E-invoicing in the EU: country overview (informal)',
    description: 'Informal overview of B2B e-invoicing obligations in Germany, Belgium, France, Poland and the Netherlands, with links to official sources.',
    body: `<h1>E-invoicing in the EU: informal overview</h1>
<p><strong>Not legal or tax advice.</strong> Dates below are summaries and may change; always check the official source.</p>
<table><tr><th>Country</th><th>Status (checked against official sources, see links)</th></tr>
<tr><td>Germany</td><td>Receiving structured e-invoices (EN&nbsp;16931, e.g. XRechnung or ZUGFeRD) is mandatory for domestic B2B since <strong>1 Jan 2025</strong>. Issuing: transition until the end of 2026; for businesses with prior-year turnover up to €800,000, until the end of 2027. In practice: mandatory issuing from <strong>1 Jan 2027</strong> (turnover above €800,000) and <strong>1 Jan 2028</strong> (all others). Source: <a href="https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html" rel="noopener">BMF FAQ E-Rechnung</a>.</td></tr>
<tr><td>Belgium</td><td>B2B e-invoicing (structured invoices between VAT-liable businesses, usually via Peppol) is mandatory from <strong>1 Jan 2026</strong> (law of 6 Feb 2024). Source: <a href="https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingcountrysheets/pages/881983566/Poland" rel="noopener">EC country sheet</a> and <a href="https://einvoice.fgov.be/" rel="noopener">FOD Financiën</a>.</td></tr>
<tr><td>France</td><td>Phased reform via accredited platforms: from <strong>1 Sept 2026</strong> all businesses must be able to receive e-invoices and large and mid-size companies must issue them; small businesses follow on <strong>1 Sept 2027</strong>. Not re-verified here on the DGFiP site (it was unreachable); check <a href="https://www.impots.gouv.fr/professionnel/e-facturation" rel="noopener">impots.gouv.fr</a>.</td></tr>
<tr><td>Poland</td><td>KSeF (national e-invoicing system) is being phased in during 2026; the Ministry of Finance portal states KSeF applies to <strong>everyone from 1 Jan 2027</strong>. Source: <a href="https://ksef.podatki.gov.pl/" rel="noopener">ksef.podatki.gov.pl</a>.</td></tr>
<tr><td>Netherlands</td><td>No general B2B mandate yet; Peppol is used for public-sector invoicing.</td></tr></table>
<p>At EU level, the ViDA package introduces digital reporting and e-invoicing rules in the coming years.</p>
<p><a href="./">Create or validate an e-invoice file</a> in your browser.</p>
${official}`,
  },
  {
    slug: 'privacy', lang: 'en', alt: { de: 'de/datenschutz', nl: 'nl/privacy' },
    title: 'Privacy',
    description: 'How the EU E-Invoice Tool handles your data: invoice data stays in your browser.',
    body: `<h1>Privacy</h1>
<p>Invoice data you enter or files you select are processed <strong>locally in your browser</strong>. They are not sent to our servers and are not stored.</p>
<p>We use privacy-friendly, cookieless aggregate analytics (anonymous counters for page views, visits and a coarse referrer bucket such as “search”; no IP addresses, no identifiers, never invoice content). No advertising cookies are set at present. If this changes (for example ads or affiliate links), this page will be updated first.</p>
<p>The site is hosted on a static-hosting provider that may process technical request data (such as IP addresses) in server logs.</p>`,
  },
  {
    slug: 'disclaimer', lang: 'en', alt: { de: 'de/haftungsausschluss', nl: 'nl/disclaimer' },
    title: 'Disclaimer',
    description: 'This tool is a formatting aid and provides no legal or tax advice.',
    body: `<h1>Disclaimer</h1>
<p>EU E-Invoice Tool is a free formatting and checking aid. It is provided <strong>"as is" without warranty</strong>. It does not provide legal, tax or accounting advice.</p>
<ul>
<li>Generated files and validation results may be incomplete or wrong. Built-in checks cover a subset of EN&nbsp;16931 / XRechnung rules, not the full official Schematron rules.</li>
<li>You are responsible for the content of your invoices and for compliance with the rules that apply to you.</li>
<li>Always verify important invoices with the official validator and, where needed, a qualified adviser.</li>
</ul>`,
  },
];
