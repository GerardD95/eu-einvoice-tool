// Localized home page (tool UI). Static text only; dynamic strings live in src/i18n.js.
const T = {
  en: {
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
    dlUbl: 'Download XRechnung (UBL XML)', dlCii: 'Download CII XML (Factur-X / ZUGFeRD data)',
    ciiNote: 'This is the XML only, not a PDF. A Factur-X/ZUGFeRD <em>PDF</em> needs the XML embedded in a PDF/A-3 file; this tool does not do that yet. XML-only is accepted by many systems and is valid as a German e-invoice when sent as XML.',
    successH: 'Downloaded. What next?',
    successBody: 'Passed the built-in checks (core EN&nbsp;16931 / XRechnung rules). Before sending an important invoice, run the file through the <a href="https://github.com/itplr-kosit/validator" rel="noopener">official KoSIT validator</a>, then send it by e-mail or upload it to your customer\'s portal as agreed.',
    support: 'Free and open source. If it saved you time, <a href="{support}" rel="noopener">tell us what is missing or support the project</a>.',
    valDrop: 'Drop a UBL or CII invoice XML here, or', valChoose: 'Choose invoice XML',
    guides: 'Guides', skip: 'Skip to content',
    guideLinks: [['xrechnung.html', 'XRechnung: what it is and how to create one'], ['factur-x.html', 'Factur-X / ZUGFeRD explained'], ['e-invoicing-eu.html', 'E-invoicing in the EU: country overview'], ['de/', 'Deutsch'], ['nl/', 'Nederlands']],
    nav: [['xrechnung.html', 'XRechnung'], ['factur-x.html', 'Factur-X'], ['e-invoicing-eu.html', 'EU overview']],
    footer: 'Free formatting tool, no legal or tax advice. Your invoice data stays in your browser. Checked against XRechnung 3.0.2 and KoSIT validator 1.6.3.',
    privacy: ['privacy.html', 'Privacy'], disclaimer: ['disclaimer.html', 'Disclaimer'], impressum: ['impressum.html', 'Legal notice'],
    wait: 'Want a ZUGFeRD <em>PDF</em> (PDF/A-3 with embedded XML)? <a href="{wl}" rel="noopener">Join the waitlist</a> (opens a GitHub issue, no e-mail needed).',
    errTitle: 'Please fix the highlighted fields',
  },
  de: {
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
    dlUbl: 'XRechnung herunterladen (UBL-XML)', dlCii: 'CII-XML herunterladen (ZUGFeRD-/Factur-X-Daten)',
    ciiNote: 'Das ist nur die XML-Datei, kein PDF. Ein ZUGFeRD-<em>PDF</em> (PDF mit eingebettetem XML) folgt noch und erfordert die Einbettung des XML in eine PDF/A-3-Datei; das bietet dieses Tool noch nicht. Als reine XML-Datei versendet gilt sie bereits als E-Rechnung im Sinne des UStG.',
    successH: 'Heruntergeladen. Wie geht es weiter?',
    successBody: 'Die eingebauten Prüfungen (Kernregeln EN&nbsp;16931 / XRechnung) wurden bestanden. Prüfen Sie wichtige Rechnungen vor dem Versand zusätzlich mit dem <a href="https://github.com/itplr-kosit/validator" rel="noopener">offiziellen KoSIT-Validator</a> und senden Sie die Datei dann per E-Mail oder Peppol-Zugangspunkt, wie mit Ihrem Kunden vereinbart.',
    support: 'Kostenlos und Open Source. Wenn es Ihnen Zeit gespart hat: <a href="{support}" rel="noopener">Sagen Sie uns, was fehlt, oder unterstützen Sie das Projekt</a>.',
    valDrop: 'XML-Datei (UBL oder CII) hier ablegen oder', valChoose: 'Rechnungs-XML auswählen',
    guides: 'Ratgeber', skip: 'Zum Inhalt springen',
    guideLinks: [['de/xrechnung-erstellen.html', 'XRechnung erstellen: Pflichtfelder und Fehler vermeiden'], ['de/zugferd.html', 'ZUGFeRD und Factur-X erklärt'], ['de/e-rechnung-pflicht.html', 'E-Rechnungspflicht: Fristen und Übergangsregeln'], ['./', 'English'], ['nl/', 'Nederlands']],
    nav: [['de/xrechnung-erstellen.html', 'XRechnung'], ['de/zugferd.html', 'ZUGFeRD'], ['de/e-rechnung-pflicht.html', 'E-Rechnungspflicht']],
    footer: 'Kostenloses Formatierungswerkzeug, keine Rechts- oder Steuerberatung. Ihre Rechnungsdaten bleiben im Browser. Geprüft gegen XRechnung 3.0.2 und KoSIT-Validator 1.6.3.',
    privacy: ['de/datenschutz.html', 'Datenschutz'], disclaimer: ['de/haftungsausschluss.html', 'Haftungsausschluss'], impressum: ['de/impressum.html', 'Impressum'],
    wait: 'ZUGFeRD-<em>PDF</em> (PDF/A-3 mit eingebettetem XML) gewünscht? <a href="{wl}" rel="noopener">Auf die Warteliste</a> (öffnet ein GitHub-Issue, keine E-Mail nötig).',
    errTitle: 'Bitte korrigieren Sie die markierten Felder',
  },
  nl: {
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
    dlUbl: 'XRechnung downloaden (UBL-XML)', dlCii: 'CII-XML downloaden (Factur-X-/ZUGFeRD-data)',
    ciiNote: 'Dit is alleen het XML-bestand, geen pdf. Een Factur-X-/ZUGFeRD-<em>pdf</em> vraagt om het XML ingebed in een PDF/A-3-bestand; dat doet deze tool nog niet. Veel systemen accepteren de XML ook los.',
    successH: 'Gedownload. En nu?',
    successBody: 'De ingebouwde controles (kernregels EN&nbsp;16931 / XRechnung) zijn doorstaan. Controleer belangrijke facturen voor verzending ook met de <a href="https://github.com/itplr-kosit/validator" rel="noopener">officiële KoSIT-validator</a> en verstuur het bestand daarna zoals afgesproken met je klant (e-mail of portaal).',
    support: 'Gratis en open source. Heeft het je tijd bespaard? <a href="{support}" rel="noopener">Laat weten wat er ontbreekt of steun het project</a>.',
    valDrop: 'Sleep hier een UBL- of CII-factuur-XML naartoe, of', valChoose: 'Factuur-XML kiezen',
    guides: 'Gidsen', skip: 'Naar de inhoud',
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

export function homeBody(lang, { support }) {
  const t = T[lang];
  const r = lang === 'en' ? '' : '../';
  const href = (u) => r + u;
  const wl = (x) => x.replace('{wl}', WAITLIST);
  const L = (name, label, extra = '') => `<label>${label}<input name="${name}" ${extra}></label>`;
  const party = (p, opt) => `<div class="grid">
${L(`${p}.name`, t.name, 'autocomplete="organization"')}${L(`${p}.street`, t.street)}${L(`${p}.postcode`, t.postcode)}${L(`${p}.city`, t.city)}
${L(`${p}.country`, t.country, 'maxlength="2" list="countries" placeholder="DE" autocapitalize="characters"')}${L(`${p}.vatId`, opt ? t.vatIdOpt : t.vatId, 'placeholder="DE123456789"')}
${p === 'seller' ? L('seller.taxId', t.taxId) + L('seller.contactName', t.contactName) + L('seller.phone', t.phone, 'type="tel"') + L('seller.email', t.email, 'type="email"') : L('buyer.email', t.emailOpt, 'type="email"')}
</div>`;
  return `<main id="main" data-lang="${lang}" data-support="${support}">
<h1>${t.h1}</h1>
<p class="lead">${t.lead}</p>
<p class="banner">${t.banner.replace('{r}', r)}</p>
<div class="tabs" role="tablist">
  <button class="tab" role="tab" id="t-gen" aria-controls="p-gen" data-panel="p-gen" aria-selected="true">${t.tabGen}</button>
  <button class="tab" role="tab" id="t-val" aria-controls="p-val" data-panel="p-val" aria-selected="false" tabindex="-1">${t.tabVal}</button>
</div>
<section id="p-gen" class="panel" role="tabpanel" aria-labelledby="t-gen">
<form id="gen-form" autocomplete="off" novalidate>
<div class="actions"><button type="button" class="ghost" id="example">${t.example}</button></div>
<fieldset><legend>${t.invoice}</legend><div class="grid">
${L('number', t.number)}${L('issueDate', t.issueDate, 'type="date"')}${L('dueDate', t.dueDate, 'type="date"')}${L('deliveryDate', t.deliveryDate, 'type="date"')}
${L('currency', t.currency, 'value="EUR" maxlength="3"')}${L('buyerReference', t.buyerReference)}${L('paymentTerms', t.paymentTerms)}${L('note', t.note)}
</div>
<label class="wide">${t.exemption}<input name="vatExemptionReason"><small>${t.exemptionHint}</small></label></fieldset>
<fieldset><legend>${t.seller}</legend>${party('seller', false)}
<label class="check"><input type="checkbox" id="remember"> ${t.save}</label><small>${t.saveHint}</small> <button type="button" class="link" id="forget">${t.clear}</button></fieldset>
<fieldset><legend>${t.buyer}</legend>${party('buyer', true)}</fieldset>
<fieldset><legend>${t.payment}</legend><div class="grid">${L('iban', t.iban, 'autocomplete="off" placeholder="DE89 3704 0044 0532 0130 00"')}${L('bic', t.bic)}</div></fieldset>
<fieldset><legend>${t.lines}</legend>
<div id="lines" class="lines"></div>
<div class="actions"><button type="button" class="ghost" id="add-line">${t.add}</button><strong id="totals" aria-live="polite"></strong></div>
</fieldset>
<label style="max-width:320px">${t.profile}<select name="profile"><option value="xrechnung">${t.pXr}</option><option value="en16931">${t.pEn}</option></select></label>
<div id="gen-issues" aria-live="polite"></div>
<div class="actions">
<button type="button" id="gen-ubl">${t.dlUbl}</button>
<button type="button" id="gen-cii">${t.dlCii}</button>
</div>
<p class="note">${t.ciiNote} ${wl(t.wait)}</p>
<div id="success" class="success" hidden tabindex="-1"><h2>${t.successH}</h2><p>${t.successBody}</p><p>${t.support.replace('{support}', support)}</p><p>${wl(t.wait)}</p></div>
</form>
<datalist id="countries">${['DE', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'CH', 'GB'].map((c) => `<option value="${c}">`).join('')}</datalist>
</section>
<section id="p-val" class="panel" role="tabpanel" aria-labelledby="t-val" hidden>
<label style="max-width:320px">${t.profile}<select name="valprofile"><option value="xrechnung">${t.pXr}</option><option value="en16931">${t.pEn}</option></select></label>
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
