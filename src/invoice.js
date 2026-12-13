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

/**
 * Returns { errors: [{rule, message}], warnings: [...] }.
 * profile: 'en16931' | 'xrechnung' (adds German CIUS rules).
 */
export function validateInvoice(inv, profile = 'en16931') {
  const errors = [];
  const warnings = [];
  const err = (rule, message) => errors.push({ rule, message });
  const warn = (rule, message) => warnings.push({ rule, message });
  const blank = (v) => v === undefined || v === null || String(v).trim() === '';

  if (blank(inv.number)) err('BR-02', 'Invoice number is required.');
  if (!isDate(inv.issueDate)) err('BR-03', 'Issue date is required (YYYY-MM-DD).');
  if (inv.dueDate && !isDate(inv.dueDate)) err('BR-CO-25', 'Due date must be YYYY-MM-DD.');
  if (inv.dueDate && isDate(inv.issueDate) && isDate(inv.dueDate) && inv.dueDate < inv.issueDate)
    warn('BR-CO-25', 'Due date is before issue date.');
  if (!CURRENCY.test(inv.currency || '')) err('BR-05', 'Currency must be a 3-letter ISO 4217 code (e.g. EUR).');

  for (const [key, label, n] of [['seller', 'Seller', '06'], ['buyer', 'Buyer', '07']]) {
    const p = inv[key] || {};
    if (blank(p.name)) err(`BR-${n}`, `${label} name is required.`);
    if (!COUNTRY.test(p.country || '')) err(key === 'seller' ? 'BR-09' : 'BR-11', `${label} country must be a 2-letter ISO code.`);
    if (profile === 'xrechnung') {
      if (blank(p.city)) err(key === 'seller' ? 'BR-DE-3' : 'BR-DE-8', `${label} city is required (XRechnung).`);
      if (blank(p.postcode)) err(key === 'seller' ? 'BR-DE-4' : 'BR-DE-9', `${label} postcode is required (XRechnung).`);
    }
  }
  const s = inv.seller || {};
  if (blank(s.vatId) && blank(s.taxId)) err('BR-CO-26', 'Seller needs a VAT ID or a tax registration number.');
  if (s.vatId && !/^[A-Z]{2}[A-Z0-9]{2,12}$/.test(String(s.vatId).replace(/\s/g, ''))) warn('VAT-FMT', 'Seller VAT ID format looks unusual (expected e.g. DE123456789).');

  if (profile === 'xrechnung') {
    if (blank(inv.deliveryDate)) warn('BR-DE-TMP-32', 'XRechnung recommends a delivery/service date (BT-72) or invoicing period.');
    if (blank(inv.buyerReference)) err('BR-DE-15', 'Buyer reference (Leitweg-ID) is required for XRechnung.');
    if (blank(s.contactName)) err('BR-DE-5', 'Seller contact name is required (XRechnung).');
    if (blank(s.phone)) err('BR-DE-6', 'Seller contact phone is required (XRechnung).');
    if (blank(s.email)) err('BR-DE-7', 'Seller contact e-mail is required (XRechnung).');
  }

  if (!inv.lines || inv.lines.length === 0) err('BR-16', 'At least one invoice line is required.');
  (inv.lines || []).forEach((l, i) => {
    const n = i + 1;
    if (blank(l.description)) err('BR-25', `Line ${n}: item name/description is required.`);
    if (!(+l.quantity > 0) && l.quantity !== 0 && !(+l.quantity < 0)) err('BR-22', `Line ${n}: quantity must be a number.`);
    if (isNaN(+l.unitPrice) || blank(l.unitPrice)) err('BR-26', `Line ${n}: unit price must be a number.`);
    const cat = l.vatCategory || 'S';
    if (!['S', 'Z', 'E', 'AE', 'K', 'G', 'O'].includes(cat)) err('BR-CL-18', `Line ${n}: unknown VAT category "${cat}".`);
    if (cat === 'S' && (isNaN(+l.vatRate) || blank(l.vatRate))) err('BR-S-05', `Line ${n}: VAT rate is required for category S.`);
    if (cat === 'S' && +l.vatRate === 0) err('BR-S-05', `Line ${n}: category S requires a rate above 0; use Z/E/AE/K/G/O for 0% cases.`);
    if (['E', 'AE', 'K', 'G', 'O'].includes(cat) && blank(inv.vatExemptionReason) && blank(l.exemptionReason))
      warn('BR-E-10', `Line ${n}: category ${cat} normally needs an exemption reason (e.g. reverse charge text).`);
  });

  if (!blank(inv.payment?.iban) && !ibanValid(inv.payment.iban)) err('IBAN', 'IBAN failed the checksum (mod 97) check.');
  if (blank(inv.payment?.iban) && blank(inv.dueDate) && blank(inv.paymentTerms)) warn('BR-CO-25', 'Provide a due date, payment terms or IBAN so the buyer knows how to pay.');

  // Consistency of any totals that were supplied (e.g. parsed from an uploaded file)
  if (inv.declaredTotals && inv.lines?.length) {
    const t = computeTotals(structuredClone(inv));
    const d = inv.declaredTotals;
    if (d.lineTotal !== undefined && Math.abs(d.lineTotal - t.lineTotal) > 0.005) err('BR-CO-10', `Sum of line net amounts (${t.lineTotal.toFixed(2)}) differs from declared ${d.lineTotal.toFixed(2)}.`);
    if (d.taxTotal !== undefined && Math.abs(d.taxTotal - t.taxTotal) > 0.011) err('BR-CO-14', `Total VAT (${t.taxTotal.toFixed(2)}) differs from declared ${d.taxTotal.toFixed(2)}.`);
    if (d.grandTotal !== undefined && Math.abs(d.grandTotal - t.grandTotal) > 0.011) err('BR-CO-15', `Gross total (${t.grandTotal.toFixed(2)}) differs from declared ${d.grandTotal.toFixed(2)}.`);
  }
  return { errors, warnings };
}
