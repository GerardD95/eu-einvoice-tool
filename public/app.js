import { toUBL, toCII } from './src/generate.js';
import { parseInvoiceXml } from './src/parse.js';
import { validateInvoice, computeTotals } from './src/invoice.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const val = (name) => ($(`[name="${name}"]`)?.value ?? '').trim();

function partyFrom(prefix) {
  const o = {};
  for (const k of ['name', 'street', 'postcode', 'city', 'country', 'vatId', 'contactName', 'phone', 'email']) o[k] = val(`${prefix}.${k}`);
  o.country = o.country.toUpperCase();
  return o;
}

function readInvoice() {
  return {
    number: val('number'),
    issueDate: val('issueDate'),
    dueDate: val('dueDate'),
    deliveryDate: val('deliveryDate'),
    currency: val('currency').toUpperCase(),
    buyerReference: val('buyerReference'),
    paymentTerms: val('paymentTerms'),
    note: val('note'),
    vatExemptionReason: val('vatExemptionReason'),
    seller: partyFrom('seller'),
    buyer: partyFrom('buyer'),
    payment: { iban: val('iban'), bic: val('bic') },
    lines: $$('#lines tr').map((tr) => ({
      description: $('[data-f=description]', tr).value.trim(),
      quantity: $('[data-f=quantity]', tr).value,
      unit: $('[data-f=unit]', tr).value,
      unitPrice: $('[data-f=unitPrice]', tr).value,
      vatCategory: $('[data-f=vatCategory]', tr).value,
      vatRate: $('[data-f=vatRate]', tr).value,
    })),
  };
}

function addLine(d = {}) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><input data-f="description" aria-label="Description" value=""></td>
    <td><input data-f="quantity" type="number" step="any" aria-label="Quantity" value="1"></td>
    <td><select data-f="unit" aria-label="Unit"><option value="C62">piece</option><option value="HUR">hour</option><option value="DAY">day</option><option value="MON">month</option><option value="KGM">kg</option></select></td>
    <td><input data-f="unitPrice" type="number" step="any" aria-label="Unit price (net)"></td>
    <td><select data-f="vatCategory" aria-label="VAT category"><option value="S">S standard</option><option value="Z">Z zero</option><option value="E">E exempt</option><option value="AE">AE reverse charge</option><option value="K">K intra-EU</option><option value="G">G export</option><option value="O">O outside scope</option></select></td>
    <td><input data-f="vatRate" type="number" step="any" aria-label="VAT %" value="19"></td>
    <td><button type="button" class="ghost" aria-label="Remove line">✕</button></td>`;
  for (const [k, v] of Object.entries(d)) $(`[data-f=${k}]`, tr).value = v;
  $('button', tr).onclick = () => { tr.remove(); refresh(); };
  $('#lines').append(tr);
}

function renderIssues(el, { errors, warnings }) {
  const li = (arr, cls) => arr.map((i) => `<li class="${cls}"><code>${i.rule}</code> ${escapeHtml(i.message)}</li>`).join('');
  el.innerHTML = (errors.length || warnings.length)
    ? `<ul class="issues">${li(errors, 'err')}${li(warnings, 'warn')}</ul>`
    : '<p class="ok">No problems found by the built-in checks.</p>';
  if (!errors.length && warnings.length) el.insertAdjacentHTML('afterbegin', '<p class="ok">No errors, but check the warnings:</p>');
  if (errors.length) el.insertAdjacentHTML('afterbegin', `<p class="bad">${errors.length} error(s):</p>`);
}
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function download(name, content, type = 'application/xml') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function profile() { return $('[name=profile]').value; }

function refresh() {
  const inv = readInvoice();
  const t = computeTotals(inv);
  $('#totals').textContent = `Net ${t.lineTotal.toFixed(2)} + VAT ${t.taxTotal.toFixed(2)} = ${t.grandTotal.toFixed(2)} ${inv.currency || ''}`;
  renderIssues($('#gen-issues'), validateInvoice(inv, profile()));
}

function generate(kind) {
  const inv = readInvoice();
  const res = validateInvoice(inv, kind === 'ubl' ? 'xrechnung' : profile());
  renderIssues($('#gen-issues'), res);
  if (res.errors.length) { $('#gen-issues').scrollIntoView({ block: 'nearest' }); return; }
  const safe = (inv.number || 'invoice').replace(/[^\w.-]+/g, '_');
  if (kind === 'ubl') download(`${safe}_xrechnung_ubl.xml`, toUBL(inv));
  else download(`${safe}_facturx.xml`, toCII(inv));
  track(`generate_${kind}`);
}

function track(name) {
  // Optional, cookieless, no personal data: only fires if Plausible/Umami-style script is present.
  try { window.plausible?.(name); } catch {}
}

async function validateFile(file) {
  const out = $('#val-issues');
  try {
    const src = await file.text();
    const { syntax, invoice } = parseInvoiceXml(src);
    const prof = $('[name=valprofile]').value;
    $('#val-summary').textContent = `${file.name}: ${syntax} invoice ${invoice.number || '(no number)'}, ${invoice.lines.length} line(s)${invoice.customization ? ', profile ' + invoice.customization : ''}`;
    renderIssues(out, validateInvoice(invoice, prof));
    track('validate');
  } catch (e) {
    $('#val-summary').textContent = file.name;
    out.innerHTML = `<p class="bad">Could not read this file: ${escapeHtml(e.message)}</p>`;
  }
}

function loadExample() {
  const set = (n, v) => { $(`[name="${n}"]`).value = v; };
  Object.entries({
    number: 'RE-2026-001', issueDate: '2026-03-01', dueDate: '2026-03-31', deliveryDate: '2026-02-28', currency: 'EUR', buyerReference: '04011000-12345-34',
    'seller.name': 'Muster Consulting GmbH', 'seller.street': 'Hauptstr. 1', 'seller.postcode': '10115', 'seller.city': 'Berlin', 'seller.country': 'DE', 'seller.vatId': 'DE123456789', 'seller.contactName': 'Erika Muster', 'seller.phone': '+49 30 1234567', 'seller.email': 'rechnung@example.de',
    'buyer.name': 'Beispiel AG', 'buyer.street': 'Marktplatz 2', 'buyer.postcode': '80331', 'buyer.city': 'München', 'buyer.country': 'DE', 'buyer.email': 'ap@example.com',
    iban: 'DE89 3704 0044 0532 0130 00', bic: 'COBADEFFXXX',
  }).forEach(([k, v]) => set(k, v));
  $('#lines').innerHTML = '';
  addLine({ description: 'Consulting', quantity: 10, unit: 'HUR', unitPrice: 95 });
  refresh();
}

$('#add-line').onclick = () => { addLine(); refresh(); };
$('#example').onclick = loadExample;
$('#gen-ubl').onclick = () => generate('ubl');
$('#gen-cii').onclick = () => generate('cii');
$('#gen-form').addEventListener('submit', (e) => e.preventDefault());
$('#gen-form').addEventListener('input', refresh);
$$('.tab').forEach((b) => (b.onclick = () => {
  $$('.tab').forEach((x) => x.setAttribute('aria-selected', x === b));
  $$('.panel').forEach((p) => (p.hidden = p.id !== b.dataset.panel));
}));
const drop = $('#drop');
drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('over'); };
drop.ondragleave = () => drop.classList.remove('over');
drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer.files[0]) validateFile(e.dataTransfer.files[0]); };
$('#file').onchange = (e) => e.target.files[0] && validateFile(e.target.files[0]);

addLine({ vatRate: 19 });
refresh();
