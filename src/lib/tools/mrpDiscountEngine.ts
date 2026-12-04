import { formatIndianNumber, formatINR, formatPercentage } from "./discountProfitEngine";

export type MrpCalculatorMode = "from-mrp" | "from-prices";
export type GstPriceType = "exclusive" | "inclusive";
export const SUPPORTED_GST_RATES = [0, 5, 12, 18, 28] as const;
export type SupportedGstRate = (typeof SUPPORTED_GST_RATES)[number];

export interface MainDiscountFormValues {
  mode: MrpCalculatorMode;
  mrp: string;
  discountPercentage: string;
  quantity: string;
  sellingPrice: string;
}

export type MainDiscountErrorKey =
  | "mrp"
  | "discountPercentage"
  | "quantity"
  | "sellingPrice";

export type MainDiscountErrors = Partial<Record<MainDiscountErrorKey, string>>;

export interface MainDiscountResult {
  mode: MrpCalculatorMode;
  mrp: number;
  discountPercentage: number;
  discountPerUnit: number;
  finalPricePerUnit: number;
  quantity: number;
  totalOriginalPrice: number;
  totalDiscount: number;
  totalFinalPrice: number;
}

export interface MultipleDiscountFormValues {
  mrp: string;
  firstDiscount: string;
  secondDiscount: string;
  thirdDiscount: string;
}

export type MultipleDiscountErrorKey =
  | "mrp"
  | "firstDiscount"
  | "secondDiscount"
  | "thirdDiscount";

export type MultipleDiscountErrors = Partial<Record<MultipleDiscountErrorKey, string>>;

export interface MultipleDiscountResult {
  mrp: number;
  firstDiscount: number;
  secondDiscount: number;
  thirdDiscount: number;
  priceAfterFirst: number;
  priceAfterSecond: number;
  priceAfterThird: number;
  totalSavings: number;
  effectiveDiscountPercentage: number;
}

export interface GstBreakdownFormValues {
  price: string;
  gstRate: SupportedGstRate;
  priceType: GstPriceType;
}

export type GstBreakdownErrors = Partial<Record<"price" | "gstRate", string>>;

export interface GstBreakdownResult {
  inputPrice: number;
  gstRate: SupportedGstRate;
  priceType: GstPriceType;
  basePrice: number;
  gstAmount: number;
  finalPrice: number;
}

const MAX_AMOUNT = 1e12;

function roundTwo(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return Object.is(rounded, -0) || Math.abs(rounded) < 1e-9 ? 0 : rounded;
}

export function validateMainDiscountForm(values: MainDiscountFormValues): {
  valid: boolean;
  errors: MainDiscountErrors;
  parsed?: {
    mode: MrpCalculatorMode;
    mrp: number;
    discountPercentage?: number;
    quantity?: number;
    sellingPrice?: number;
  };
} {
  const errors: MainDiscountErrors = {};

  const mrpRaw = values.mrp.trim();
  const mrp = Number(mrpRaw);
  if (!mrpRaw) {
    errors.mrp = "Please enter the MRP / Original Price.";
  } else if (!Number.isFinite(mrp)) {
    errors.mrp = "Please enter a valid number for MRP.";
  } else if (mrp <= 0) {
    errors.mrp = "MRP must be greater than zero.";
  } else if (mrp > MAX_AMOUNT) {
    errors.mrp = "MRP must not exceed ₹1,00,000 crore.";
  }

  if (values.mode === "from-mrp") {
    const discRaw = values.discountPercentage.trim();
    const discountPercentage = Number(discRaw);
    if (!discRaw) {
      errors.discountPercentage = "Please enter a discount percentage (0% to 100%).";
    } else if (!Number.isFinite(discountPercentage)) {
      errors.discountPercentage = "Please enter a valid discount percentage.";
    } else if (discountPercentage < 0 || discountPercentage > 100) {
      errors.discountPercentage = "Discount percentage must be between 0% and 100%.";
    }

    let quantity = 1;
    const qtyRaw = values.quantity.trim();
    if (qtyRaw !== "") {
      const parsedQty = Number(qtyRaw);
      if (!Number.isFinite(parsedQty) || !Number.isInteger(parsedQty) || parsedQty < 1) {
        errors.quantity = "Quantity must be a positive whole number (1 or more).";
      } else if (parsedQty > 1_000_000_000) {
        errors.quantity = "Quantity must not exceed 1,00,00,00,000 units.";
      } else {
        quantity = parsedQty;
      }
    }

    if (Object.keys(errors).length > 0) {
      return { valid: false, errors };
    }

    return {
      valid: true,
      errors: {},
      parsed: {
        mode: "from-mrp",
        mrp: roundTwo(mrp),
        discountPercentage,
        quantity,
      },
    };
  }

  // Mode B: from-prices
  const sellRaw = values.sellingPrice.trim();
  const sellingPrice = Number(sellRaw);
  if (!sellRaw) {
    errors.sellingPrice = "Please enter the actual selling price.";
  } else if (!Number.isFinite(sellingPrice)) {
    errors.sellingPrice = "Please enter a valid number for selling price.";
  } else if (sellingPrice < 0) {
    errors.sellingPrice = "Actual selling price cannot be negative.";
  } else if (Number.isFinite(mrp) && mrp > 0 && sellingPrice > mrp) {
    errors.sellingPrice =
      "Selling price cannot exceed MRP in standard discount mode.";
  } else if (sellingPrice > MAX_AMOUNT) {
    errors.sellingPrice = "Selling price must not exceed ₹1,00,000 crore.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    parsed: {
      mode: "from-prices",
      mrp: roundTwo(mrp),
      sellingPrice: roundTwo(sellingPrice),
    },
  };
}

export function calculateFromMrp(
  mrpInput: number,
  discountPercentageInput: number,
  quantityInput = 1
): MainDiscountResult {
  const mrp = roundTwo(Math.max(0, mrpInput));
  const discountPercentage = Math.min(100, Math.max(0, discountPercentageInput));
  const quantity =
    Number.isFinite(quantityInput) && Number.isInteger(quantityInput) && quantityInput >= 1
      ? quantityInput
      : 1;

  const discountPerUnit = roundTwo((mrp * discountPercentage) / 100);
  const finalPricePerUnit = roundTwo(mrp - discountPerUnit);
  const totalOriginalPrice = roundTwo(mrp * quantity);
  const totalDiscount = roundTwo(discountPerUnit * quantity);
  const totalFinalPrice = roundTwo(finalPricePerUnit * quantity);

  return {
    mode: "from-mrp",
    mrp,
    discountPercentage,
    discountPerUnit,
    finalPricePerUnit,
    quantity,
    totalOriginalPrice,
    totalDiscount,
    totalFinalPrice,
  };
}

export function calculateFromPrices(
  originalPriceInput: number,
  sellingPriceInput: number
): MainDiscountResult {
  const mrp = roundTwo(Math.max(0, originalPriceInput));
  const clampedSell = Math.min(mrp, Math.max(0, sellingPriceInput));
  const finalPricePerUnit = roundTwo(clampedSell);
  const discountPerUnit = roundTwo(mrp - finalPricePerUnit);
  const discountPercentage = mrp > 0 ? roundTwo((discountPerUnit / mrp) * 100) : 0;

  return {
    mode: "from-prices",
    mrp,
    discountPercentage,
    discountPerUnit,
    finalPricePerUnit,
    quantity: 1,
    totalOriginalPrice: mrp,
    totalDiscount: discountPerUnit,
    totalFinalPrice: finalPricePerUnit,
  };
}

export function validateMultipleDiscountForm(values: MultipleDiscountFormValues): {
  valid: boolean;
  errors: MultipleDiscountErrors;
  parsed?: {
    mrp: number;
    firstDiscount: number;
    secondDiscount: number;
    thirdDiscount: number;
  };
} {
  const errors: MultipleDiscountErrors = {};

  const mrpRaw = values.mrp.trim();
  const mrp = Number(mrpRaw);
  if (!mrpRaw) {
    errors.mrp = "Please enter the original MRP.";
  } else if (!Number.isFinite(mrp) || mrp <= 0) {
    errors.mrp = "Original MRP must be greater than zero.";
  } else if (mrp > MAX_AMOUNT) {
    errors.mrp = "MRP must not exceed ₹1,00,000 crore.";
  }

  const parseDisc = (
    raw: string,
    key: Exclude<MultipleDiscountErrorKey, "mrp">,
    required: boolean
  ): number => {
    const trimmed = raw.trim();
    if (trimmed === "") {
      if (required) {
        errors[key] = "Please enter the first discount percentage (0% to 100%).";
      }
      return 0;
    }
    const num = Number(trimmed);
    if (!Number.isFinite(num) || num < 0 || num > 100) {
      errors[key] = "Discount percentage must be between 0% and 100%.";
      return 0;
    }
    return num;
  };

  const firstDiscount = parseDisc(values.firstDiscount, "firstDiscount", true);
  const secondDiscount = parseDisc(values.secondDiscount, "secondDiscount", false);
  const thirdDiscount = parseDisc(values.thirdDiscount, "thirdDiscount", false);

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    parsed: {
      mrp: roundTwo(mrp),
      firstDiscount,
      secondDiscount,
      thirdDiscount,
    },
  };
}

export function calculateMultipleDiscounts(
  mrpInput: number,
  firstDiscountInput: number,
  secondDiscountInput = 0,
  thirdDiscountInput = 0
): MultipleDiscountResult {
  const mrp = roundTwo(Math.max(0, mrpInput));
  const d1 = Math.min(100, Math.max(0, firstDiscountInput));
  const d2 = Math.min(100, Math.max(0, secondDiscountInput));
  const d3 = Math.min(100, Math.max(0, thirdDiscountInput));

  const rawAfterFirst = mrp * (1 - d1 / 100);
  const rawAfterSecond = rawAfterFirst * (1 - d2 / 100);
  const rawAfterThird = rawAfterSecond * (1 - d3 / 100);

  const priceAfterFirst = roundTwo(rawAfterFirst);
  const priceAfterSecond = roundTwo(rawAfterSecond);
  const priceAfterThird = roundTwo(rawAfterThird);
  const totalSavings = roundTwo(mrp - priceAfterThird);
  const effectiveDiscountPercentage =
    mrp > 0 ? roundTwo(((mrp - priceAfterThird) / mrp) * 100) : 0;

  return {
    mrp,
    firstDiscount: d1,
    secondDiscount: d2,
    thirdDiscount: d3,
    priceAfterFirst,
    priceAfterSecond,
    priceAfterThird,
    totalSavings,
    effectiveDiscountPercentage,
  };
}

export function validateGstBreakdownForm(values: GstBreakdownFormValues): {
  valid: boolean;
  errors: GstBreakdownErrors;
  parsed?: {
    price: number;
    gstRate: SupportedGstRate;
    priceType: GstPriceType;
  };
} {
  const errors: GstBreakdownErrors = {};

  const priceRaw = values.price.trim();
  const price = Number(priceRaw);
  if (!priceRaw) {
    errors.price = "Please enter a price to calculate GST.";
  } else if (!Number.isFinite(price)) {
    errors.price = "Please enter a valid numeric price.";
  } else if (price < 0) {
    errors.price = "Price cannot be negative.";
  } else if (price > MAX_AMOUNT) {
    errors.price = "Price must not exceed ₹1,00,000 crore.";
  }

  if (!SUPPORTED_GST_RATES.includes(values.gstRate)) {
    errors.gstRate = "Please select a supported GST rate (0%, 5%, 12%, 18%, or 28%).";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    parsed: {
      price: roundTwo(price),
      gstRate: values.gstRate,
      priceType: values.priceType,
    },
  };
}

export function calculateGstBreakdown(
  priceInput: number,
  gstRate: SupportedGstRate,
  priceType: GstPriceType
): GstBreakdownResult {
  const inputPrice = roundTwo(Math.max(0, priceInput));

  if (priceType === "exclusive") {
    const basePrice = inputPrice;
    const gstAmount = roundTwo((basePrice * gstRate) / 100);
    const finalPrice = roundTwo(basePrice + gstAmount);
    return {
      inputPrice,
      gstRate,
      priceType,
      basePrice,
      gstAmount,
      finalPrice,
    };
  }

  // Inclusive
  const finalPrice = inputPrice;
  const basePrice = roundTwo(finalPrice / (1 + gstRate / 100));
  const gstAmount = roundTwo(finalPrice - basePrice);
  return {
    inputPrice,
    gstRate,
    priceType,
    basePrice,
    gstAmount,
    finalPrice,
  };
}

export function buildMrpDiscountCopyText(
  main: MainDiscountResult | null,
  multi: MultipleDiscountResult | null,
  gst: GstBreakdownResult | null,
  dateLabel: string
): string {
  const lines = [
    "ATRIOWINGS TOOLS — MRP & DISCOUNT CALCULATOR SUMMARY",
    `Generated via Atriowings Billing Software on ${dateLabel}`,
    "------------------------------------------------------------",
  ];

  if (main) {
    lines.push(
      main.mode === "from-mrp"
        ? "MAIN CALCULATION (FINAL PRICE FROM MRP)"
        : "MAIN CALCULATION (DISCOUNT % FROM PRICES)",
      `• Original MRP (Per Unit): ${formatINR(main.mrp)}`,
      `• Discount Percentage: ${formatPercentage(main.discountPercentage)}`,
      `• Discount Amount (Per Unit): ${formatINR(main.discountPerUnit)}`,
      `• Final Selling Price (Per Unit): ${formatINR(main.finalPricePerUnit)}`
    );
    if (main.mode === "from-mrp") {
      lines.push(
        `• Quantity: ${formatIndianNumber(main.quantity)} unit(s)`,
        `• Total Original Price: ${formatINR(main.totalOriginalPrice)}`,
        `• Total Savings: ${formatINR(main.totalDiscount)}`,
        `• Total Amount Payable: ${formatINR(main.totalFinalPrice)}`
      );
    }
  }

  if (multi) {
    lines.push(
      "",
      "SUCCESSIVE / MULTIPLE DISCOUNTS",
      `• Original MRP: ${formatINR(multi.mrp)}`,
      `• After 1st Discount (${formatPercentage(multi.firstDiscount)}): ${formatINR(multi.priceAfterFirst)}`,
      `• After 2nd Discount (${formatPercentage(multi.secondDiscount)}): ${formatINR(multi.priceAfterSecond)}`
    );
    if (multi.thirdDiscount > 0) {
      lines.push(
        `• After 3rd Discount (${formatPercentage(multi.thirdDiscount)}): ${formatINR(multi.priceAfterThird)}`
      );
    }
    lines.push(
      `• Final Price: ${formatINR(multi.priceAfterThird)}`,
      `• Total Savings: ${formatINR(multi.totalSavings)}`,
      `• Effective Discount: ${formatPercentage(multi.effectiveDiscountPercentage)}`
    );
  }

  if (gst) {
    lines.push(
      "",
      `GST PRICE BREAKDOWN (${gst.priceType === "exclusive" ? "GST EXCLUSIVE" : "GST INCLUSIVE"})`,
      `• Base Price (Excl. GST): ${formatINR(gst.basePrice)}`,
      `• GST Rate: ${gst.gstRate}%`,
      `• GST Amount: ${formatINR(gst.gstAmount)}`,
      `• Final Price (Incl. GST): ${formatINR(gst.finalPrice)}`
    );
  }

  return lines.join("\n");
}
