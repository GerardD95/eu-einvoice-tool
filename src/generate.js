import { esc } from './xml.js';
import { computeTotals } from './invoice.js';

const f2 = (n) => Number(n).toFixed(2);
const nodate = (d) => (d || '').replace(/-/g, '');
const tag = (name, content, attrs = '') => `<${name}${attrs}>${content}</${name}>`;
const opt = (v, fn) => (v === undefined || v === null || String(v).trim() === '' ? '' : fn(esc(v)));
const reason = (inv, l) => l.exemptionReason || inv.vatExemptionReason || '';

export const XRECHNUNG_CUSTOMIZATION = 'urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0';
export const PEPPOL_PROFILE = 'urn:fdc:peppol.eu:2017:poacc:billing:01:1.0';
export const FACTURX_GUIDELINE = 'urn:cen.eu:en16931:2017';

/** UBL 2.1 Invoice (XRechnung 3.0 / Peppol BIS Billing 3.0 flavour). */
export function toUBL(inv) {
  const cur = esc(inv.currency);
  const t = computeTotals(inv);
  const party = (p, tag_) => {
    const vat = (p.vatId ? tag('cac:PartyTaxScheme', tag('cbc:CompanyID', esc(p.vatId.replace(/\s/g, ''))) + '<cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>') : '') +
      (p.taxId ? tag('cac:PartyTaxScheme', tag('cbc:CompanyID', esc(p.taxId.trim())) + '<cac:TaxScheme><cbc:ID>LOC</cbc:ID></cac:TaxScheme>') : '');
    const contact = p.contactName || p.phone || p.email
      ? tag('cac:Contact', opt(p.contactName, (v) => `<cbc:Name>${v}</cbc:Name>`) + opt(p.phone, (v) => `<cbc:Telephone>${v}</cbc:Telephone>`) + opt(p.email, (v) => `<cbc:ElectronicMail>${v}</cbc:ElectronicMail>`))
      : '';
    return tag(tag_, tag('cac:Party',
      opt(p.email, (v) => `<cbc:EndpointID schemeID="EM">${v}</cbc:EndpointID>`) +
      (!p.vatId && p.taxId ? `<cac:PartyIdentification><cbc:ID>${esc(p.taxId.trim())}</cbc:ID></cac:PartyIdentification>` : '') +
      `<cac:PartyName><cbc:Name>${esc(p.name)}</cbc:Name></cac:PartyName>` +
      tag('cac:PostalAddress',
        opt(p.street, (v) => `<cbc:StreetName>${v}</cbc:StreetName>`) +
        opt(p.city, (v) => `<cbc:CityName>${v}</cbc:CityName>`) +
        opt(p.postcode, (v) => `<cbc:PostalZone>${v}</cbc:PostalZone>`) +
        `<cac:Country><cbc:IdentificationCode>${esc(p.country)}</cbc:IdentificationCode></cac:Country>`) +
      vat +
      `<cac:PartyLegalEntity><cbc:RegistrationName>${esc(p.name)}</cbc:RegistrationName></cac:PartyLegalEntity>` +
      contact));
  };
  const pay = inv.payment?.iban
    ? tag('cac:PaymentMeans', '<cbc:PaymentMeansCode>58</cbc:PaymentMeansCode>' +
        tag('cac:PayeeFinancialAccount', `<cbc:ID>${esc(inv.payment.iban.replace(/\s/g, ''))}</cbc:ID>` +
          opt(inv.payment.bic, (v) => `<cac:FinancialInstitutionBranch><cbc:ID>${v}</cbc:ID></cac:FinancialInstitutionBranch>`)))
    : '';
  const subtotals = t.vatBreakdown.map((g) => tag('cac:TaxSubtotal',
    `<cbc:TaxableAmount currencyID="${cur}">${f2(g.basis)}</cbc:TaxableAmount><cbc:TaxAmount currencyID="${cur}">${f2(g.tax)}</cbc:TaxAmount>` +
    tag('cac:TaxCategory', `<cbc:ID>${g.category}</cbc:ID>` + (g.category === 'O' ? '' : `<cbc:Percent>${g.rate}</cbc:Percent>`) +
      opt(inv.vatExemptionReason, (v) => (g.category === 'S' ? '' : `<cbc:TaxExemptionReason>${v}</cbc:TaxExemptionReason>`)) +
      '<cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>'))).join('');
  const lines = inv.lines.map((l, i) => tag('cac:InvoiceLine',
    `<cbc:ID>${i + 1}</cbc:ID><cbc:InvoicedQuantity unitCode="${esc(l.unit || 'C62')}">${+l.quantity}</cbc:InvoicedQuantity>` +
    `<cbc:LineExtensionAmount currencyID="${cur}">${f2(l.lineNet)}</cbc:LineExtensionAmount>` +
    tag('cac:Item', `<cbc:Name>${esc(l.description)}</cbc:Name>` +
      tag('cac:ClassifiedTaxCategory', `<cbc:ID>${l.vatCategory || 'S'}</cbc:ID>` + ((l.vatCategory || 'S') === 'O' ? '' : `<cbc:Percent>${(l.vatCategory || 'S') === 'S' ? +l.vatRate : 0}</cbc:Percent>`) + '<cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>')) +
    `<cac:Price><cbc:PriceAmount currencyID="${cur}">${+l.unitPrice}</cbc:PriceAmount></cac:Price>`)).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
<cbc:CustomizationID>${XRECHNUNG_CUSTOMIZATION}</cbc:CustomizationID>
<cbc:ProfileID>${PEPPOL_PROFILE}</cbc:ProfileID>
<cbc:ID>${esc(inv.number)}</cbc:ID>
<cbc:IssueDate>${esc(inv.issueDate)}</cbc:IssueDate>
${opt(inv.dueDate, (v) => `<cbc:DueDate>${v}</cbc:DueDate>`)}
<cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
${opt(inv.note, (v) => `<cbc:Note>${v}</cbc:Note>`)}
<cbc:DocumentCurrencyCode>${cur}</cbc:DocumentCurrencyCode>
${opt(inv.buyerReference, (v) => `<cbc:BuyerReference>${v}</cbc:BuyerReference>`)}
${party(inv.seller, 'cac:AccountingSupplierParty')}
${party(inv.buyer, 'cac:AccountingCustomerParty')}
${opt(inv.deliveryDate, (v) => `<cac:Delivery><cbc:ActualDeliveryDate>${v}</cbc:ActualDeliveryDate></cac:Delivery>`)}
${pay}
${opt(inv.paymentTerms, (v) => `<cac:PaymentTerms><cbc:Note>${v}</cbc:Note></cac:PaymentTerms>`)}
<cac:TaxTotal><cbc:TaxAmount currencyID="${cur}">${f2(t.taxTotal)}</cbc:TaxAmount>${subtotals}</cac:TaxTotal>
<cac:LegalMonetaryTotal><cbc:LineExtensionAmount currencyID="${cur}">${f2(t.lineTotal)}</cbc:LineExtensionAmount><cbc:TaxExclusiveAmount currencyID="${cur}">${f2(t.lineTotal)}</cbc:TaxExclusiveAmount><cbc:TaxInclusiveAmount currencyID="${cur}">${f2(t.grandTotal)}</cbc:TaxInclusiveAmount><cbc:PayableAmount currencyID="${cur}">${f2(t.grandTotal)}</cbc:PayableAmount></cac:LegalMonetaryTotal>
${lines}
</Invoice>
`.replace(/\n{2,}/g, '\n');
}

/** UN/CEFACT CII XML using the Factur-X / ZUGFeRD EN 16931 profile. Embed in a PDF/A-3 as factur-x.xml. */
export function toCII(inv) {
  const cur = esc(inv.currency);
  const t = computeTotals(inv);
  const party = (p, name) => tag(`ram:${name}`,
    (!p.vatId && p.taxId ? `<ram:ID>${esc(p.taxId.trim())}</ram:ID>` : '') +
    `<ram:Name>${esc(p.name)}</ram:Name>` +
    (p.contactName || p.phone || p.email
      ? tag('ram:DefinedTradeContact',
          opt(p.contactName, (v) => `<ram:PersonName>${v}</ram:PersonName>`) +
          opt(p.phone, (v) => `<ram:TelephoneUniversalCommunication><ram:CompleteNumber>${v}</ram:CompleteNumber></ram:TelephoneUniversalCommunication>`) +
          opt(p.email, (v) => `<ram:EmailURIUniversalCommunication><ram:URIID>${v}</ram:URIID></ram:EmailURIUniversalCommunication>`))
      : '') +
    tag('ram:PostalTradeAddress',
      opt(p.postcode, (v) => `<ram:PostcodeCode>${v}</ram:PostcodeCode>`) +
      opt(p.street, (v) => `<ram:LineOne>${v}</ram:LineOne>`) +
      opt(p.city, (v) => `<ram:CityName>${v}</ram:CityName>`) +
      `<ram:CountryID>${esc(p.country)}</ram:CountryID>`) +
    opt(p.email, (v) => `<ram:URIUniversalCommunication><ram:URIID schemeID="EM">${v}</ram:URIID></ram:URIUniversalCommunication>`) +
    opt(p.taxId?.trim(), (v) => `<ram:SpecifiedTaxRegistration><ram:ID schemeID="FC">${v}</ram:ID></ram:SpecifiedTaxRegistration>`) +
    opt(p.vatId?.replace(/\s/g, ''), (v) => `<ram:SpecifiedTaxRegistration><ram:ID schemeID="VA">${v}</ram:ID></ram:SpecifiedTaxRegistration>`));
  const lines = inv.lines.map((l, i) => {
    const cat = l.vatCategory || 'S';
    return tag('ram:IncludedSupplyChainTradeLineItem',
      `<ram:AssociatedDocumentLineDocument><ram:LineID>${i + 1}</ram:LineID></ram:AssociatedDocumentLineDocument>` +
      `<ram:SpecifiedTradeProduct><ram:Name>${esc(l.description)}</ram:Name></ram:SpecifiedTradeProduct>` +
      `<ram:SpecifiedLineTradeAgreement><ram:NetPriceProductTradePrice><ram:ChargeAmount>${+l.unitPrice}</ram:ChargeAmount></ram:NetPriceProductTradePrice></ram:SpecifiedLineTradeAgreement>` +
      `<ram:SpecifiedLineTradeDelivery><ram:BilledQuantity unitCode="${esc(l.unit || 'C62')}">${+l.quantity}</ram:BilledQuantity></ram:SpecifiedLineTradeDelivery>` +
      `<ram:SpecifiedLineTradeSettlement><ram:ApplicableTradeTax><ram:TypeCode>VAT</ram:TypeCode><ram:CategoryCode>${cat}</ram:CategoryCode>${cat === 'O' ? '' : `<ram:RateApplicablePercent>${cat === 'S' ? +l.vatRate : 0}</ram:RateApplicablePercent>`}</ram:ApplicableTradeTax>` +
      `<ram:SpecifiedTradeSettlementLineMonetarySummation><ram:LineTotalAmount>${f2(l.lineNet)}</ram:LineTotalAmount></ram:SpecifiedTradeSettlementLineMonetarySummation></ram:SpecifiedLineTradeSettlement>`);
  }).join('');
  const taxes = t.vatBreakdown.map((g) => tag('ram:ApplicableTradeTax',
    `<ram:CalculatedAmount>${f2(g.tax)}</ram:CalculatedAmount><ram:TypeCode>VAT</ram:TypeCode>` +
    (g.category === 'S' ? '' : opt(inv.vatExemptionReason, (v) => `<ram:ExemptionReason>${v}</ram:ExemptionReason>`)) +
    `<ram:BasisAmount>${f2(g.basis)}</ram:BasisAmount><ram:CategoryCode>${g.category}</ram:CategoryCode>` +
    (g.category === 'O' ? '' : `<ram:RateApplicablePercent>${g.rate}</ram:RateApplicablePercent>`))).join('');
  const terms = inv.dueDate || inv.paymentTerms
    ? tag('ram:SpecifiedTradePaymentTerms', opt(inv.paymentTerms, (v) => `<ram:Description>${v}</ram:Description>`) +
        opt(nodate(inv.dueDate), (v) => `<ram:DueDateDateTime><udt:DateTimeString format="102">${v}</udt:DateTimeString></ram:DueDateDateTime>`))
    : '';
  const pay = inv.payment?.iban
    ? tag('ram:SpecifiedTradeSettlementPaymentMeans', '<ram:TypeCode>58</ram:TypeCode>' +
        `<ram:PayeePartyCreditorFinancialAccount><ram:IBANID>${esc(inv.payment.iban.replace(/\s/g, ''))}</ram:IBANID></ram:PayeePartyCreditorFinancialAccount>` +
        opt(inv.payment.bic, (v) => `<ram:PayeeSpecifiedCreditorFinancialInstitution><ram:BICID>${v}</ram:BICID></ram:PayeeSpecifiedCreditorFinancialInstitution>`))
    : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<rsm:CrossIndustryInvoice xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100" xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100" xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100">
<rsm:ExchangedDocumentContext><ram:GuidelineSpecifiedDocumentContextParameter><ram:ID>${FACTURX_GUIDELINE}</ram:ID></ram:GuidelineSpecifiedDocumentContextParameter></rsm:ExchangedDocumentContext>
<rsm:ExchangedDocument><ram:ID>${esc(inv.number)}</ram:ID><ram:TypeCode>380</ram:TypeCode><ram:IssueDateTime><udt:DateTimeString format="102">${nodate(inv.issueDate)}</udt:DateTimeString></ram:IssueDateTime>${opt(inv.note, (v) => `<ram:IncludedNote><ram:Content>${v}</ram:Content></ram:IncludedNote>`)}</rsm:ExchangedDocument>
<rsm:SupplyChainTradeTransaction>
${lines}
<ram:ApplicableHeaderTradeAgreement>${opt(inv.buyerReference, (v) => `<ram:BuyerReference>${v}</ram:BuyerReference>`)}${party(inv.seller, 'SellerTradeParty')}${party(inv.buyer, 'BuyerTradeParty')}</ram:ApplicableHeaderTradeAgreement>
${inv.deliveryDate ? `<ram:ApplicableHeaderTradeDelivery><ram:ActualDeliverySupplyChainEvent><ram:OccurrenceDateTime><udt:DateTimeString format="102">${nodate(inv.deliveryDate)}</udt:DateTimeString></ram:OccurrenceDateTime></ram:ActualDeliverySupplyChainEvent></ram:ApplicableHeaderTradeDelivery>` : '<ram:ApplicableHeaderTradeDelivery/>'}
<ram:ApplicableHeaderTradeSettlement><ram:InvoiceCurrencyCode>${cur}</ram:InvoiceCurrencyCode>${pay}${taxes}${terms}<ram:SpecifiedTradeSettlementHeaderMonetarySummation><ram:LineTotalAmount>${f2(t.lineTotal)}</ram:LineTotalAmount><ram:TaxBasisTotalAmount>${f2(t.lineTotal)}</ram:TaxBasisTotalAmount><ram:TaxTotalAmount currencyID="${cur}">${f2(t.taxTotal)}</ram:TaxTotalAmount><ram:GrandTotalAmount>${f2(t.grandTotal)}</ram:GrandTotalAmount><ram:DuePayableAmount>${f2(t.grandTotal)}</ram:DuePayableAmount></ram:SpecifiedTradeSettlementHeaderMonetarySummation></ram:ApplicableHeaderTradeSettlement>
</rsm:SupplyChainTradeTransaction>
</rsm:CrossIndustryInvoice>
`.replace(/\n{2,}/g, '\n');
}
