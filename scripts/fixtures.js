// Representative invoices used for conformance testing against the official KoSIT validator.
import { toUBL, toCII } from '../src/generate.js';
import { mkdir, writeFile } from 'node:fs/promises';

const base = () => ({
  number: 'RE-2026-001', issueDate: '2026-03-01', dueDate: '2026-03-31', deliveryDate: '2026-02-28', currency: 'EUR', buyerReference: '04011000-12345-34',
  seller: { name: 'Muster GmbH', street: 'Hauptstr. 1', city: 'Berlin', postcode: '10115', country: 'DE', vatId: 'DE123456789', contactName: 'Erika Muster', phone: '+49301234567', email: 'r@example.de' },
  buyer: { name: 'Beispiel AG', street: 'Marktplatz 2', city: 'München', postcode: '80331', country: 'DE', email: 'ap@example.com' },
  payment: { iban: 'DE89 3704 0044 0532 0130 00', bic: 'COBADEFFXXX' },
  lines: [{ description: 'Beratung & Support', quantity: 10, unit: 'HUR', unitPrice: 95.5, vatRate: 19, vatCategory: 'S' }, { description: 'Reise', quantity: 1, unit: 'C62', unitPrice: 120.33, vatRate: 7, vatCategory: 'S' }],
});

export const cases = {
  standard: base(),
  'no-bic-no-due': Object.assign(base(), { dueDate: '', payment: { iban: 'DE89370400440532013000' }, paymentTerms: 'Zahlbar sofort' }),
  'reverse-charge': Object.assign(base(), {
    buyer: { name: 'Acme BV', street: 'Dorpsstraat 1', city: 'Utrecht', postcode: '3511 AB', country: 'NL', vatId: 'NL123456789B01', email: 'ap@acme.example' },
    vatExemptionReason: 'Reverse charge', lines: [{ description: 'Service', quantity: 1, unit: 'C62', unitPrice: 1000, vatCategory: 'AE' }],
  }),
  kleinunternehmer: Object.assign(base(), {
    seller: { name: 'Anna Beispiel', street: 'Gartenweg 3', city: 'Leipzig', postcode: '04109', country: 'DE', taxId: '232/123/45678', contactName: 'Anna Beispiel', phone: '+49341123456', email: 'anna@example.de' },
    vatExemptionReason: 'Kein Ausweis von Umsatzsteuer, da Kleinunternehmer gemäß § 19 UStG',
    lines: [{ description: 'Webdesign', quantity: 8, unit: 'HUR', unitPrice: 70, vatCategory: 'E' }],
  }),
  exempt: Object.assign(base(), { vatExemptionReason: 'Steuerfrei nach §4 UStG', lines: [{ description: 'Schulung', quantity: 2, unit: 'DAY', unitPrice: 400, vatCategory: 'E' }] }),
};

export async function writeAll(dir) {
  await mkdir(dir, { recursive: true });
  for (const [name, inv] of Object.entries(cases)) {
    await writeFile(`${dir}/${name}.ubl.xml`, toUBL(structuredClone(inv)));
    await writeFile(`${dir}/${name}.cii.xml`, toCII(structuredClone(inv)));
  }
}
if (import.meta.url === `file://${process.argv[1]}`) await writeAll(process.argv[2] || 'tmp/fixtures');
