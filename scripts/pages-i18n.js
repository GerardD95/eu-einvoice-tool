// German and Dutch content pages. Same disclaimer principle: summaries, always link to official sources.
const srcDe = `<p><small>Quellen: <a href="https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html" rel="noopener">BMF-FAQ zur E-Rechnung</a>, <a href="https://xeinkauf.de/xrechnung/" rel="noopener">KoSIT / XStandards Einkauf</a>, <a href="https://www.ferd-net.de/standards/zugferd" rel="noopener">FeRD (ZUGFeRD)</a>. Regeln und Fristen können sich ändern; prüfen Sie im Zweifel bei Ihrem Steuerberater.</small></p>`;
const srcNl = `<p><small>Bronnen: <a href="https://einvoice.fgov.be/" rel="noopener">FOD Financiën (e-facturatie)</a>, <a href="https://peppol.org/" rel="noopener">Peppol</a>, <a href="https://xeinkauf.de/xrechnung/" rel="noopener">KoSIT / XStandards Einkauf</a>. Regels en deadlines kunnen wijzigen; vraag in twijfelgevallen je boekhouder.</small></p>`;

export const pagesI18n = [
  {
    slug: 'de/xrechnung-erstellen', lang: 'de', alt: { en: 'xrechnung', nl: 'nl/peppol' },
    title: 'XRechnung erstellen: Pflichtfelder und typische Fehler',
    description: 'Welche Angaben eine XRechnung braucht (Leitweg-ID, Ansprechpartner, Liefer-/Leistungsdatum) und wie Sie sie kostenlos im Browser erstellen.',
    body: `<h1>XRechnung erstellen: Pflichtfelder und typische Fehler</h1>
<p>Die XRechnung ist das deutsche Austauschformat für E-Rechnungen (eine nationale Ausprägung der europäischen Norm EN&nbsp;16931). Sie ist eine reine XML-Datei in der Syntax UBL oder CII, ohne PDF-Ansicht. Pflicht ist sie bei Rechnungen an Bundesbehörden; zunehmend verlangen sie auch Länder, Kommunen und Unternehmen.</p>
<h2>Diese Angaben fehlen am häufigsten</h2>
<ul>
<li><strong>Leitweg-ID (Käuferreferenz, BT-10):</strong> Pflicht in der XRechnung (BR-DE-15). Die Leitweg-ID teilt Ihnen die Behörde mit.</li>
<li><strong>Ansprechpartner des Verkäufers:</strong> Name, Telefon und E-Mail (BR-DE-5, -6, -7).</li>
<li><strong>Anschriften:</strong> Ort und PLZ von Verkäufer und Käufer.</li>
<li><strong>USt-IdNr. oder Steuernummer</strong> des Verkäufers. Kleinunternehmer geben ihre Steuernummer an und wählen die Steuerkategorie E (steuerbefreit) mit dem Hinweis „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.“ (<a href="e-rechnung-kleinunternehmer.html">mehr für Kleinunternehmer</a>)</li>
<li><strong>Liefer-/Leistungsdatum:</strong> wird vom XRechnung-Regelwerk erwartet.</li>
<li><strong>Summen:</strong> Die Beträge müssen auf den Cent stimmen; die Steuer wird je Steuersatz und Kategorie berechnet.</li>
</ul>
<p><a href="./"><strong>Jetzt XRechnung erstellen</strong></a> oder eine vorhandene Datei prüfen. Die Verarbeitung findet lokal in Ihrem Browser statt, es werden keine Daten hochgeladen.</p>
<h2>Grenzen dieses Tools</h2>
<p>Die eingebauten Prüfungen decken die wichtigsten Regeln der EN&nbsp;16931 und der XRechnung ab. Erzeugte Dateien werden in unserer Testsuite gegen den offiziellen KoSIT-Validator (XRechnung 3.0.2) geprüft, dennoch ersetzt dieses Tool weder den Validator noch Ihre Steuerberatung.</p>
${srcDe}`,
  },
  {
    slug: 'de/zugferd', lang: 'de', alt: { en: 'factur-x' },
    title: 'ZUGFeRD und Factur-X erklärt: Profile und kostenloser XML-Generator',
    description: 'ZUGFeRD und Factur-X sind dasselbe Hybridformat aus PDF und XML. Profile erklärt und die EN-16931-XML kostenlos im Browser erzeugen.',
    body: `<h1>ZUGFeRD und Factur-X erklärt</h1>
<p>ZUGFeRD (Deutschland) und Factur-X (Frankreich) sind technisch dasselbe Format: eine PDF/A-3-Datei zur Ansicht mit eingebettetem, maschinenlesbarem XML (UN/CEFACT CII, meist <code>factur-x.xml</code>). Beide sind an die EN&nbsp;16931 angelehnt.</p>
<table><tr><th>Profil</th><th>Einsatz</th></tr>
<tr><td>MINIMUM / BASIC WL</td><td>Sehr wenige Daten, keine vollständige E-Rechnung im Sinne der EN&nbsp;16931</td></tr>
<tr><td>BASIC</td><td>Mit Positionen, Teilmenge der EN&nbsp;16931</td></tr>
<tr><td><strong>EN 16931 (COMFORT)</strong></td><td>Vollständige Norm, das erzeugt dieses Tool</td></tr>
<tr><td>EXTENDED</td><td>Zusätzliche Geschäftsdaten</td></tr></table>
<p><strong>Wichtig:</strong> Dieses Tool erzeugt nur die CII-XML-Datei, kein ZUGFeRD-PDF. Das Einbetten in ein PDF/A-3 ist noch nicht enthalten. Eine reine XML-Datei können viele Empfänger direkt verarbeiten.</p>
<p>Eine reine PDF-Rechnung ist nach den deutschen Regeln keine E-Rechnung mehr. Benötigt wird ein strukturiertes Format wie XRechnung oder ZUGFeRD (ab Profil EN&nbsp;16931).</p>
<p><a href="./">CII-XML jetzt erzeugen</a></p>
${srcDe}`,
  },
  {
    slug: 'de/e-rechnung-pflicht', lang: 'de', alt: { en: 'e-invoicing-eu' },
    title: 'E-Rechnungspflicht in Deutschland: Fristen und Übergangsregeln',
    description: 'Seit 1. Januar 2025 müssen alle Unternehmen E-Rechnungen empfangen können. Ausstellen: ab 2027 bzw. 2028. Die Fristen im Überblick mit Quellen.',
    body: `<h1>E-Rechnungspflicht in Deutschland: Fristen im Überblick</h1>
<p><strong>Keine Rechts- oder Steuerberatung.</strong> Maßgeblich sind das Umsatzsteuergesetz und die Schreiben des Bundesfinanzministeriums.</p>
<table><tr><th>Zeitpunkt</th><th>Was gilt</th></tr>
<tr><td>seit 1. Januar 2025</td><td>Alle inländischen Unternehmen müssen strukturierte E-Rechnungen (EN&nbsp;16931) <strong>empfangen</strong> können, bei Umsätzen zwischen inländischen Unternehmen (B2B).</td></tr>
<tr><td>bis 31. Dezember 2026</td><td>Übergang: Papierrechnungen sind weiterhin zulässig; Rechnungen in anderen elektronischen Formaten (z.&nbsp;B. PDF) nur mit Zustimmung des Empfängers.</td></tr>
<tr><td>ab 1. Januar 2027</td><td>Ausstellen von E-Rechnungen ist Pflicht, außer bei Unternehmen mit Vorjahresumsatz bis 800.000 €.</td></tr>
<tr><td>ab 1. Januar 2028</td><td>Ausstellen von E-Rechnungen ist für alle Pflicht.</td></tr></table>
<p>Kleinbetragsrechnungen (bis 250 €) und Fahrausweise sind ausgenommen. Auch Kleinunternehmer müssen E-Rechnungen empfangen können; sie sind von der Ausstellungspflicht nach § 34a UStDV ausgenommen (<a href="e-rechnung-kleinunternehmer.html">E-Rechnung für Kleinunternehmer im Detail</a>).</p>
<p><a href="./"><strong>Jetzt kostenlos eine XRechnung erstellen</strong></a></p>
<p>Stand: Dezember 2026. Quelle: <a href="https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html" rel="noopener">BMF, FAQ zur E-Rechnung</a>.</p>
${srcDe}`,
  },
  {
    slug: 'de/e-rechnung-kleinunternehmer', lang: 'de',
    title: 'E-Rechnung für Kleinunternehmer (§ 19 UStG): was 2025, 2027 und 2028 gilt',
    description: 'Kleinunternehmer müssen E-Rechnungen empfangen, aber keine ausstellen. Was gilt beim Überschreiten der Grenzen, was muss auf die Rechnung, und wie Sie freiwillig eine XRechnung erstellen.',
    body: `<h1>E-Rechnung für Kleinunternehmer: empfangen ja, ausstellen nein</h1>
<p><strong>Kurz:</strong> Als Kleinunternehmer nach § 19 UStG müssen Sie seit 1. Januar 2025 E-Rechnungen von anderen Unternehmen <strong>empfangen</strong> können. Selbst <strong>ausstellen</strong> müssen Sie keine E-Rechnung, auch nicht ab 2027 oder 2028. Sie dürfen es aber freiwillig.</p>
<p><small>Keine Rechts- oder Steuerberatung. Stand: Dezember 2026, Quellen unten.</small></p>
<h2>Empfangen: Pflicht seit 1. Januar 2025</h2>
<ul>
<li>Die Empfangspflicht gilt für alle inländischen Unternehmen, auch für Kleinunternehmer. Eine Ausnahme wie beim Ausstellen gibt es hier nicht.</li>
<li>Nach Angaben des Bundesfinanzministeriums genügt es, wenn Sie ein E-Mail-Postfach für den Empfang bereitstellen.</li>
<li>Aufbewahrt wird die <strong>strukturierte Originaldatei</strong> (XML bzw. das ZUGFeRD-PDF mit eingebetteter XML), nicht nur ein Ausdruck.</li>
</ul>
<h2>Ausstellen: ausgenommen, auch ab 2028</h2>
<ul>
<li>Für Umsätze, die nach § 19 Abs. 1 UStG steuerfrei sind, gilt die E-Rechnungspflicht nicht (§ 34a UStDV). Das gilt nicht nur in der Übergangszeit, sondern dauerhaft.</li>
<li>Papierrechnungen bleiben zulässig, eine einfache PDF-Rechnung per E-Mail mit Zustimmung des Empfängers.</li>
<li><strong>Freiwillig</strong> dürfen Sie E-Rechnungen ausstellen. An andere inländische Unternehmen brauchen Sie dafür keine Zustimmung, an Privatkunden schon.</li>
</ul>
<h2>Wann Sie trotzdem eine E-Rechnung brauchen</h2>
<ul>
<li><strong>Behörden als Kunde:</strong> Bundesbehörden und viele Länder und Kommunen nehmen nur E-Rechnungen an, meist als XRechnung mit Leitweg-ID. Das ist eine Vorgabe der Auftraggeber und unabhängig von der Kleinunternehmerregelung.</li>
<li><strong>Größere Firmenkunden</strong> stellen ihre Buchhaltung auf automatische Verarbeitung um und bitten um XRechnung oder ZUGFeRD.</li>
<li><strong>Sie überschreiten die Umsatzgrenze</strong> (siehe unten). Dann gelten die normalen Regeln.</li>
</ul>
<h2>Die Umsatzgrenzen seit 2025</h2>
<table><tr><th>Grenze</th><th>Was gilt</th></tr>
<tr><td><span style="white-space:nowrap">25.000&nbsp;€</span> im Vorjahr</td><td>Gesamtumsatz des vorangegangenen Kalenderjahres darf diesen Betrag nicht überschreiten (im Gründungsjahr gilt diese Grenze für das laufende Jahr).</td></tr>
<tr><td><span style="white-space:nowrap">100.000&nbsp;€</span> im laufenden Jahr</td><td>Wird diese Grenze überschritten, endet die Kleinunternehmerregelung sofort: schon der Umsatz, mit dem Sie die Grenze überschreiten, ist umsatzsteuerpflichtig.</td></tr></table>
<p>Ab dann stellen Sie Rechnungen mit Umsatzsteuer aus und fallen unter die <a href="e-rechnung-pflicht.html">allgemeinen Fristen der E-Rechnungspflicht</a> (bei Vorjahresumsatz bis 800.000 € gilt die Übergangsregel bis Ende 2027).</p>
<h2>Was auf Ihre Rechnung gehört</h2>
<ul>
<li>Name und Anschrift von Ihnen und Ihrem Kunden</li>
<li>Ihre Steuernummer oder USt-IdNr.</li>
<li>Ausstellungsdatum, Art und Umfang der Leistung, Entgelt</li>
<li>ein Hinweis auf die Steuerbefreiung, z.&nbsp;B. „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.“ (ein fester Wortlaut ist nicht vorgeschrieben)</li>
<li><strong>keine</strong> ausgewiesene Umsatzsteuer: wer sie trotzdem ausweist, schuldet sie dem Finanzamt (§ 14c UStG)</li>
</ul>
<h2>Freiwillig eine XRechnung erstellen</h2>
<p>Im <a href="./">kostenlosen Generator</a> wählen Sie bei den Positionen die Steuerkategorie <strong>E (steuerbefreit)</strong> mit 0&nbsp;% und tragen als Befreiungsgrund den § 19-Hinweis ein. Für Behörden geben Sie zusätzlich die Leitweg-ID als Käuferreferenz an. Die Datei entsteht in Ihrem Browser, ohne Anmeldung und ohne Upload. Mehr zu den Pflichtfeldern: <a href="xrechnung-erstellen.html">XRechnung erstellen</a>.</p>
<p><a href="./"><strong>XRechnung als Kleinunternehmer erstellen</strong></a></p>
<p><small>Quellen: <a href="https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html" rel="noopener">BMF, FAQ zur E-Rechnung</a>; § 19 UStG und § 34a UStDV; Zusammenfassung der Regeln für Kleinunternehmer bei <a href="https://www.etl.de/regelungen-kleinunternehmer" rel="noopener">ETL</a> (Stand November 2026). Regeln und Fristen können sich ändern; prüfen Sie im Zweifel bei Ihrem Steuerberater.</small></p>`,
  },
  {
    slug: 'de/datenschutz', lang: 'de', alt: { en: 'privacy', nl: 'nl/privacy' },
    title: 'Datenschutz',
    description: 'Ihre Rechnungsdaten bleiben in Ihrem Browser. So geht dieses Tool mit Daten um.',
    body: `<h1>Datenschutz</h1>
<p>Rechnungsdaten, die Sie eingeben, und Dateien, die Sie auswählen, werden <strong>ausschließlich lokal in Ihrem Browser</strong> verarbeitet. Sie werden nicht an unsere Server übertragen und nicht gespeichert.</p>
<p>Wenn Sie die Option „Meine Absenderdaten merken“ aktivieren, werden diese im localStorage Ihres Browsers gespeichert; Sie können sie jederzeit löschen.</p>
<p>Derzeit setzen wir keine Cookies und keine Werbung ein. Wir nutzen eine cookielose, aggregierte Reichweitenmessung (anonyme Zähler für Seitenaufrufe, Besuche und grobe Herkunft wie „Suchmaschine“; keine IP-Adressen, keine Kennungen, niemals Rechnungsinhalte). Vor jeder Änderung wird diese Seite aktualisiert.</p>
<p>Die Seite wird bei GitHub Pages gehostet; der Hoster kann technische Zugriffsdaten (z.&nbsp;B. IP-Adressen) in Server-Logs verarbeiten.</p>`,
  },
  {
    slug: 'de/haftungsausschluss', lang: 'de', alt: { en: 'disclaimer', nl: 'nl/disclaimer' },
    title: 'Haftungsausschluss',
    description: 'Dieses Tool ist eine Formatierungshilfe und bietet keine Rechts- oder Steuerberatung.',
    body: `<h1>Haftungsausschluss</h1>
<p>Der EU E-Invoice Tool ist eine kostenlose Formatierungs- und Prüfhilfe. Er wird <strong>„wie besehen“ ohne Gewähr</strong> bereitgestellt und ersetzt keine Rechts-, Steuer- oder Buchhaltungsberatung.</p>
<ul>
<li>Erzeugte Dateien und Prüfergebnisse können unvollständig oder fehlerhaft sein. Die eingebauten Prüfungen decken nur einen Teil der Regeln von EN&nbsp;16931 und XRechnung ab, nicht den vollständigen Schematron-Regelsatz.</li>
<li>Sie sind für den Inhalt Ihrer Rechnungen und die Einhaltung der für Sie geltenden Vorschriften selbst verantwortlich.</li>
<li>Prüfen Sie wichtige Rechnungen mit dem offiziellen Validator und bei Bedarf mit einer fachkundigen Beratung.</li>
</ul>`,
  },
  {
    slug: 'de/impressum', lang: 'de', alt: { en: 'impressum' },
    title: 'Impressum',
    description: 'Angaben zum Betreiber dieses nicht kommerziellen Open-Source-Projekts.',
    body: `<h1>Impressum</h1>
<p>Dies ist ein privates, derzeit nicht kommerzielles Open-Source-Projekt (MIT-Lizenz).</p>
<p>Betreiber: GitHub-Konto <a href="https://github.com/GerardD95" rel="noopener">GerardD95</a><br>
Quellcode, Fehlermeldungen und Kontakt: <a href="https://github.com/GerardD95/eu-einvoice-tool/issues" rel="noopener">GitHub Issues</a></p>
<p>Vor einer kommerziellen Nutzung (Werbung, Affiliate-Links, kostenpflichtige Angebote) wird dieses Impressum um vollständige Anbieterangaben ergänzt.</p>`,
  },
  {
    slug: 'impressum', lang: 'en', alt: { de: 'de/impressum' },
    title: 'Legal notice',
    description: 'Operator details of this non-commercial open-source project.',
    body: `<h1>Legal notice</h1>
<p>This is a private, currently non-commercial open-source project (MIT licence).</p>
<p>Operator: GitHub account <a href="https://github.com/GerardD95" rel="noopener">GerardD95</a><br>
Source code, bug reports and contact: <a href="https://github.com/GerardD95/eu-einvoice-tool/issues" rel="noopener">GitHub Issues</a></p>
<p>Before any commercial use (ads, affiliate links, paid offers), full operator details will be added here.</p>`,
  },
  {
    slug: 'nl/colofon', lang: 'nl', alt: { en: 'impressum', de: 'de/impressum' },
    title: 'Colofon',
    description: 'Gegevens over de beheerder van dit niet-commerciële open-sourceproject.',
    body: `<h1>Colofon</h1>
<p>Dit is een privé-, momenteel niet-commercieel open-sourceproject (MIT-licentie).</p>
<p>Beheerder: GitHub-account <a href="https://github.com/GerardD95" rel="noopener">GerardD95</a><br>
Broncode, foutmeldingen en contact: <a href="https://github.com/GerardD95/eu-einvoice-tool/issues" rel="noopener">GitHub Issues</a></p>
<p>Voor commercieel gebruik (advertenties, affiliate-links, betaalde opties) worden hier eerst volledige beheerdersgegevens toegevoegd.</p>`,
  },
  {
    slug: 'nl/e-factureren-verplicht', lang: 'nl', alt: { en: 'e-invoicing-eu', de: 'de/e-rechnung-pflicht' },
    title: 'E-factureren: wat verandert er voor ZZP\'ers en mkb?',
    description: 'In België is B2B e-facturatie verplicht sinds 1 januari 2026, in Duitsland volgt de verplichting in 2027/2028. Wat betekent dat voor jou, en hoe maak je gratis een e-factuur?',
    body: `<h1>E-factureren: wat verandert er voor ZZP'ers en mkb?</h1>
<p>Een e-factuur is een gestructureerd XML-bestand (norm EN&nbsp;16931, syntaxen UBL en CII) dat de software van je klant direct kan inlezen. Een pdf is dat niet. <strong>Dit is geen juridisch of fiscaal advies;</strong> controleer de regels altijd bij de bron.</p>
<ul>
<li><strong>België:</strong> B2B e-facturatie tussen btw-plichtige bedrijven is verplicht sinds <strong>1 januari 2026</strong>, meestal via Peppol. Heb je Belgische klanten? Dan krijg je hier vaak om gevraagd.</li>
<li><strong>Duitsland:</strong> ontvangen kan verplicht sinds 1 januari 2025. Uitgeven wordt verplicht vanaf <strong>1 januari 2027</strong> (omzet boven € 800.000) en <strong>1 januari 2028</strong> (alle anderen). Duitse klanten vragen om een XRechnung of ZUGFeRD.</li>
<li><strong>Nederland:</strong> geen algemene B2B-verplichting; naar de overheid factureer je via Peppol.</li>
</ul>
<p><a href="./"><strong>Maak gratis een XRechnung of e-factuur</strong></a>. Je gegevens verlaten je browser niet.</p>
${srcNl}`,
  },
  {
    slug: 'nl/peppol', lang: 'nl', alt: { en: 'xrechnung', de: 'de/xrechnung-erstellen' },
    title: 'Peppol en XRechnung: Duitse klanten factureren',
    description: 'Wat je nodig hebt om een Duitse klant een XRechnung te sturen: Leitweg-ID, contactpersoon, btw-nummer en een correct UBL-bestand.',
    body: `<h1>Peppol en XRechnung: Duitse klanten factureren</h1>
<p>Een XRechnung is de Duitse variant van de Europese e-factuurnorm. Verplicht voor Duitse overheden, steeds vaker gevraagd door bedrijven. Het bestand is UBL- of CII-XML.</p>
<h2>Dit heb je nodig</h2>
<ul>
<li><strong>Leitweg-ID</strong> van de klant (klantreferentie), verplicht bij Duitse overheden.</li>
<li><strong>Contactpersoon</strong> met naam, telefoon en e-mail.</li>
<li>Je <strong>btw-nummer</strong>; adres met postcode en plaats van beide partijen.</li>
<li>Bij verlegde btw of vrijstelling: categorie en <strong>reden</strong>.</li>
</ul>
<p>Versturen kan via Peppol (via je boekhoudsoftware of een Peppol-toegangspunt) of, als de klant dat accepteert, per e-mail.</p>
<p><a href="./">Maak de XRechnung</a></p>
${srcNl}`,
  },
  {
    slug: 'nl/privacy', lang: 'nl', alt: { en: 'privacy', de: 'de/datenschutz' },
    title: 'Privacy',
    description: 'Je factuurgegevens blijven in je browser. Zo gaat deze tool met gegevens om.',
    body: `<h1>Privacy</h1>
<p>Factuurgegevens die je invult en bestanden die je kiest worden <strong>alleen lokaal in je browser</strong> verwerkt. Ze worden niet naar onze servers gestuurd en niet bewaard.</p>
<p>Zet je "Mijn gegevens als verkoper onthouden" aan, dan staan die in de localStorage van je browser. Je kunt ze altijd wissen.</p>
<p>We gebruiken nu geen cookies en geen advertenties. We gebruiken cookieloze, geaggregeerde statistiek (anonieme tellers voor paginaweergaven, bezoeken en grove herkomst zoals 'zoekmachine'; geen IP-adressen, geen identificatie, nooit factuurinhoud). Deze pagina wordt eerst bijgewerkt bij wijzigingen.</p>
<p>De site draait op GitHub Pages; de host kan technische gegevens (zoals IP-adressen) in serverlogs verwerken.</p>`,
  },
  {
    slug: 'nl/disclaimer', lang: 'nl', alt: { en: 'disclaimer', de: 'de/haftungsausschluss' },
    title: 'Disclaimer',
    description: 'Deze tool is een opmaakhulpmiddel en geeft geen juridisch of fiscaal advies.',
    body: `<h1>Disclaimer</h1>
<p>EU E-Invoice Tool is een gratis hulpmiddel voor het opmaken en controleren van e-facturen. Het wordt <strong>"as is" zonder garantie</strong> aangeboden en vervangt geen juridisch, fiscaal of boekhoudkundig advies.</p>
<ul>
<li>Gegenereerde bestanden en controleresultaten kunnen onvolledig of onjuist zijn. De ingebouwde controles dekken een deel van de EN&nbsp;16931- en XRechnung-regels, niet de volledige Schematron-regels.</li>
<li>Jij blijft verantwoordelijk voor de inhoud van je facturen en voor naleving van de regels die voor jou gelden.</li>
<li>Controleer belangrijke facturen met de officiële validator en, indien nodig, met een deskundige adviseur.</li>
</ul>`,
  },
];
