// Content pages. Facts are hedged on purpose: rules change, always link to official sources.
export const SITE_NAME = 'EU E-Invoice Tool';

const official = `<p><small>Sources and official information: <a href="https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108974/Registry+of+supporting+artefacts+to+implement+EN16931" rel="noopener">European Commission EN 16931 registry</a>, <a href="https://xeinkauf.de/xrechnung/" rel="noopener">KoSIT / XStandards Einkauf (XRechnung)</a>, <a href="https://fnfe-mpe.org/factur-x/" rel="noopener">FNFE-MPE (Factur-X)</a>. Rules and deadlines change; verify with the authorities or a tax adviser.</small></p>`;

export const pages = [
  {
    slug: 'xrechnung', lang: 'en',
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
    slug: 'factur-x', lang: 'en',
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
    slug: 'e-factuur', lang: 'nl',
    title: 'E-factuur maken: gratis UBL/XRechnung generator en validator',
    description: 'Maak gratis een e-factuur (UBL / XRechnung / Factur-X) of controleer een bestaand bestand, volledig in je browser.',
    body: `<h1>E-factuur maken (NL/BE)</h1>
<p>Een e-factuur is een gestructureerd XML-bestand dat een computer rechtstreeks kan verwerken, in tegenstelling tot een pdf. In Europa is de norm EN&nbsp;16931; veelgebruikte syntaxen zijn UBL en CII, en het Peppol-netwerk wordt veel gebruikt voor verzending.</p>
<ul>
<li><strong>België:</strong> verplichte B2B e-facturatie via Peppol is gepland vanaf 2026 voor Belgische ondernemingen. Controleer de actuele regels bij de FOD Financiën.</li>
<li><strong>Nederland:</strong> er is (nog) geen algemene B2B-verplichting; e-facturatie naar de overheid verloopt via Peppol. Duitse klanten kunnen wel een XRechnung of ZUGFeRD vragen.</li>
</ul>
<p><a href="./"><strong>Maak nu een UBL-/XRechnung-bestand</strong></a> (de interface is Engelstalig). Je gegevens verlaten je browser niet.</p>
<p><em>Dit is een hulpmiddel voor het opmaken van bestanden en geen juridisch of fiscaal advies. Controleer de regels en deadlines bij de overheid of je adviseur.</em></p>
${official}`,
  },
  {
    slug: 'e-invoicing-eu', lang: 'en',
    title: 'E-invoicing in the EU: country overview (informal)',
    description: 'Informal overview of B2B e-invoicing obligations in Germany, Belgium, France, Poland and the Netherlands, with links to official sources.',
    body: `<h1>E-invoicing in the EU: informal overview</h1>
<p><strong>Not legal or tax advice.</strong> Dates below are summaries and may change; always check the official source.</p>
<table><tr><th>Country</th><th>Summary (verify!)</th></tr>
<tr><td>Germany</td><td>Businesses must be able to <em>receive</em> structured e-invoices since 1 Jan 2025. Issuing obligations phase in with transition periods (larger businesses first, 2027 and 2028). Formats: XRechnung, ZUGFeRD (EN 16931 profile or above).</td></tr>
<tr><td>Belgium</td><td>B2B e-invoicing via Peppol planned to be mandatory from 2026.</td></tr>
<tr><td>France</td><td>Reform based on certified platforms, phased from September 2026. Factur-X is one of the accepted formats.</td></tr>
<tr><td>Poland</td><td>National KSeF system; mandatory phase-in starting 2026.</td></tr>
<tr><td>Netherlands</td><td>No general B2B mandate yet; Peppol used for the public sector.</td></tr></table>
<p>At EU level, the ViDA package introduces digital reporting and e-invoicing rules in the coming years.</p>
<p><a href="./">Create or validate an e-invoice file</a> in your browser.</p>
${official}`,
  },
  {
    slug: 'privacy', lang: 'en',
    title: 'Privacy',
    description: 'How the EU E-Invoice Tool handles your data: invoice data stays in your browser.',
    body: `<h1>Privacy</h1>
<p>Invoice data you enter or files you select are processed <strong>locally in your browser</strong>. They are not sent to our servers and are not stored.</p>
<p>We use privacy-friendly, cookieless aggregate analytics (page views and anonymous button counts, never invoice content). No advertising cookies are set at present. If this changes (for example ads or affiliate links), this page will be updated first.</p>
<p>The site is hosted on a static-hosting provider that may process technical request data (such as IP addresses) in server logs.</p>`,
  },
  {
    slug: 'disclaimer', lang: 'en',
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
