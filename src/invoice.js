import { msg } from './i18n.js';

// Invoice model helpers: totals computation (cent-accurate) and validation against core EN 16931 / XRechnung rules.

export const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export function computeTotals(inv) {
  const groups = new Map();
  let lineTotal = 0;
  for (const l of inv.lines || []) {
    const net = round2((+l.quantity || 0) * (+l.unitPrice || 0));
    l.lineNet = net;
    lineTotal = round2(lineTotal + net);
    const cat = l.vatCategory || 'S';
    const rate = cat === 'S' ? +l.vatRate || 0 : 0;
    const key = `${cat}|${rate}`;
    const g = groups.get(key) || { category: cat, rate, basis: 0, tax: 0 };
    g.basis = round2(g.basis + net);
    groups.set(key, g);
  }
  let taxTotal = 0;
  for (const g of groups.values()) {
    g.tax = round2((g.basis * g.rate) / 100);
    taxTotal = round2(taxTotal + g.tax);
  }
  return {
    lineTotal,
    taxTotal,
    grandTotal: round2(lineTotal + taxTotal),
    vatBreakdown: [...groups.values()],
  };
}

const VAT_PATTERNS = {
  DE: /^DE\d{9}$/, NL: /^NL\d{9}B\d{2}$/, BE: /^BE[01]\d{9}$/, FR: /^FR[A-Z0-9]{2}\d{9}$/, AT: /^ATU\d{8}$/,
  PL: /^PL\d{10}$/, IT: /^IT\d{11}$/, ES: /^ES[A-Z0-9]\d{7}[A-Z0-9]$/, LU: /^LU\d{8}$/,
};
export function vatIdPlausible(v) {
  const s = String(v || '').replace(/[\s.-]/g, '').toUpperCase();
  return VAT_PATTERNS[s.slice(0, 2)] ? VAT_PATTERNS[s.slice(0, 2)].test(s) : /^[A-Z]{2}[A-Z0-9]{2,12}$/.test(s);
}

export function ibanValid(iban) {
  const s = String(iban || '').replace(/\s+/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s)) return false;
  const r = s.slice(4) + s.slice(0, 4);
  let rem = 0;
  for (const ch of r) {
    const v = /\d/.test(ch) ? ch : String(ch.charCodeAt(0) - 55);
    for (const d of v) rem = (rem * 10 + +d) % 97;
  }
  return rem === 1;
}

const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s));
const CURRENCY = /^[A-Z]{3}$/;
const COUNTRY = /^[A-Z]{2}$/;
const FIELDS = {
  number: 'number', issueDate: 'issueDate', dueDate: 'dueDate', dueBefore: 'dueDate', currency: 'currency',
  sellerTax: 'seller.vatId', vatFmt: 'seller.vatId', delivery: 'deliveryDate', buyerRef: 'buyerReference',
  contactName: 'seller.contactName', contactPhone: 'seller.phone', contactEmail: 'seller.email',
  noLines: 'lines', iban: 'iban', payHint: 'iban', sumLines: 'lines', sumTax: 'lines', sumGross: 'lines',
  vatId: 'seller.vatId',
};
const LINE_FIELDS = { lineDesc: 'description', lineQty: 'quantity', linePrice: 'unitPrice', lineCat: 'vatCategory', lineRate: 'vatRate', lineRateZero: 'vatRate', lineReason: 'vatCategory' };
const PARTY_FIELDS = { partyName: 'name', partyCountry: 'country', partyCity: 'city', partyPostcode: 'postcode' };
function fieldFor(key, p = {}) {
  if (LINE_FIELDS[key]) return `line.${p.n}.${LINE_FIELDS[key]}`;
  if (PARTY_FIELDS[key]) return `${p.side}.${PARTY_FIELDS[key]}`;
  return FIELDS[key];
}
const fmt = (n) => Number(n).toFixed(2);

/**
 * Returns { errors: [{rule, message}], warnings: [...] } with messages in `lang` (en/de/nl).
 * profile: 'en16931' | 'xrechnung' (adds German CIUS rules).
 */
export function validateInvoice(inv, profile = 'en16931', lang = 'en') {
  const errors = [];
  const warnings = [];
  let total = 0;
  const err = (rule, key, p) => errors.push({ rule, message: msg(lang, key, p), field: fieldFor(key, p) });
  const warn = (rule, key, p) => warnings.push({ rule, message: msg(lang, key, p), field: fieldFor(key, p) });
  const blank = (v) => v === undefined || v === null || String(v).trim() === '';

  total++; if (blank(inv.number)) err('BR-02', 'number');
  total++; if (!isDate(inv.issueDate)) err('BR-03', 'issueDate');
  total++; if (inv.dueDate && !isDate(inv.dueDate)) err('BR-CO-25', 'dueDate');
  total++; if (inv.dueDate && isDate(inv.issueDate) && isDate(inv.dueDate) && inv.dueDate < inv.issueDate) warn('BR-CO-25', 'dueBefore');
  total++; if (!CURRENCY.test(inv.currency || '')) err('BR-05', 'currency');

  for (const [key, n] of [['seller', '06'], ['buyer', '07']]) {
    const p = inv[key] || {};
    const who = msg(lang, key);
    total++; if (blank(p.name)) err(`BR-${n}`, 'partyName', { who, side: key });
    total++; if (!COUNTRY.test(p.country || '')) err(key === 'seller' ? 'BR-09' : 'BR-11', 'partyCountry', { who, side: key });
    if (profile === 'xrechnung') {
      total++; if (blank(p.city)) err(key === 'seller' ? 'BR-DE-3' : 'BR-DE-8', 'partyCity', { who, side: key });
      total++; if (blank(p.postcode)) err(key === 'seller' ? 'BR-DE-4' : 'BR-DE-9', 'partyPostcode', { who, side: key });
    }
  }
  const s = inv.seller || {};
  total++; if (blank(s.vatId) && blank(s.taxId)) err('BR-CO-26', 'sellerTax');
  total++; if (s.vatId && !vatIdPlausible(s.vatId)) warn('VAT-FMT', 'vatFmt');

  if (profile === 'xrechnung') {
    total++; if (blank(inv.deliveryDate)) warn('BR-DE-TMP-32', 'delivery');
    total++; if (blank(inv.buyerReference)) err('BR-DE-15', 'buyerRef');
    total++; if (blank(s.contactName)) err('BR-DE-5', 'contactName');
    total++; if (blank(s.phone)) err('BR-DE-6', 'contactPhone');
    total++; if (blank(s.email)) err('BR-DE-7', 'contactEmail');
  }

  total++; if (!inv.lines || inv.lines.length === 0) err('BR-16', 'noLines');
  (inv.lines || []).forEach((l, i) => {
    const n = i + 1;
    const cat = l.vatCategory || 'S';
    total++; if (blank(l.description)) err('BR-25', 'lineDesc', { n });
    total++; if (blank(l.quantity) || isNaN(+l.quantity)) err('BR-22', 'lineQty', { n });
    total++; if (blank(l.unitPrice) || isNaN(+l.unitPrice)) err('BR-26', 'linePrice', { n });
    total++; if (!['S', 'Z', 'E', 'AE', 'K', 'G', 'O'].includes(cat)) err('BR-CL-18', 'lineCat', { n, cat });
    total++; if (cat === 'S' && (isNaN(+l.vatRate) || blank(l.vatRate))) err('BR-S-05', 'lineRate', { n });
    else if (cat === 'S' && +l.vatRate === 0) err('BR-S-05', 'lineRateZero', { n });
    total++; if (['E', 'AE', 'K', 'G', 'O'].includes(cat) && blank(inv.vatExemptionReason) && blank(l.exemptionReason)) warn('BR-E-10', 'lineReason', { n, cat });
  });

  total++; if (!blank(inv.payment?.iban) && !ibanValid(inv.payment.iban)) err('IBAN', 'iban');
  total++; if (blank(inv.payment?.iban) && blank(inv.dueDate) && blank(inv.paymentTerms)) warn('BR-CO-25', 'payHint');

  // Consistency of any totals that were supplied (e.g. parsed from an uploaded file)
  if (inv.declaredTotals && inv.lines?.length) {
    const t = computeTotals(structuredClone(inv));
    const d = inv.declaredTotals;
    total++; if (d.lineTotal !== undefined && Math.abs(d.lineTotal - t.lineTotal) > 0.005) err('BR-CO-10', 'sumLines', { calc: fmt(t.lineTotal), decl: fmt(d.lineTotal) });
    total++; if (d.taxTotal !== undefined && Math.abs(d.taxTotal - t.taxTotal) > 0.011) err('BR-CO-14', 'sumTax', { calc: fmt(t.taxTotal), decl: fmt(d.taxTotal) });
    total++; if (d.grandTotal !== undefined && Math.abs(d.grandTotal - t.grandTotal) > 0.011) err('BR-CO-15', 'sumGross', { calc: fmt(t.grandTotal), decl: fmt(d.grandTotal) });
  }
  return { errors, warnings, total };
}
