export type SupportedCurrency = "INR" | "USD" | "EUR" | "GBP";
export type AmountOutputFormat = "standard" | "cheque" | "with-paise";

export interface CurrencyConfig {
  code: SupportedCurrency;
  symbol: string;
  name: string;
  majorSingular: string;
  majorPlural: string;
  minorSingular: string;
  minorPlural: string;
  numberingSystem: "indian" | "international";
  locale: string;
  withSubunitLabel: string;
}

export const CURRENCY_CONFIGS: Record<SupportedCurrency, CurrencyConfig> = {
  INR: {
    code: "INR",
    symbol: "₹",
    name: "Indian Rupee",
    majorSingular: "Rupee",
    majorPlural: "Rupees",
    minorSingular: "Paisa",
    minorPlural: "Paise",
    numberingSystem: "indian",
    locale: "en-IN",
    withSubunitLabel: "With Paise",
  },
  USD: {
    code: "USD",
    symbol: "$",
    name: "US Dollar",
    majorSingular: "Dollar",
    majorPlural: "Dollars",
    minorSingular: "Cent",
    minorPlural: "Cents",
    numberingSystem: "international",
    locale: "en-US",
    withSubunitLabel: "With Cents",
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    name: "Euro",
    majorSingular: "Euro",
    majorPlural: "Euros",
    minorSingular: "Cent",
    minorPlural: "Cents",
    numberingSystem: "international",
    locale: "en-IE",
    withSubunitLabel: "With Cents",
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    name: "British Pound",
    majorSingular: "Pound",
    majorPlural: "Pounds",
    minorSingular: "Penny",
    minorPlural: "Pence",
    numberingSystem: "international",
    locale: "en-GB",
    withSubunitLabel: "With Pence",
  },
};

export const MAX_SUPPORTED_WHOLE = 999_999_999_999; // 99,999 Crore (INR) / 999 Billion (Intl)

export interface ParsedAmount {
  whole: number;
  minor: number;
  normalizedString: string;
}

export interface AmountValidationResult {
  valid: boolean;
  isEmpty?: boolean;
  error?: string;
  parsed?: ParsedAmount;
}

export interface AmountConversionResult {
  currency: SupportedCurrency;
  format: AmountOutputFormat;
  whole: number;
  minor: number;
  formattedAmount: string;
  words: string;
  standardWords: string;
  chequeWords: string;
  withPaiseWords: string;
}

const ONES = [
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
] as const;

const TENS = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
] as const;

function convertTwoDigits(n: number): string {
  if (n === 0) return "";
  if (n < 20) return ONES[n];
  const ten = Math.floor(n / 10);
  const one = n % 10;
  return one === 0 ? TENS[ten] : `${TENS[ten]}-${ONES[one]}`;
}

function convertThreeDigits(n: number): string {
  if (n === 0) return "";
  const hundreds = Math.floor(n / 100);
  const remainder = n % 100;
  const parts: string[] = [];
  if (hundreds > 0) {
    parts.push(`${ONES[hundreds]} Hundred`);
  }
  if (remainder > 0) {
    parts.push(convertTwoDigits(remainder));
  }
  return parts.join(" ");
}

export function integerToIndianWords(num: number): string {
  if (!Number.isFinite(num) || !Number.isInteger(num) || num < 0) {
    throw new RangeError("Input must be a non-negative integer.");
  }
  if (num === 0) return "Zero";

  const parts: string[] = [];
  let remaining = num;

  // Crores (10^7 and above — supports 100+ Crore recursively)
  const crores = Math.floor(remaining / 10_000_000);
  remaining %= 10_000_000;
  if (crores > 0) {
    parts.push(`${integerToIndianWords(crores)} Crore`);
  }

  // Lakhs (10^5 to 99,99,999)
  const lakhs = Math.floor(remaining / 100_000);
  remaining %= 100_000;
  if (lakhs > 0) {
    parts.push(`${convertTwoDigits(lakhs)} Lakh`);
  }

  // Thousands (10^3 to 99,999)
  const thousands = Math.floor(remaining / 1_000);
  remaining %= 1_000;
  if (thousands > 0) {
    parts.push(`${convertTwoDigits(thousands)} Thousand`);
  }

  // Hundreds, tens, ones (0 to 999)
  if (remaining > 0) {
    parts.push(convertThreeDigits(remaining));
  }

  return parts.join(" ");
}

export function integerToInternationalWords(num: number): string {
  if (!Number.isFinite(num) || !Number.isInteger(num) || num < 0) {
    throw new RangeError("Input must be a non-negative integer.");
  }
  if (num === 0) return "Zero";

  const scales = [
    { value: 1_000_000_000, label: "Billion" },
    { value: 1_000_000, label: "Million" },
    { value: 1_000, label: "Thousand" },
  ];

  const parts: string[] = [];
  let remaining = num;

  for (const scale of scales) {
    const chunk = Math.floor(remaining / scale.value);
    remaining %= scale.value;
    if (chunk > 0) {
      parts.push(`${convertThreeDigits(chunk)} ${scale.label}`);
    }
  }

  if (remaining > 0) {
    parts.push(convertThreeDigits(remaining));
  }

  return parts.join(" ");
}

export function parseAndValidateAmount(rawInput: string): AmountValidationResult {
  const trimmed = rawInput.trim();
  if (trimmed === "") {
    return { valid: false, isEmpty: true };
  }

  // Strip spaces and commas used in formatted numbers (e.g. "1,25,000.50")
  const compact = trimmed.replace(/,/g, "");

  if (compact.startsWith("-")) {
    return {
      valid: false,
      error: "Amount cannot be negative. Please enter 0 or a positive amount.",
    };
  }

  if (!/^(\d+(\.\d*)?|\.\d+)$/.test(compact)) {
    return {
      valid: false,
      error: "Please enter a valid numeric amount (digits and optional decimal point only).",
    };
  }

  const [wholeRaw = "0", fracRaw = ""] = compact.split(".");
  if (fracRaw.length > 2) {
    return {
      valid: false,
      error: "Please enter at most 2 decimal places (e.g., 1250.50).",
    };
  }

  if (wholeRaw.length > 15) {
    return {
      valid: false,
      error: "Amount exceeds the maximum supported limit of 99,999 Crore (999,999,999,999.99).",
    };
  }

  const whole = Number(wholeRaw);
  if (!Number.isSafeInteger(whole) || whole > MAX_SUPPORTED_WHOLE) {
    return {
      valid: false,
      error: "Amount exceeds the maximum supported limit of 99,999 Crore (999,999,999,999.99).",
    };
  }

  const paddedFrac = fracRaw.padEnd(2, "0");
  const minor = paddedFrac === "" ? 0 : Number(paddedFrac);

  const normalizedString = minor > 0 ? `${whole}.${paddedFrac}` : `${whole}`;
  return {
    valid: true,
    parsed: { whole, minor, normalizedString },
  };
}

export function formatCurrencyAmount(
  whole: number,
  minor: number,
  currency: SupportedCurrency
): string {
  const cfg = CURRENCY_CONFIGS[currency];
  const formattedWhole = new Intl.NumberFormat(cfg.locale, {
    maximumFractionDigits: 0,
  }).format(whole);

  if (minor === 0) {
    return `${cfg.symbol}${formattedWhole}`;
  }
  return `${cfg.symbol}${formattedWhole}.${String(minor).padStart(2, "0")}`;
}

function formatWordsForStyle(
  whole: number,
  minor: number,
  currency: SupportedCurrency,
  format: AmountOutputFormat
): string {
  const cfg = CURRENCY_CONFIGS[currency];
  const convertInt =
    cfg.numberingSystem === "indian" ? integerToIndianWords : integerToInternationalWords;

  const wholeWords = convertInt(whole);
  const minorWords = convertInt(minor);
  const majorUnit = whole === 1 ? cfg.majorSingular : cfg.majorPlural;
  const minorUnit = minor === 1 ? cfg.minorSingular : cfg.minorPlural;

  if (format === "cheque") {
    if (whole === 0 && minor === 0) {
      return `${cfg.majorPlural} Zero Only`;
    }
    if (whole === 0 && minor > 0) {
      return `${minorWords} ${minorUnit} Only`;
    }
    if (minor === 0) {
      return `${cfg.majorPlural} ${wholeWords} Only`;
    }
    return `${cfg.majorPlural} ${wholeWords} and ${minorWords} ${minorUnit} Only`;
  }

  if (format === "with-paise") {
    return `${wholeWords} ${majorUnit} and ${minorWords} ${minorUnit} Only`;
  }

  // Standard format
  if (whole === 0 && minor === 0) {
    return `Zero ${cfg.majorPlural} Only`;
  }
  if (whole === 0 && minor > 0) {
    return `${minorWords} ${minorUnit} Only`;
  }
  if (minor === 0) {
    return `${wholeWords} ${majorUnit} Only`;
  }
  return `${wholeWords} ${majorUnit} and ${minorWords} ${minorUnit} Only`;
}

export function convertAmountToWords(
  parsed: ParsedAmount,
  currency: SupportedCurrency = "INR",
  format: AmountOutputFormat = "standard"
): AmountConversionResult {
  const standardWords = formatWordsForStyle(parsed.whole, parsed.minor, currency, "standard");
  const chequeWords = formatWordsForStyle(parsed.whole, parsed.minor, currency, "cheque");
  const withPaiseWords = formatWordsForStyle(parsed.whole, parsed.minor, currency, "with-paise");

  const words =
    format === "cheque"
      ? chequeWords
      : format === "with-paise"
      ? withPaiseWords
      : standardWords;

  return {
    currency,
    format,
    whole: parsed.whole,
    minor: parsed.minor,
    formattedAmount: formatCurrencyAmount(parsed.whole, parsed.minor, currency),
    words,
    standardWords,
    chequeWords,
    withPaiseWords,
  };
}
