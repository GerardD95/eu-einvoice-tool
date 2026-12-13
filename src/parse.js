import { parseXml, child, children, text } from './xml.js';

const num = (v) => (v === undefined || v === '' ? undefined : Number(v));
const date102 = (s) => (s && /^\d{8}$/.test(s) ? `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6)}` : s);

/** Detects syntax and converts a UBL Invoice or CII CrossIndustryInvoice XML string into the internal model. */
export function parseInvoiceXml(src) {
  const root = parseXml(src);
  if (root.name === 'Invoice') return { syntax: 'UBL', invoice: fromUBL(root) };
  if (root.name === 'CrossIndustryInvoice') return { syntax: 'CII', invoice: fromCII(root) };
  throw new Error(`Unsupported root element <${root.name}>. Expected UBL Invoice or CII CrossIndustryInvoice.`);
}

function fromUBL(r) {
  const party = (el) => {
    const p = child(el, 'Party');
    return {
      name: text(p, 'PartyLegalEntity', 'RegistrationName') || text(p, 'PartyName', 'Name'),
      street: text(p, 'PostalAddress', 'StreetName'),
      city: text(p, 'PostalAddress', 'CityName'),
      postcode: text(p, 'PostalAddress', 'PostalZone'),
      country: text(p, 'PostalAddress', 'Country', 'IdentificationCode'),
      vatId: children(p, 'PartyTaxScheme').find((t) => text(t, 'TaxScheme', 'ID') === 'VAT')?.children.find((c) => c.name === 'CompanyID')?.text.trim(),
      taxId: children(p, 'PartyTaxScheme').find((t) => text(t, 'TaxScheme', 'ID') !== 'VAT')?.children.find((c) => c.name === 'CompanyID')?.text.trim(),
      contactName: text(p, 'Contact', 'Name'),
      phone: text(p, 'Contact', 'Telephone'),
      email: text(p, 'Contact', 'ElectronicMail') || text(p, 'EndpointID'),
    };
  };
  const lines = children(r, 'InvoiceLine').map((l) => ({
    description: text(l, 'Item', 'Name'),
    quantity: num(text(l, 'InvoicedQuantity')),
    unit: child(l, 'InvoicedQuantity')?.attrs.unitCode,
    unitPrice: num(text(l, 'Price', 'PriceAmount')),
    vatCategory: text(l, 'Item', 'ClassifiedTaxCategory', 'ID'),
    vatRate: num(text(l, 'Item', 'ClassifiedTaxCategory', 'Percent')) ?? 0,
  }));
  const lm = child(r, 'LegalMonetaryTotal');
  return {
    customization: text(r, 'CustomizationID'),
    number: text(r, 'ID'),
    issueDate: text(r, 'IssueDate'),
    dueDate: text(r, 'DueDate'),
    deliveryDate: text(r, 'Delivery', 'ActualDeliveryDate'),
    currency: text(r, 'DocumentCurrencyCode'),
    buyerReference: text(r, 'BuyerReference'),
    seller: party(child(r, 'AccountingSupplierParty') || { children: [] }),
    buyer: party(child(r, 'AccountingCustomerParty') || { children: [] }),
    payment: { iban: text(r, 'PaymentMeans', 'PayeeFinancialAccount', 'ID') },
    lines,
    declaredTotals: {
      lineTotal: num(text(lm, 'LineExtensionAmount')),
      taxTotal: num(text(r, 'TaxTotal', 'TaxAmount')),
      grandTotal: num(text(lm, 'TaxInclusiveAmount')),
    },
  };
}

function fromCII(r) {
  const tx = child(r, 'SupplyChainTradeTransaction');
  const agr = child(tx, 'ApplicableHeaderTradeAgreement');
  const set = child(tx, 'ApplicableHeaderTradeSettlement');
  const sum = child(set, 'SpecifiedTradeSettlementHeaderMonetarySummation');
  const party = (p) => ({
    name: text(p, 'Name'),
    street: text(p, 'PostalTradeAddress', 'LineOne'),
    city: text(p, 'PostalTradeAddress', 'CityName'),
    postcode: text(p, 'PostalTradeAddress', 'PostcodeCode'),
    country: text(p, 'PostalTradeAddress', 'CountryID'),
    vatId: children(p, 'SpecifiedTaxRegistration').map((t) => child(t, 'ID')).find((i) => i?.attrs.schemeID === 'VA')?.text.trim(),
    taxId: children(p, 'SpecifiedTaxRegistration').map((t) => child(t, 'ID')).find((i) => i?.attrs.schemeID === 'FC')?.text.trim(),
    contactName: text(p, 'DefinedTradeContact', 'PersonName'),
    phone: text(p, 'DefinedTradeContact', 'TelephoneUniversalCommunication', 'CompleteNumber'),
    email: text(p, 'DefinedTradeContact', 'EmailURIUniversalCommunication', 'URIID') || text(p, 'URIUniversalCommunication', 'URIID'),
  });
  const lines = children(tx, 'IncludedSupplyChainTradeLineItem').map((l) => ({
    description: text(l, 'SpecifiedTradeProduct', 'Name'),
    quantity: num(text(l, 'SpecifiedLineTradeDelivery', 'BilledQuantity')),
    unit: child(l, 'SpecifiedLineTradeDelivery', 'BilledQuantity')?.attrs.unitCode,
    unitPrice: num(text(l, 'SpecifiedLineTradeAgreement', 'NetPriceProductTradePrice', 'ChargeAmount')),
    vatCategory: text(l, 'SpecifiedLineTradeSettlement', 'ApplicableTradeTax', 'CategoryCode'),
    vatRate: num(text(l, 'SpecifiedLineTradeSettlement', 'ApplicableTradeTax', 'RateApplicablePercent')) ?? 0,
  }));
  return {
    customization: text(r, 'ExchangedDocumentContext', 'GuidelineSpecifiedDocumentContextParameter', 'ID'),
    number: text(r, 'ExchangedDocument', 'ID'),
    issueDate: date102(text(r, 'ExchangedDocument', 'IssueDateTime', 'DateTimeString')),
    dueDate: date102(text(set, 'SpecifiedTradePaymentTerms', 'DueDateDateTime', 'DateTimeString')),
    deliveryDate: date102(text(tx, 'ApplicableHeaderTradeDelivery', 'ActualDeliverySupplyChainEvent', 'OccurrenceDateTime', 'DateTimeString')),
    currency: text(set, 'InvoiceCurrencyCode'),
    buyerReference: text(agr, 'BuyerReference'),
    seller: party(child(agr, 'SellerTradeParty')),
    buyer: party(child(agr, 'BuyerTradeParty')),
    payment: { iban: text(set, 'SpecifiedTradeSettlementPaymentMeans', 'PayeePartyCreditorFinancialAccount', 'IBANID') },
    lines,
    declaredTotals: {
      lineTotal: num(text(sum, 'LineTotalAmount')),
      taxTotal: num(text(sum, 'TaxTotalAmount')),
      grandTotal: num(text(sum, 'GrandTotalAmount')),
    },
  };
}
