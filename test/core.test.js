import test from 'node:test';
import assert from 'node:assert/strict';
import { toUBL, toCII } from '../src/generate.js';
import { parseInvoiceXml } from '../src/parse.js';
import { validateInvoice, computeTotals, ibanValid } from '../src/invoice.js';
import { parseXml } from '../src/xml.js';

const sample = () => ({
  number: 'RE-2026-001',
  issueDate: '2026-03-01',
  dueDate: '2026-03-31',
  currency: 'EUR',
  buyerReference: '04011000-12345-34',
  seller: { name: 'Muster & Söhne GmbH', street: 'Hauptstr. 1', city: 'Berlin', postcode: '10115', country: 'DE', vatId: 'DE123456789', contactName: 'Erika Muster', phone: '+49301234567', email: 'rechnung@example.de' },
  buyer: { name: 'Beispiel AG', street: 'Marktplatz 2', city: 'München', postcode: '80331', country: 'DE', email: 'ap@example.com' },
  payment: { iban: 'DE89 3704 0044 0532 0130 00', bic: 'COBADEFFXXX' },
  lines: [
    { description: 'Beratung <Q1>', quantity: 10, unit: 'HUR', unitPrice: 95.5, vatRate: 19, vatCategory: 'S' },
    { description: 'Reisekosten', quantity: 1, unit: 'C62', unitPrice: 120.33, vatRate: 7, vatCategory: 'S' },
  ],
});

test('totals are cent accurate', () => {
  const t = computeTotals(sample());
  assert.equal(t.lineTotal, 1075.33);
  assert.equal(t.taxTotal, round(955 * 0.19 + 120.33 * 0.07));
  assert.equal(t.vatBreakdown.length, 2);
});
const round = (n) => Math.round(n * 100) / 100;

test('IBAN checksum', () => {
  assert.ok(ibanValid('DE89 3704 0044 0532 0130 00'));
  assert.ok(!ibanValid('DE89 3704 0044 0532 0130 01'));
});

test('valid sample passes XRechnung rules', () => {
  const r = validateInvoice(sample(), 'xrechnung');
  assert.deepEqual(r.errors, []);
});

test('XRechnung rules flag missing Leitweg-ID and contact', () => {
  const inv = sample();
  delete inv.buyerReference;
  inv.seller.phone = '';
  const rules = validateInvoice(inv, 'xrechnung').errors.map((e) => e.rule);
  assert.ok(rules.includes('BR-DE-15'));
  assert.ok(rules.includes('BR-DE-6'));
  assert.deepEqual(validateInvoice(inv, 'en16931').errors, []);
});

test('generated UBL and CII are well-formed and round-trip', () => {
  for (const [gen, syntax] of [[toUBL, 'UBL'], [toCII, 'CII']]) {
    const inv = sample();
    const xml = gen(inv);
    parseXml(xml);
    assert.ok(xml.includes('Muster &amp; Söhne GmbH'));
    assert.ok(xml.includes('Beratung &lt;Q1&gt;'));
    const parsed = parseInvoiceXml(xml);
    assert.equal(parsed.syntax, syntax);
    assert.equal(parsed.invoice.number, 'RE-2026-001');
    assert.equal(parsed.invoice.issueDate, '2026-03-01');
    assert.equal(parsed.invoice.seller.vatId, 'DE123456789');
    assert.equal(parsed.invoice.lines.length, 2);
    assert.equal(parsed.invoice.payment.iban, 'DE89370400440532013000');
    const v = validateInvoice(parsed.invoice, 'xrechnung');
    assert.deepEqual(v.errors, [], JSON.stringify(v.errors));
  }
});

test('tampered totals are detected in uploaded XML', () => {
  const xml = toUBL(sample()).replace(/(<cbc:PayableAmount[^>]*>)[\d.]+/, '$11.00').replace(/(<cbc:TaxInclusiveAmount[^>]*>)[\d.]+/, '$11.00');
  const { invoice } = parseInvoiceXml(xml);
  const rules = validateInvoice(invoice).errors.map((e) => e.rule);
  assert.ok(rules.includes('BR-CO-15'));
});

test('parser rejects DOCTYPE and malformed XML', () => {
  assert.throws(() => parseXml('<!DOCTYPE x [<!ENTITY a "b">]><x/>'));
  assert.throws(() => parseXml('<a><b></a>'));
  assert.throws(() => parseInvoiceXml('<foo/>'));
});

test('zero-rate category S is rejected, reverse charge needs reason', () => {
  const inv = sample();
  inv.lines[0].vatRate = 0;
  assert.ok(validateInvoice(inv).errors.some((e) => e.rule === 'BR-S-05'));
  const inv2 = sample();
  inv2.lines[0].vatCategory = 'AE';
  assert.ok(validateInvoice(inv2).warnings.some((e) => e.rule === 'BR-E-10'));
});

test('validation messages are localized and carry a field', async () => {
  const { validateInvoice, vatIdPlausible } = await import('../src/invoice.js');
  const bad = { lines: [], seller: {}, buyer: {}, payment: { iban: 'DE89 3704 0044 0532 0130 01' } };
  const de = validateInvoice(bad, 'xrechnung', 'de');
  assert.ok(de.errors.some((e) => e.field === 'number' && /Rechnungsnummer/.test(e.message)));
  assert.ok(de.errors.some((e) => e.field === 'iban'));
  const nl = validateInvoice(bad, 'xrechnung', 'nl');
  assert.ok(nl.errors.some((e) => /factuurnummer/i.test(e.message)));
  assert.ok(vatIdPlausible('DE123456789') && !vatIdPlausible('DE12345'));
  assert.ok(vatIdPlausible('NL123456789B01'));
});
