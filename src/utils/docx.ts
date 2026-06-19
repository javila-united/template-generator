import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { Template, TemplateValues } from '../types/templates';
import { TEMPLATES } from '../data/templates';
import {
  parseCurrencyAmount,
  parsePercentValue,
  roundCurrency,
  formatCurrencyNumber,
  formatAmountWords,
  formatPercentWithSign,
  formatPercentPhrase,
  formatPercentWords,
  formatPercentNumber,
  formatCurrencyWithWords,
} from './formatting';
import { normalizePlaceholderKey } from './validation';

export async function generateDocx(
  template: Template,
  values: TemplateValues
): Promise<Blob> {
  try {
    const templateFile = resolveTemplateFile(template, values);
    const resp = await fetch(templateFile);
    if (!resp.ok) throw new Error(`Could not load template: ${templateFile}`);
    const arrayBuffer = await resp.arrayBuffer();

    const zip = await JSZip.loadAsync(arrayBuffer);
    let docXml = await zip.file("word/document.xml")?.async("string");
    if (!docXml) throw new Error("No document.xml found in template");

    const mergedValues = buildTemplateValues(template, values);
    docXml = fillTemplatePlaceholders(docXml, mergedValues);

    zip.file("word/document.xml", docXml);

    const blob = await zip.generateAsync({
      type: "blob",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });

    if (!blob || blob.size === 0) throw new Error("Generated DOCX is empty");
    return blob;
  } catch (error) {
    console.error("DOCX generation error:", error);
    throw error;
  }
}

function resolveTemplateFile(template: Template, values: TemplateValues): string {
  if (
    template === TEMPLATES.loanAgreement &&
    template.alternateFiles &&
    values.IS_OCANDO_FAMILY === "yes"
  ) {
    return template.alternateFiles.IS_OCANDO_FAMILY;
  }
  return template.file;
}

function buildTemplateValues(template: Template, values: TemplateValues): TemplateValues {
  const mergedValues = { ...values };

  if (template === TEMPLATES.protected) {
    mergedValues.PERCENT_AMOUNT = calculatePercentAmount(values.PERCENT, values.WRITTEN_PRINCIPALAMOUNT);
  }

  if (template === TEMPLATES.rare) {
    mergedValues.PERCENT_AMOUNT = calculatePercentAmount(values.PERCENT, values.WRITTEN_AMOUNT);
  }

  if (template === TEMPLATES.loan) {
    const principalAmount = parseCurrencyAmount(values.AMOUNT);
    const interestRate = parsePercentValue(String(values.INTEREST_RATE));

    if (principalAmount === null) {
      throw new Error("Enter a valid Principal Amount, like 150,000 or 150000.00.");
    }

    if (interestRate === null) {
      throw new Error("Enter a valid Interest Rate, like 5 or 12.5.");
    }

    const calculatedInterestAmount = roundCurrency((principalAmount * interestRate) / 100);
    const calculatedTotalAmount = roundCurrency(principalAmount + calculatedInterestAmount);

    mergedValues.AMOUNT = formatCurrencyNumber(principalAmount);
    mergedValues.WRITTEN_AMOUNT = formatAmountWords(principalAmount);
    mergedValues.WRITTEN_PERCENT_RATE = formatPercentPhrase(interestRate);
    mergedValues.PERCENT_RATE = formatPercentWithSign(interestRate);
    mergedValues.PERCENT = formatPercentWithSign(interestRate);
    mergedValues.INTEREST_AMOUNT = formatCurrencyNumber(calculatedInterestAmount);
    mergedValues.INTEREST_WRITTEN_AMOUNT = formatAmountWords(calculatedInterestAmount);
    mergedValues.TOTAL_AMOUNT = formatCurrencyNumber(calculatedTotalAmount);
    mergedValues.TOTAL_WRITTEN_AMOUNT = formatAmountWords(calculatedTotalAmount);
  }

  if (template === TEMPLATES.loanAgreement) {
    const isFirstIteration = values.IS_FIRST_ITERATION === "yes";
    const dateHistory = String(values.DATE_HISTORY || "").trim();
    const renewalDate = String(values.RENEWAL_DATE || "").replace(/^and\s+/i, "").trim();
    const loanAmount = parseCurrencyAmount(values.LOAN_AMOUNT);
    const interestPercent = parsePercentValue(String(values.INTEREST_PERCENT));
    const isScheduled = values.SCHEDULE_TYPE === "yes";
    const loanAgreementDetails = String(values.LOAN_AGREEMENT_DETAILS || "").trim();

    if (loanAmount === null) {
      throw new Error("Enter a valid Loan Amount, like 80,000 or 80000.00.");
    }

    if (interestPercent === null) {
      throw new Error("Enter a valid Interest Percent, like 5 or 12.5.");
    }

    const calculatedInterestAmount = roundCurrency((loanAmount * interestPercent) / 100);
    const totalLoanAmount = roundCurrency(loanAmount + calculatedInterestAmount);

    mergedValues.DATE_HISTORY = isFirstIteration || !dateHistory ? "" : ` ${dateHistory}`;
    mergedValues.RENEWAL_DATE = isFirstIteration ? renewalDate : `and ${renewalDate}`;
    mergedValues.LOAN_AMOUNT = formatCurrencyNumber(loanAmount);
    mergedValues.WRITTEN_LOAN_AMOUNT = formatAmountWords(loanAmount);
    mergedValues.INTEREST_PERCENT = formatPercentNumber(interestPercent);
    mergedValues.WRITTEN_INTEREST_PERCENT = formatPercentWords(interestPercent);
    mergedValues.CALCULATED_INTEREST_AMOUNT = formatCurrencyNumber(calculatedInterestAmount);
    mergedValues.WRITTEN_CALCULATED_INTEREST_AMOUNT = formatAmountWords(calculatedInterestAmount);
    mergedValues.TOTAL_LOAN_AMOUNT = formatCurrencyNumber(totalLoanAmount);
    mergedValues.WRITTEN_TOTAL_LOAN_AMOUNT = formatAmountWords(totalLoanAmount);
    mergedValues.LOAN_AGREEMENT_DETAILS = isScheduled
      ? loanAgreementDetails
      : buildLoanAgreementFallbackDetails(values);
    mergedValues.IS_SCHEDULED = isScheduled
      ? "however periodic interest-only payments shall be required prior to the maturity date."
      : "and no periodic payments shall be required prior to the Maturity Date";
  }

  if (template === TEMPLATES.warrantyDeed) {
    mergedValues.County_Lowercase = String(values.COUNTY || "").trim().toLowerCase();
  }

  if (template === TEMPLATES.warrantyDeedVendorsLien) {
    const loanAmount = parseCurrencyAmount(values.Loan_Amount_Numeric);

    if (loanAmount === null) {
      throw new Error("Enter a valid Loan Amount, like 150,000 or 150000.00.");
    }

    mergedValues.Loan_Amount_Numeric = formatCurrencyNumber(loanAmount);
    mergedValues.Loan_Amount_Text = formatAmountWords(loanAmount) + " Dollars";
  }

  if (template === TEMPLATES.specialWarrantyDeed) {
    mergedValues.County = String(values.COUNTY || "").trim();
  }

  return mergedValues;
}

function buildLoanAgreementFallbackDetails(values: TemplateValues): string {
  const writtenDate = String(values.WRITTEN_DATE || "").trim();
  const maturityDate = String(values.MATURITY_DATE || "").trim();
  return `The full loan shall be repaid within ${writtenDate} days, with a maturity date of ${maturityDate}.`;
}

function calculatePercentAmount(percentValue: any, principalValue: any): string {
  const percent = parsePercentValue(percentValue);
  const principal = parseCurrencyAmount(principalValue);

  if (percent === null || principal === null) {
    throw new Error(
      "Could not calculate PERCENT_AMOUNT. Enter the principal amount starting with a numeric value, like $150,000.00 (One Hundred Fifty Thousand Dollars), and a percent like 5%."
    );
  }

  const computedAmount = roundCurrency((principal * percent) / 100);
  return formatCurrencyWithWords(computedAmount);
}

function fillTemplatePlaceholders(xml: string, values: TemplateValues): string {
  const WORD_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const XML_NS = "http://www.w3.org/XML/1998/namespace";
  const xmlDecl = xml.match(/^<\?xml[^?]+\?>/);
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, "application/xml");
  const normalizedValues = buildNormalizedValueMap(values);

  if (doc.getElementsByTagName("parsererror").length > 0) {
    throw new Error("Could not parse DOCX template XML");
  }

  Array.from(doc.getElementsByTagNameNS(WORD_NS, "proofErr")).forEach((node) => node.remove());

  const paragraphs = Array.from(doc.getElementsByTagNameNS(WORD_NS, "p"));
  paragraphs.forEach((paragraph) => fillParagraphPlaceholders(paragraph, normalizedValues, WORD_NS, XML_NS));

  const serialized = new XMLSerializer().serializeToString(doc);
  return (xmlDecl ? xmlDecl[0] : "") + serialized.replace(/^<\?xml[^?]+\?>/, "");
}

function fillParagraphPlaceholders(
  paragraph: Element,
  values: Record<string, any>,
  wordNs: string,
  xmlNs: string
): void {
  const textNodes = Array.from(paragraph.getElementsByTagNameNS(wordNs, "t")).filter((node) => {
    const ownerParagraph = closestWordParagraph(node, wordNs);
    return ownerParagraph === paragraph;
  });

  if (textNodes.length === 0) return;

  const parts: string[] = [];
  const ranges: Array<{ index: number; start: number; end: number }> = [];
  let cursor = 0;

  textNodes.forEach((node, index) => {
    const text = node.textContent || "";
    parts.push(text);
    ranges.push({
      index,
      start: cursor,
      end: cursor + text.length,
    });
    cursor += text.length;
  });

  const fullText = parts.join("");
  if (!fullText.includes("{{") || !fullText.includes("}}")) return;

  const matches: Array<{ start: number; end: number; value: string }> = [];
  const placeholderRe = /\{\{\s*([^{}]+?)\s*\}\}/g;
  let match;

  while ((match = placeholderRe.exec(fullText)) !== null) {
    const placeholder = parsePlaceholderExpression(match[1]);
    if (Object.prototype.hasOwnProperty.call(values, placeholder.key)) {
      matches.push({
        start: match.index,
        end: match.index + match[0].length,
        value: applyPlaceholderTransform(values[placeholder.key], placeholder.transform),
      });
    }
  }

  for (let i = matches.length - 1; i >= 0; i--) {
    const replacement = matches[i];
    replaceTextRange(textNodes, ranges, replacement.start, replacement.end, replacement.value, xmlNs);
  }
}

function replaceTextRange(
  textNodes: (Element | null)[],
  ranges: Array<{ index: number; start: number; end: number }>,
  start: number,
  end: number,
  replacement: string,
  xmlNs: string
): void {
  const startRange = ranges.find((range) => start >= range.start && start < range.end);
  const endRange = ranges.find((range) => end > range.start && end <= range.end);

  if (!startRange || !endRange) return;

  const startNode = textNodes[startRange.index];
  const endNode = textNodes[endRange.index];
  if (!startNode || !endNode) return;

  const startOffset = start - startRange.start;
  const endOffset = end - endRange.start;

  if (startRange.index === endRange.index) {
    const original = startNode.textContent || "";
    const nextText = original.slice(0, startOffset) + replacement + original.slice(endOffset);
    setWordText(startNode, nextText, xmlNs);
    return;
  }

  const startText = startNode.textContent || "";
  const endText = endNode.textContent || "";
  const prefix = startText.slice(0, startOffset);
  const suffix = endText.slice(endOffset);

  setWordText(startNode, prefix + replacement, xmlNs);

  for (let i = startRange.index + 1; i < endRange.index; i++) {
    const node = textNodes[i];
    if (node) setWordText(node, "", xmlNs);
  }

  setWordText(endNode, suffix, xmlNs);
}

function setWordText(node: Element | null, text: string, xmlNs: string): void {
  if (!node) return;
  node.textContent = text;

  if (/^\s|\s$| {2,}/.test(text)) {
    node.setAttributeNS(xmlNs, "xml:space", "preserve");
  } else {
    node.removeAttributeNS(xmlNs, "space");
    node.removeAttribute("xml:space");
  }
}

function buildNormalizedValueMap(values: TemplateValues): Record<string, any> {
  const normalized: Record<string, any> = {};
  Object.entries(values).forEach(([key, value]) => {
    normalized[normalizePlaceholderKey(key)] = value;
  });
  return normalized;
}

function parsePlaceholderExpression(rawExpression: string): { key: string; transform: string } {
  const expression = normalizePlaceholderKey(rawExpression);
  const parts = expression.split("|");

  return {
    key: normalizePlaceholderKey(parts[0] || ""),
    transform: normalizePlaceholderKey(parts[1] || "").toLowerCase(),
  };
}

function applyPlaceholderTransform(value: any, transform: string): string {
  const stringValue = String(value);

  if (transform === "upper") return stringValue.toUpperCase();
  if (transform === "lower") return stringValue.toLowerCase();

  return stringValue;
}

function closestWordParagraph(node: Node, wordNs: string): Element | null {
  let current = node.parentNode;
  while (current) {
    if (current instanceof Element && current.namespaceURI === wordNs && current.localName === "p") {
      return current;
    }
    current = current.parentNode;
  }
  return null;
}

export function buildFilename(template: Template, values: TemplateValues): string {
  const county = (
    values["Name"] ||
    values["COUNTY_NAME"] ||
    values["COUNTY"] ||
    values["PROTECTEDSERIES_NAME"] ||
    values["BORROWER_NAME"] ||
    values["BUYING_ENITY"] ||
    values["Grantee_Name"] ||
    values["PARTY_NAMES"] ||
    values["SUBJECT_PROPERTY"] ||
    values["GF_NUMBER"] ||
    values["GF_Number"] ||
    values["LOAN_NUMBER"] ||
    values["DATE"] ||
    values["LOAN_DATE"] ||
    "doc"
  )
    .toString()
    .replace(/[^A-Za-z0-9]/g, "_")
    .slice(0, 30);
  const ts = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `${template.title.replace(/[^A-Za-z0-9]/g, "_").slice(0, 40)}_${county}_${ts}.docx`;
}

export async function downloadDocument(
  template: Template,
  values: TemplateValues
): Promise<void> {
  const docxBlob = await generateDocx(template, values);
  const filename = buildFilename(template, values);
  saveAs(docxBlob, filename);
}
