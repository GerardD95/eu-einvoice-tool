import { toUBL, toCII } from './src/generate.js';
import { parseInvoiceXml } from './src/parse.js';
import { validateInvoice, computeTotals } from './src/invoice.js';
import { ui } from './src/i18n.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lang = $('main')?.dataset.lang || 'en';
const T = (k, p) => ui(lang, k, p);
const val = (name) => ($(`[name="${name}"]`)?.value ?? '').trim();
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SELLER_KEYS = ['name', 'street', 'postcode', 'city', 'country', 'vatId', 'taxId', 'contactName', 'phone', 'email'];
const STORE = 'einvoice.seller.v1';
const touched = new Set();
let showAll = false;
let dirty = false;
const edited = new WeakSet();
const markEdited = () => $$('#gen-form input,#gen-form select').forEach((el) => { if (el.value && el.type !== 'checkbox') edited.add(el); });

function partyFrom(prefix) {
  const o = {};
  for (const k of ['name', 'street', 'postcode', 'city', 'country', 'vatId', 'taxId', 'contactName', 'phone', 'email']) o[k] = val(`${prefix}.${k}`);
  o.country = o.country.toUpperCase();
  return o;
}

function readInvoice() {
  return {
    number: val('number'), issueDate: val('issueDate'), dueDate: val('dueDate'), deliveryDate: val('deliveryDate'),
    currency: val('currency').toUpperCase(), buyerReference: val('buyerReference'), paymentTerms: val('paymentTerms'), note: val('note'),
    vatExemptionReason: val('vatExemptionReason'),
    seller: partyFrom('seller'), buyer: partyFrom('buyer'),
    payment: { iban: val('iban'), bic: val('bic') },
    lines: $$('#lines .line').map((tr) => ({
      description: $('[data-f=description]', tr).value.trim(),
      quantity: $('[data-f=quantity]', tr).value,
      unit: $('[data-f=unit]', tr).value,
      unitPrice: $('[data-f=unitPrice]', tr).value,
      vatCategory: $('[data-f=vatCategory]', tr).value,
      vatRate: $('[data-f=vatRate]', tr).value,
    })),
  };
}

const opts = (m, cur) => Object.entries(m).map(([k, v]) => `<option value="${k}"${k === cur ? ' selected' : ''}>${v}</option>`).join('');

function addLine(d = {}) {
  const n = $$('#lines .line').length + 1;
  const row = document.createElement('div');
  row.className = 'line';
  row.innerHTML = `
    <label class="l-desc">${T('desc')}<input data-f="description" autocomplete="off"></label>
    <label>${T('qty')}<input data-f="quantity" type="number" inputmode="decimal" step="any" value="1"></label>
    <label>${T('unit')}<select data-f="unit">${opts(T('units'), 'C62')}</select></label>
    <label>${T('price')}<input data-f="unitPrice" type="number" inputmode="decimal" step="any"></label>
    <label>${T('cat')}<select data-f="vatCategory">${opts(T('cats'), 'S')}</select></label>
    <label>${T('rate')}<input data-f="vatRate" type="number" inputmode="decimal" step="any" value="19"></label>
    <button type="button" class="ghost rm" aria-label="${T('remove')}">✕ <span>${T('remove')}</span></button>`;
  for (const [k, v] of Object.entries(d)) $(`[data-f=${k}]`, row).value = v;
  $('.rm', row).onclick = () => { row.remove(); renumber(); refresh(); };
  $('[data-f=vatCategory]', row).addEventListener('change', (e) => {
    $('[data-f=vatRate]', row).value = e.target.value === 'S' ? 19 : 0;
  });
  $('#lines').append(row);
  renumber();
}
function renumber() {
  $$('#lines .line').forEach((row, i) => {
    row.dataset.n = i + 1;
    $$('[data-f]', row).forEach((el) => el.setAttribute('aria-label', `${T('line', { n: i + 1 })}: ${el.closest('label').firstChild.textContent}`));
  });
}

function fieldEl(field) {
  const m = /^line\.(\d+)\.(\w+)$/.exec(field || '');
  if (m) return $(`#lines .line[data-n="${m[1]}"] [data-f=${m[2]}]`);
  return $(`#gen-form [name="${field}"]`);
}

function markFields(res) {
  $$('#gen-form [aria-invalid]').forEach((el) => {
    el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby');
    el.closest('label')?.querySelector('.fe')?.remove();
  });
  let first = null;
  for (const i of [...res.errors, ...res.warnings]) {
    const el = fieldEl(i.field);
    if (!el || !(showAll || touched.has(i.field))) continue;
    const isErr = res.errors.includes(i);
    const label = el.closest('label');
    if (label.querySelector('.fe')) continue;
    const id = `fe-${Math.random().toString(36).slice(2, 8)}`;
    label.insertAdjacentHTML('beforeend', `<small class="fe ${isErr ? 'err' : 'warn'}" id="${id}">${escapeHtml(i.message)}</small>`);
    if (isErr) { el.setAttribute('aria-invalid', 'true'); first ??= el; }
    el.setAttribute('aria-describedby', id);
  }
  return first;
}

function renderIssues(el, { errors, warnings }, summaryOnly = false) {
  const li = (arr, cls) => arr.map((i) => `<li class="${cls}">${escapeHtml(i.message)} <code>${i.rule}</code></li>`).join('');
  if (!errors.length && !warnings.length) { el.innerHTML = `<p class="ok">${T('none')}</p>`; return; }
  el.innerHTML = `${errors.length ? `<p class="bad">${T('errs', { n: errors.length })}</p>` : `<p class="ok">${T('noneWarn')}</p>`}<ul class="issues">${li(errors, 'err')}${li(warnings, 'warn')}</ul>`;
}

function download(name, content, type = 'application/xml') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const profile = () => $('[name=profile]').value;

const shown = {};
function countUp(f) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('#totals [data-v]').forEach((el, i) => {
    const to = +el.dataset.v, from = shown[i] ?? to;
    shown[i] = to;
    if (reduce || from === to) return;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 350);
      el.textContent = f(from + (to - from) * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function refresh() {
  const inv = readInvoice();
  const t = computeTotals(inv);
  const f = (n) => n.toFixed(2).replace('.', lang === 'en' ? '.' : ',');
  $('#totals').innerHTML = `<div><dt>${T('net')}</dt><dd data-v="${t.lineTotal}">${f(t.lineTotal)}</dd></div><div><dt>${T('vatL')}</dt><dd data-v="${t.taxTotal}">${f(t.taxTotal)}</dd></div><div class="gross"><dt>${T('gross')}</dt><dd><b data-v="${t.grandTotal}">${f(t.grandTotal)}</b> <span>${escapeHtml(inv.currency)}</span></dd></div>`;
  countUp(f);
  const res = validateInvoice(inv, profile(), lang);
  const st = $('#status');
  st.className = `status ${res.errors.length ? (showAll ? 'bad' : 'idle') : 'good'}`;
  const nE = res.errors.length;
  st.textContent = !nE ? T('statusOk') : !(dirty || showAll) ? (nE === 1 && ui(lang, 'statusMissing1') ? T('statusMissing1') : T('statusMissing', { n: nE })) : T('statusBad', { n: nE });
  markFields(res);
  const bad = new Set([...res.errors, ...res.warnings].map((i) => i.field));
  $$('#gen-form label').forEach((l) => {
    const el = l.querySelector('input,select,textarea');
    l.classList.toggle('valid', !!el && edited.has(el) && el.type !== 'checkbox' && !!el.value.trim() && !bad.has(el.name || (el.dataset.f && `line.${el.closest('.line')?.dataset.n}.${el.dataset.f}`)));
  });
  $$('#steps li').forEach((li) => {
    const fs = $(`#s${li.dataset.step}`);
    const e = res.errors.some((i) => { const el = fieldEl(i.field); return el && fs.contains(el); });
    li.className = e ? (showAll ? 'todo' : '') : dirty && fs.querySelector('label.valid') ? 'done' : '';
  });
  const pill = $('#pill'), n = res.total, okN = Math.max(0, n - res.errors.length);
  const live = dirty || showAll;
  pill.className = `pill ${res.errors.length ? (showAll ? 'bad' : 'idle') : live ? 'good' : 'idle'}`;
  pill.textContent = !live ? T('pillIdle', { n }) : T(res.errors.length ? 'pillBad' : 'pillOk', { n, ok: okN });
  const miss = $('#missing');
  miss.innerHTML = '';
  for (const i of res.errors) {
    const el = fieldEl(i.field); if (!el) continue;
    if (miss.children.length >= 3) break;
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'link'; b.textContent = (el.closest('label')?.firstChild?.textContent || i.field).trim();
    b.onclick = () => { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.focus({ preventScroll: true }); };
    li.append(b); miss.append(li);
  }
  $('#sbar-pill').textContent = !live ? `0/${n}` : `${okN}/${n}${res.errors.length ? '' : ' ✓'}`; $('#sbar-pill').className = pill.className;
  if (showAll && res.errors.some((i) => /^seller\.(contactName|phone|email)$/.test(i.field))) $('details.contact').open = true;
  for (const id of ['#gen-ubl', '#gen-cii']) { const b = $(id); b.classList.toggle('blocked', !!res.errors.length); b.setAttribute('aria-disabled', !!res.errors.length); }
  const xml = $('#xml');
  try { xml.textContent = res.errors.length ? '' : toUBL(inv); } catch { xml.textContent = ''; }
  if (showAll) renderIssues($('#gen-issues'), res); else $('#gen-issues').innerHTML = '';
  return res;
}

function generate(kind) {
  showAll = true;
  $('#success').hidden = true;
  const inv = readInvoice();
  const res = validateInvoice(inv, kind === 'ubl' ? 'xrechnung' : profile(), lang);
  renderIssues($('#gen-issues'), res);
  const first = markFields(res);
  if (res.errors.length) { (first || $('#gen-issues')).focus?.(); $('#gen-issues').scrollIntoView({ block: 'nearest' }); return; }
  const safe = (inv.number || 'invoice').replace(/[^\w.-]+/g, '_');
  if (kind === 'ubl') download(`${safe}_xrechnung_ubl.xml`, toUBL(inv));
  else download(`${safe}_cii.xml`, toCII(inv));
  const s = $('#success'); s.hidden = false; s.focus();
  track(`generate_${kind}`);
}

function track(name) {
  try { window.plausible?.(name, { props: { lang } }); } catch {}
}

async function validateFile(file) {
  const out = $('#val-issues');
  try {
    const src = await file.text();
    const { syntax, invoice } = parseInvoiceXml(src);
    $('#val-summary').textContent = T('summary', { file: file.name, syntax, num: invoice.number || T('noNumber'), lines: invoice.lines.length });
    renderIssues(out, validateInvoice(invoice, $('[name=valprofile]').value, lang));
    track('validate');
  } catch (e) {
    $('#val-summary').textContent = file.name;
    out.innerHTML = `<p class="bad">${escapeHtml(T('cantRead', { e: e.message }))}</p>`;
  }
}

const iso = (d) => d.toISOString().slice(0, 10);
function defaults() {
  const today = new Date(), due = new Date(Date.now() + 14 * 864e5);
  for (const [n, v] of [['issueDate', iso(today)], ['dueDate', iso(due)], ['deliveryDate', iso(today)]]) if (!val(n)) $(`[name=${n}]`).value = v;
}

function loadExample() {
  dirty = true; setTimeout(() => { markEdited(); refresh(); });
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

function saveSeller() {
  try {
    if (!$('#remember').checked) return;
    const o = {};
    for (const k of SELLER_KEYS) o[k] = val(`seller.${k}`);
    o.iban = val('iban'); o.bic = val('bic');
    localStorage.setItem(STORE, JSON.stringify(o));
  } catch {}
}
function loadSeller() {
  try {
    const o = JSON.parse(localStorage.getItem(STORE) || 'null');
    if (!o) return;
    for (const k of SELLER_KEYS) if (o[k]) $(`[name="seller.${k}"]`).value = o[k];
    if (o.iban) $('[name=iban]').value = o.iban;
    if (o.bic) $('[name=bic]').value = o.bic;
    $('#remember').checked = true;
    markEdited();
  } catch {}
}

$('#add-line').onclick = () => { addLine(); refresh(); $$('#lines .line').at(-1).querySelector('input').focus(); };
$('#example').onclick = loadExample;
$('#gen-ubl').onclick = () => generate('ubl');
$('#gen-cii').onclick = () => generate('cii');
$('#forget').onclick = () => { try { localStorage.removeItem(STORE); } catch {} $('#remember').checked = false; };
$('#gen-form').addEventListener('submit', (e) => e.preventDefault());
$('#gen-form').addEventListener('input', (e) => { dirty = true; edited.add(e.target); saveSeller(); refresh(); });
$('#gen-form').addEventListener('change', () => { saveSeller(); refresh(); });
$('#gen-form').addEventListener('focusout', (e) => {
  const n = e.target.name || (e.target.dataset.f && `line.${e.target.closest('.line')?.dataset.n}.${e.target.dataset.f}`);
  if (n) { touched.add(n); refresh(); }
});
const tabs = $$('.tab');
function selectTab(b) {
  tabs.forEach((x) => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
  $$('.panel').forEach((p) => (p.hidden = p.id !== b.dataset.panel));
  b.focus();
}
tabs.forEach((b, i) => {
  b.onclick = () => selectTab(b);
  b.onkeydown = (e) => {
    if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length]);
  };
});
const drop = $('#drop');
drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('over'); };
drop.ondragleave = () => drop.classList.remove('over');
drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer.files[0]) validateFile(e.dataTransfer.files[0]); };
$('#file').onchange = (e) => e.target.files[0] && validateFile(e.target.files[0]);

$('#sbar-go').onclick = () => $('#live').scrollIntoView({ behavior: 'smooth', block: 'start' });
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => $('#sbar').classList.toggle('gone', e.isIntersecting), { threshold: 0.15 }).observe($('#live'));
  const spy = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) $$('#steps li').forEach((li) => (li.dataset.step === e.target.id.slice(1) ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current')));
  }, { rootMargin: '-20% 0px -60% 0px' });
  $$('#gen-form fieldset').forEach((f) => spy.observe(f));
}
addLine();
loadSeller();
defaults();
refresh();
