// Localized home page (tool UI). Static text only; dynamic strings live in src/i18n.js.
const T = {
  en: {
    steps: ['Invoice', 'Seller', 'Buyer', 'Payment', 'Items'], preview: 'XML preview (UBL)', previewEmpty: 'Fill in the form to see the XML.',
    chips: ['No upload', 'Checked with KoSIT 1.6.3', 'XRechnung', 'ZUGFeRD'], live: 'Live check', net: 'Net', vatL: 'VAT', gross: 'Total',
    title: 'Create XRechnung & Factur-X e-invoices free, in your browser',
    description: 'Create and check EN 16931 e-invoices (XRechnung UBL, Factur-X/ZUGFeRD CII XML) for free. No signup, no upload: your data stays in your browser.',
    h1: 'Create and validate e-invoices for free',
    lead: 'XRechnung (UBL) and Factur-X / ZUGFeRD XML (EN&nbsp;16931). Runs in your browser: <strong>no signup, no upload, no cookies</strong>.',
    banner: 'Formatting tool, not tax or legal advice. <a href="{r}disclaimer.html">Details</a>',
    tabGen: 'Create e-invoice', tabVal: 'Check a file',
    example: 'Fill with example', save: 'Remember my seller details in this browser', saveHint: 'Stored only in your browser (localStorage). Nothing is sent anywhere.', clear: 'Forget saved data',
    invoice: 'Invoice', number: 'Invoice number', issueDate: 'Issue date', dueDate: 'Due date', deliveryDate: 'Delivery / service date', currency: 'Currency',
    buyerReference: 'Buyer reference (Leitweg-ID for German public bodies)', paymentTerms: 'Payment terms (optional)', note: 'Note (optional)',
    exemption: 'VAT exemption / reverse-charge text', exemptionHint: 'Required for categories E, AE, K, G, O. Small-business exemption (Germany): category E with "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet."',
    seller: 'Seller (you)', buyer: 'Buyer', name: 'Name', street: 'Street and number', postcode: 'Postcode', city: 'City', country: 'Country', vatId: 'VAT ID', vatIdOpt: 'VAT ID (optional)',
    taxId: 'Tax number (if no VAT ID)', contactName: 'Contact person', phone: 'Phone', email: 'E-mail', emailOpt: 'E-mail (optional)',
    payment: 'Payment', iban: 'IBAN', bic: 'BIC (optional)',
    lines: 'Line items (net prices)', add: '+ Add line', profile: 'Validation profile', pXr: 'XRechnung (Germany, strict)', pEn: 'EN 16931 only',
    contactH: 'Contact (required for XRechnung)', dlUbl: 'Download XRechnung', dlCii: 'Download ZUGFeRD XML', tagUbl: 'UBL · .xml', tagCii: 'CII · .xml', ciiShort: 'XML only, no PDF.', waitShort: 'ZUGFeRD-PDF in the works → waitlist', more: 'More about this', eg: 'e.g.', checking: '{n} rules will be checked', missing: 'Still to fill in:', hint: 'Not valid yet. See the list above.',
    ciiNote: 'This is the XML only, not a PDF. A Factur-X/ZUGFeRD <em>PDF</em> needs the XML embedded in a PDF/A-3 file; this tool does not do that yet. XML-only is accepted by many systems and is valid as a German e-invoice when sent as XML.',
    successH: 'Downloaded. What next?',
    successBody: 'Passed the built-in checks (core EN&nbsp;16931 / XRechnung rules). Before sending an important invoice, run the file through the <a href="https://github.com/itplr-kosit/validator" rel="noopener">official KoSIT validator</a>, then send it by e-mail or upload it to your customer\'s portal as agreed.',
    support: 'Free and open source. If it saved you time, <a href="{support}" rel="noopener">tell us what is missing or support the project</a>.',
    valDrop: 'Drop a UBL or CII invoice XML here, or', valChoose: 'Choose invoice XML',
    guides: 'Guides', skip: 'Skip to content', skipForm: 'Skip to the form',
    guideLinks: [['xrechnung.html', 'XRechnung: what it is and how to create one'], ['factur-x.html', 'Factur-X / ZUGFeRD explained'], ['e-invoicing-eu.html', 'E-invoicing in the EU: country overview'], ['de/', 'Deutsch'], ['nl/', 'Nederlands']],
    nav: [['xrechnung.html', 'XRechnung'], ['factur-x.html', 'Factur-X'], ['e-invoicing-eu.html', 'EU overview']],
    footer: 'Free formatting tool, no legal or tax advice. Your invoice data stays in your browser. Checked against XRechnung 3.0.2 and KoSIT validator 1.6.3.',
    privacy: ['privacy.html', 'Privacy'], disclaimer: ['disclaimer.html', 'Disclaimer'], impressum: ['impressum.html', 'Legal notice'],
    wait: 'Want a ZUGFeRD <em>PDF</em> (PDF/A-3 with embedded XML)? <a href="{wl}" rel="noopener">Join the waitlist</a> (opens a GitHub issue, no e-mail needed).',
    errTitle: 'Please fix the highlighted fields',
  },
  de: {
    steps: ['Rechnung', 'Verkäufer', 'Käufer', 'Zahlung', 'Positionen'], preview: 'XML-Vorschau (UBL)', previewEmpty: 'Füllen Sie das Formular aus, um die XML zu sehen.',
    chips: ['Kein Upload', 'Geprüft mit KoSIT 1.6.3', 'XRechnung', 'ZUGFeRD'], live: 'Live-Prüfung', net: 'Netto', vatL: 'USt', gross: 'Brutto',
    title: 'XRechnung & ZUGFeRD kostenlos erstellen und prüfen',
    description: 'XRechnung (UBL) und ZUGFeRD/Factur-X (CII) kostenlos erstellen und prüfen. Direkt im Browser, ohne Anmeldung, ohne Upload. Prüfung gegen XRechnung 3.0.2.',
    h1: 'XRechnung &amp; ZUGFeRD kostenlos erstellen und prüfen',
    lead: 'Direkt im Browser, <strong>ohne Anmeldung, ohne Upload, ohne Cookies</strong>. Für Rechnungen an Behörden und Geschäftskunden, die seit 2025 E-Rechnungen verlangen. Erzeugt XRechnung (UBL) und ZUGFeRD-/Factur-X-XML (EN&nbsp;16931).',
    banner: 'Reines Hilfsmittel zur Erstellung, keine Steuer- oder Rechtsberatung. <a href="{r}de/haftungsausschluss.html">Details</a>',
    tabGen: 'E-Rechnung erstellen', tabVal: 'Datei prüfen',
    example: 'Beispiel einfügen', save: 'Meine Daten als Verkäufer in diesem Browser speichern', saveHint: 'Nur im Browser gespeichert (localStorage), nichts wird übertragen.', clear: 'Gespeicherte Daten löschen',
    invoice: 'Rechnung', number: 'Rechnungsnummer', issueDate: 'Rechnungsdatum', dueDate: 'Fälligkeitsdatum', deliveryDate: 'Liefer-/Leistungsdatum', currency: 'Währung',
    buyerReference: 'Leitweg-ID / Käuferreferenz', paymentTerms: 'Zahlungsbedingungen (optional)', note: 'Hinweis (optional)',
    exemption: 'Steuerbefreiungsgrund / Reverse-Charge-Hinweis', exemptionHint: 'Pflicht bei den Kategorien E, AE, K, G, O. Kleinunternehmer: Kategorie E mit „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.“',
    seller: 'Verkäufer (Sie)', buyer: 'Käufer', name: 'Name / Firma', street: 'Straße und Hausnummer', postcode: 'PLZ', city: 'Ort', country: 'Land', vatId: 'USt-IdNr.', vatIdOpt: 'USt-IdNr. (optional)',
    taxId: 'Steuernummer (falls keine USt-IdNr.)', contactName: 'Ansprechpartner', phone: 'Telefon', email: 'E-Mail', emailOpt: 'E-Mail (optional)',
    payment: 'Zahlung', iban: 'IBAN', bic: 'BIC (optional)',
    lines: 'Positionen (Nettopreise)', add: '+ Position hinzufügen', profile: 'Prüfprofil', pXr: 'XRechnung (Deutschland, streng)', pEn: 'Nur EN 16931',
    contactH: 'Kontakt (Pflicht bei XRechnung)', dlUbl: 'XRechnung laden', dlCii: 'ZUGFeRD-XML laden', tagUbl: 'UBL · .xml', tagCii: 'CII · .xml', ciiShort: 'Nur XML, kein PDF.', waitShort: 'ZUGFeRD-PDF in Arbeit → Warteliste', more: 'Mehr dazu', eg: 'z. B.', checking: '{n} Regeln werden geprüft', missing: 'Noch auszufüllen:', hint: 'Noch nicht gültig. Siehe Liste oben.',
    ciiNote: 'Das ist nur die XML-Datei, kein PDF. Ein ZUGFeRD-<em>PDF</em> (PDF mit eingebettetem XML) folgt noch und erfordert die Einbettung des XML in eine PDF/A-3-Datei; das bietet dieses Tool noch nicht. Als reine XML-Datei versendet gilt sie bereits als E-Rechnung im Sinne des UStG.',
    successH: 'Heruntergeladen. Wie geht es weiter?',
    successBody: 'Die eingebauten Prüfungen (Kernregeln EN&nbsp;16931 / XRechnung) wurden bestanden. Prüfen Sie wichtige Rechnungen vor dem Versand zusätzlich mit dem <a href="https://github.com/itplr-kosit/validator" rel="noopener">offiziellen KoSIT-Validator</a> und senden Sie die Datei dann per E-Mail oder Peppol-Zugangspunkt, wie mit Ihrem Kunden vereinbart.',
    support: 'Kostenlos und Open Source. Wenn es Ihnen Zeit gespart hat: <a href="{support}" rel="noopener">Sagen Sie uns, was fehlt, oder unterstützen Sie das Projekt</a>.',
    valDrop: 'XML-Datei (UBL oder CII) hier ablegen oder', valChoose: 'Rechnungs-XML auswählen',
    guides: 'Ratgeber', skip: 'Zum Inhalt springen', skipForm: 'Zum Formular',
    guideLinks: [['de/xrechnung-erstellen.html', 'XRechnung erstellen: Pflichtfelder und Fehler vermeiden'], ['de/zugferd.html', 'ZUGFeRD und Factur-X erklärt'], ['de/e-rechnung-pflicht.html', 'E-Rechnungspflicht: Fristen und Übergangsregeln'], ['./', 'English'], ['nl/', 'Nederlands']],
    nav: [['de/xrechnung-erstellen.html', 'XRechnung'], ['de/zugferd.html', 'ZUGFeRD'], ['de/e-rechnung-pflicht.html', 'E-Rechnungspflicht']],
    footer: 'Kostenloses Formatierungswerkzeug, keine Rechts- oder Steuerberatung. Ihre Rechnungsdaten bleiben im Browser. Geprüft gegen XRechnung 3.0.2 und KoSIT-Validator 1.6.3.',
    privacy: ['de/datenschutz.html', 'Datenschutz'], disclaimer: ['de/haftungsausschluss.html', 'Haftungsausschluss'], impressum: ['de/impressum.html', 'Impressum'],
    wait: 'ZUGFeRD-<em>PDF</em> (PDF/A-3 mit eingebettetem XML) gewünscht? <a href="{wl}" rel="noopener">Auf die Warteliste</a> (öffnet ein GitHub-Issue, keine E-Mail nötig).',
    errTitle: 'Bitte korrigieren Sie die markierten Felder',
  },
  nl: {
    steps: ['Factuur', 'Verkoper', 'Koper', 'Betaling', 'Factuurregels'], preview: 'XML-voorbeeld (UBL)', previewEmpty: 'Vul het formulier in om de XML te zien.',
    chips: ['Geen upload', 'Getest met KoSIT 1.6.3', 'XRechnung', 'ZUGFeRD'], live: 'Live controle', net: 'Netto', vatL: 'Btw', gross: 'Totaal',
    title: 'Gratis e-factuur maken: XRechnung & Factur-X in je browser',
    description: 'Maak gratis een XRechnung of e-factuur (EN 16931, UBL/CII) en controleer die. Direct in je browser, zonder account, zonder upload.',
    h1: 'Duitse klant die een XRechnung vraagt? Maak hem gratis in je browser',
    lead: 'Maak en controleer e-facturen (XRechnung/UBL, Factur-X-/ZUGFeRD-XML, EN&nbsp;16931). <strong>Zonder account, zonder upload, zonder cookies</strong>: je gegevens blijven in je browser.',
    banner: 'Hulpmiddel voor het opstellen van e-facturen, geen belasting- of juridisch advies. <a href="{r}nl/disclaimer.html">Meer info</a>',
    tabGen: 'E-factuur maken', tabVal: 'Bestand controleren',
    example: 'Voorbeeld invullen', save: 'Mijn gegevens als verkoper onthouden in deze browser', saveHint: 'Alleen opgeslagen in je browser (localStorage), er wordt niets verstuurd.', clear: 'Opgeslagen gegevens wissen',
    invoice: 'Factuur', number: 'Factuurnummer', issueDate: 'Factuurdatum', dueDate: 'Vervaldatum', deliveryDate: 'Leverdatum / datum dienstverlening', currency: 'Valuta',
    buyerReference: 'Klantreferentie (Leitweg-ID bij Duitse overheden)', paymentTerms: 'Betalingsvoorwaarden (optioneel)', note: 'Opmerking (optioneel)',
    exemption: 'Reden btw-vrijstelling / btw verlegd', exemptionHint: 'Verplicht bij de categorieën E, AE, K, G, O. Bijvoorbeeld voor verlegde btw: "Btw verlegd".',
    seller: 'Verkoper (jij)', buyer: 'Koper', name: 'Naam / bedrijfsnaam', street: 'Straat en huisnummer', postcode: 'Postcode', city: 'Plaats', country: 'Land', vatId: 'Btw-nummer', vatIdOpt: 'Btw-nummer (optioneel)',
    taxId: 'Fiscaal nummer (alleen als je geen btw-nummer hebt)', contactName: 'Contactpersoon', phone: 'Telefoon', email: 'E-mail', emailOpt: 'E-mail (optioneel)',
    payment: 'Betaling', iban: 'IBAN', bic: 'BIC (optioneel)',
    lines: 'Factuurregels (netto prijzen)', add: '+ Regel toevoegen', profile: 'Controleprofiel', pXr: 'XRechnung (Duitsland, streng)', pEn: 'Alleen EN 16931',
    contactH: 'Contactgegevens (verplicht bij XRechnung)', dlUbl: 'XRechnung downloaden', dlCii: 'ZUGFeRD-XML downloaden', tagUbl: 'UBL · .xml', tagCii: 'CII · .xml', ciiShort: 'Alleen XML, geen pdf.', waitShort: 'Factur-X-pdf in de maak → wachtlijst', more: 'Meer hierover', eg: 'bijv.', checking: '{n} regels worden gecontroleerd', missing: 'Nog invullen:', hint: 'Nog niet geldig. Zie de lijst hierboven.',
    ciiNote: 'Dit is alleen het XML-bestand, geen pdf. Een Factur-X-/ZUGFeRD-<em>pdf</em> vraagt om het XML ingebed in een PDF/A-3-bestand; dat doet deze tool nog niet. Veel systemen accepteren de XML ook los.',
    successH: 'Gedownload. En nu?',
    successBody: 'De ingebouwde controles (kernregels EN&nbsp;16931 / XRechnung) zijn doorstaan. Controleer belangrijke facturen voor verzending ook met de <a href="https://github.com/itplr-kosit/validator" rel="noopener">officiële KoSIT-validator</a> en verstuur het bestand daarna zoals afgesproken met je klant (e-mail of portaal).',
    support: 'Gratis en open source. Heeft het je tijd bespaard? <a href="{support}" rel="noopener">Laat weten wat er ontbreekt of steun het project</a>.',
    valDrop: 'Sleep hier een UBL- of CII-factuur-XML naartoe, of', valChoose: 'Factuur-XML kiezen',
    guides: 'Gidsen', skip: 'Naar de inhoud', skipForm: 'Naar het formulier',
    guideLinks: [['nl/e-factureren-verplicht.html', 'E-factureren: wat verandert er voor ZZP\'ers en mkb?'], ['nl/peppol.html', 'Peppol en XRechnung: Duitse klanten factureren'], ['./', 'English'], ['de/', 'Deutsch']],
    nav: [['nl/e-factureren-verplicht.html', 'E-factureren'], ['nl/peppol.html', 'Peppol / XRechnung']],
    footer: 'Gratis opmaakhulpmiddel, geen juridisch of fiscaal advies. Je factuurgegevens blijven in je browser. Gecontroleerd tegen XRechnung 3.0.2 en KoSIT-validator 1.6.3.',
    privacy: ['nl/privacy.html', 'Privacy'], disclaimer: ['nl/disclaimer.html', 'Disclaimer'], impressum: ['nl/colofon.html', 'Colofon'],
    wait: 'Een Factur-X-/ZUGFeRD-<em>pdf</em> (PDF/A-3 met ingebed XML) nodig? <a href="{wl}" rel="noopener">Zet je op de wachtlijst</a> (opent een GitHub-issue, geen e-mail nodig).',
    errTitle: 'Corrigeer de gemarkeerde velden',
  },
};
export const copy = T;
const WAITLIST = 'https://github.com/GerardD95/eu-einvoice-tool/issues/new?title=Waitlist%3A%20ZUGFeRD%20PDF%2FA-3&body=I%20would%20use%20PDF%2FA-3%20embedding.';

const INVOICE_SVG = `<svg class="hero-art" viewBox="0 0 220 250" aria-hidden="true" focusable="false"><g transform="rotate(3 110 125)"><rect x="20" y="14" width="170" height="220" rx="6" class="p-sheet"/><rect x="38" y="34" width="60" height="8" rx="2" class="p-ink"/><rect x="38" y="52" width="40" height="5" rx="2" class="p-line"/><g class="p-line"><rect x="38" y="84" width="134" height="4"/><rect x="38" y="98" width="134" height="4"/><rect x="38" y="112" width="134" height="4"/><rect x="38" y="126" width="100" height="4"/></g><rect x="108" y="160" width="64" height="2" class="p-ink"/><rect x="128" y="172" width="44" height="7" rx="2" class="p-ink"/><g transform="rotate(-12 70 190)"><circle cx="70" cy="190" r="26" class="p-stamp"/><path d="M57 190l9 9 17-19" class="p-tick"/></g></g></svg>`;

export function homeBody(lang, { support }) {
  const t = T[lang];
  const r = lang === 'en' ? '' : '../';
  const href = (u) => r + u;
  const wl = (x) => x.replace('{wl}', WAITLIST);
  const L = (name, label, extra = '', cls = '') => `<label${cls ? ` class="${cls}"` : ''}>${label}<input name="${name}" ${extra}></label>`;
  const cc = { en: '', de: 'DE', nl: 'NL' }[lang];
  const party = (p, opt) => `<div class="grid pgrid">
${L(`${p}.name`, t.name, 'autocomplete="organization"', 'c6')}${L(`${p}.street`, t.street, '', 'c6')}${L(`${p}.postcode`, t.postcode, '', 'c2')}${L(`${p}.city`, t.city, '', 'c4')}
${L(`${p}.country`, t.country, `maxlength="2" list="countries" value="${cc}" autocapitalize="characters"`, 'c2')}${L(`${p}.vatId`, opt ? t.vatIdOpt : t.vatId, `placeholder="${t.eg} ${{ en: 'DE123456789', de: 'DE123456789', nl: 'NL123456789B01' }[lang]}"`, 'c4')}
${p === 'seller' ? L('seller.taxId', t.taxId, '', 'c6') + `<details class="contact c6" open><summary>${t.contactH}</summary><div class="grid pgrid">` + L('seller.contactName', t.contactName, '', 'c6') + L('seller.phone', t.phone, 'type="tel"', 'c3') + L('seller.email', t.email, 'type="email"', 'c3') + '</div></details>' : L('buyer.email', t.emailOpt, 'type="email"', 'c6')}
</div>`;
  return `<main id="main" data-lang="${lang}" data-support="${support}">
<div class="hero"><div class="hero-text">
<h1>${t.h1}</h1>
<p class="lead">${t.lead}</p>
<ul class="chips">${t.chips.map((c) => `<li>${c}</li>`).join('')}</ul>
<p class="banner">${t.banner.replace('{r}', r)}</p>
</div>${INVOICE_SVG}</div>
<div class="tabs" role="tablist">
  <button class="tab" role="tab" id="t-gen" aria-controls="p-gen" data-panel="p-gen" aria-selected="true">${t.tabGen}</button>
  <button class="tab" role="tab" id="t-val" aria-controls="p-val" data-panel="p-val" aria-selected="false" tabindex="-1">${t.tabVal}</button>
</div>
<section id="p-gen" class="panel" role="tabpanel" aria-labelledby="t-gen">
<div class="work">
<form id="gen-form" autocomplete="off" novalidate>
<ol class="steps" id="steps">${t.steps.map((x, i) => `<li data-step="${i}"><a href="#s${i}"><span class="n">${i + 1}</span>${x}</a></li>`).join('')}</ol>
<p class="try"><button type="button" class="link" id="example">${t.example}</button></p>
<fieldset id="s0"><legend>${t.invoice}</legend><div class="grid">
${L('number', t.number)}${L('issueDate', t.issueDate, 'type="date"')}${L('dueDate', t.dueDate, 'type="date"')}${L('deliveryDate', t.deliveryDate, 'type="date"')}
${L('currency', t.currency, 'value="EUR" maxlength="3"')}${L('buyerReference', t.buyerReference)}${L('paymentTerms', t.paymentTerms)}${L('note', t.note)}
</div>
<label class="wide">${t.exemption}<input name="vatExemptionReason"><small>${t.exemptionHint}</small></label></fieldset>
<div class="cols">
<fieldset id="s1"><legend>${t.seller}</legend>${party('seller', false)}
<label class="check"><input type="checkbox" id="remember"> ${t.save}</label><small>${t.saveHint}</small> <button type="button" class="link" id="forget">${t.clear}</button></fieldset>
<fieldset id="s2"><legend>${t.buyer}</legend>${party('buyer', true)}</fieldset>
</div>
<fieldset id="s3"><legend>${t.payment}</legend><div class="grid">${L('iban', t.iban, `autocomplete="off" placeholder="${t.eg} DE89 3704 0044 0532 0130 00"`)}${L('bic', t.bic)}</div></fieldset>
<fieldset id="s4"><legend>${t.lines}</legend>
<div id="lines" class="lines"></div>
<div class="actions"><button type="button" class="ghost" id="add-line">${t.add}</button></div>
</fieldset>
<label class="prof">${t.profile}<select name="profile"><option value="xrechnung">${t.pXr}</option><option value="en16931">${t.pEn}</option></select></label>
<div id="gen-issues" aria-live="polite"></div>
</form>
<aside class="side" id="live" aria-label="${t.live}">
<h2>${t.live}</h2>
<dl id="totals" aria-live="polite"></dl>
<p id="pill" class="pill" role="status"></p>
<p id="status" class="status" role="status"></p>
<ul id="missing" class="missing" aria-label="${t.missing}"></ul>
<div class="side-actions">
<button type="button" id="gen-ubl">${t.dlUbl} <small>${t.tagUbl}</small></button>
<button type="button" id="gen-cii" class="secondary">${t.dlCii} <small>${t.tagCii}</small></button>
</div>
<p class="note">${t.ciiShort} <a href="${WAITLIST}" rel="noopener">${t.waitShort}</a></p>
<details class="more"><summary>${t.more}</summary><p class="note">${t.ciiNote}</p><p class="note">${wl(t.wait)}</p></details>
<details class="xml"><summary>${t.preview}</summary><pre id="xml" tabindex="0" data-empty="${t.previewEmpty}"></pre></details>
<div id="success" class="success" hidden tabindex="-1"><h3>${t.successH}</h3><p>${t.successBody}</p><p>${t.support.replace('{support}', support)}</p><p>${wl(t.wait)}</p></div>
</aside>
</div>
<div class="sbar" id="sbar"><span id="sbar-pill" class="pill idle"></span><button type="button" id="sbar-go">${t.dlUbl}</button></div>
<datalist id="countries">${['DE', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'CH', 'GB'].map((c) => `<option value="${c}">`).join('')}</datalist>
</section>
<section id="p-val" class="panel" role="tabpanel" aria-labelledby="t-val" hidden>
<label class="prof">${t.profile}<select name="valprofile"><option value="xrechnung">${t.pXr}</option><option value="en16931">${t.pEn}</option></select></label>
<div id="drop"><p>${t.valDrop}</p><input id="file" type="file" accept=".xml,application/xml,text/xml" aria-label="${t.valChoose}"></div>
<p id="val-summary"></p>
<div id="val-issues" aria-live="polite"></div>
</section>
<section class="prose">
<h2>${t.guides}</h2>
<ul>${t.guideLinks.map(([u, l]) => `<li><a href="${href(u)}">${l}</a></li>`).join('')}</ul>
</section>
</main>
<script type="module" src="${r}app.js"></script>`;
}
