export function numberToWords(value: number): string {
  if (value === 0) return "Zero";

  const ones = [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const scales = [
    { value: 1000000000, label: "Billion" },
    { value: 1000000, label: "Million" },
    { value: 1000, label: "Thousand" },
    { value: 100, label: "Hundred" },
  ];

  function underOneHundred(num: number): string {
    if (num < 20) return ones[num];
    const tenValue = Math.floor(num / 10);
    const remainder = num % 10;
    return remainder ? `${tens[tenValue]}-${ones[remainder]}` : tens[tenValue];
  }

  function toWords(num: number): string {
    if (num < 100) return underOneHundred(num);

    for (const scale of scales) {
      if (num >= scale.value) {
        const lead = Math.floor(num / scale.value);
        const remainder = num % scale.value;
        const leadWords = scale.value === 100 ? ones[lead] : toWords(lead);
        const remainderWords = remainder ? ` ${toWords(remainder)}` : "";
        return `${leadWords} ${scale.label}${remainderWords}`;
      }
    }

    return "";
  }

  return toWords(value);
}

export function parsePercentValue(value: string | number | null): number | null {
  const normalized = String(value || "")
    .replace(/%/g, "")
    .replace(/\s+/g, "")
    .trim();

  if (!normalized) return null;

  const parsed = Number(normalized.replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseCurrencyAmount(value: string | number | null): number | null {
  const match = String(value || "").match(/-?\$?\s*([0-9][0-9,]*(?:\.[0-9]+)?)/);
  if (!match) return null;

  const parsed = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

export function roundCurrency(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

export function formatCurrencyWithWords(amount: number): string {
  const formattedCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  const wholeDollars = Math.floor(amount);
  const cents = Math.round((amount - wholeDollars) * 100);
  const dollarWords = numberToWords(wholeDollars);
  const dollarLabel = wholeDollars === 1 ? "Dollar" : "Dollars";
  const centsSuffix = cents > 0 ? ` and ${String(cents).padStart(2, "0")}/100` : "";

  return `${formattedCurrency} (${dollarWords} ${dollarLabel}${centsSuffix})`;
}

export function formatCurrencyNumber(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatAmountWords(amount: number): string {
  const roundedAmount = roundCurrency(amount);
  const wholeDollars = Math.floor(roundedAmount);
  const cents = Math.round((roundedAmount - wholeDollars) * 100);
  const wholeWords = numberToWords(wholeDollars);

  return cents > 0 ? `${wholeWords} and ${String(cents).padStart(2, "0")}/100` : wholeWords;
}

export function formatPercentNumber(percent: number): string {
  return Number.isInteger(percent) ? String(percent) : String(percent);
}

export function formatPercentWithSign(percent: number): string {
  return `${formatPercentNumber(percent)}%`;
}

export function formatPercentPhrase(percent: number): string {
  return `${formatPercentWords(percent)} Percent`;
}

export function formatPercentWords(percent: number): string {
  const normalized = String(percent);
  const parts = normalized.split(".");
  const wholePart = Number(parts[0] || "0");

  if (parts.length === 1) {
    return numberToWords(wholePart);
  }

  const decimalDigits = parts[1].replace(/0+$/, "");
  if (!decimalDigits) {
    return numberToWords(wholePart);
  }

  const digitWords = decimalDigits
    .split("")
    .map((digit) => numberToWords(Number(digit)))
    .join(" ");

  return `${numberToWords(wholePart)} Point ${digitWords}`;
}
