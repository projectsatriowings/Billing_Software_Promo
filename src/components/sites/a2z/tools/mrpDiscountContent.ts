export interface MrpQuickExample {
  mrp: string;
  discount: string;
  label: string;
}

export interface MrpExampleRow {
  scenario: string;
  inputs: string;
  result: string;
}

export interface MrpGuideStep {
  num: string;
  phase: string;
  title: string;
  desc: string;
}

export interface MrpFaqItem {
  q: string;
  a: string;
}

export const MRP_QUICK_EXAMPLES: MrpQuickExample[] = [
  { mrp: "500", discount: "10", label: "₹500 with 10% discount" },
  { mrp: "1000", discount: "20", label: "₹1,000 with 20% discount" },
  { mrp: "2500", discount: "15", label: "₹2,500 with 15% discount" },
  { mrp: "5000", discount: "25", label: "₹5,000 with 25% discount" },
  { mrp: "10000", discount: "30", label: "₹10,000 with 30% discount" },
];

export const MRP_EXAMPLE_ROWS: MrpExampleRow[] = [
  {
    scenario: "Standard MRP Discount",
    inputs: "MRP ₹1,000 · Discount 20% · Qty 1",
    result: "Discount ₹200 · Final Price ₹800 · Savings ₹200",
  },
  {
    scenario: "Multi-Unit Purchase",
    inputs: "MRP ₹500 · Discount 10% · Qty 5",
    result: "₹450/unit · Original ₹2,500 · Savings ₹250 · Payable ₹2,250",
  },
  {
    scenario: "Reverse Discount %",
    inputs: "Original ₹1,000 · Selling Price ₹750",
    result: "Discount ₹250 · Discount Percentage 25%",
  },
  {
    scenario: "Successive Discounts",
    inputs: "MRP ₹1,000 · 20% then 10% off",
    result: "₹800 after 1st · ₹720 final · 28% effective discount",
  },
  {
    scenario: "GST Exclusive Breakdown",
    inputs: "Base Price ₹1,000 · GST 18%",
    result: "Base ₹1,000 · GST ₹180 · Final Price ₹1,180",
  },
  {
    scenario: "GST Inclusive Breakdown",
    inputs: "Inclusive Price ₹1,180 · GST 18%",
    result: "Base ₹1,000 · GST ₹180 · Final Price ₹1,180",
  },
];

export const MRP_STEPS: MrpGuideStep[] = [
  {
    num: "01",
    phase: "Step 1",
    title: "Select Calculation Mode",
    desc: "Choose 'Final Price from MRP' to discount an item, or 'Discount % from Prices' to find the discount percentage offered.",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Enter Price, Discount & Qty",
    desc: "Type your MRP, discount percentage (or selling price), and quantity—or click a quick example preset.",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "Check Multiple Discounts & GST",
    desc: "Optionally use the Successive Discount calculator (e.g. 20% + 10%) or the GST Inclusive/Exclusive price breakdown.",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "Copy, Print, or Download PDF",
    desc: "Review customer savings and total payable, then copy, print, or save a PDF summary for billing.",
  },
];

export const MRP_FAQS: MrpFaqItem[] = [
  {
    q: "Why does 20% followed by 10% discount equal 28% instead of 30%?",
    a: "Successive discounts apply one after the other on the reduced price, not on the original MRP. On ₹1,000, the first 20% discount drops the price to ₹800, and the second 10% discount takes 10% off ₹800 (₹80), leaving ₹720—an effective combined discount of 28% (₹280 saved).",
  },
  {
    q: "How is GST calculated differently for GST-Inclusive vs. GST-Exclusive prices?",
    a: "For a GST-exclusive price (₹1,000 + 18% GST), GST is added on top: ₹1,000 + ₹180 = ₹1,180. For a GST-inclusive price (₹1,180 at 18% GST), the base price is extracted by dividing by 1.18: ₹1,180 ÷ 1.18 = ₹1,000 base price and ₹180 GST.",
  },
  {
    q: "Can I find the discount percentage if I only know the MRP and final selling price?",
    a: "Yes. Switch to 'Discount % from Prices', enter the original MRP (e.g. ₹1,000) and the actual selling price (e.g. ₹750), and the calculator shows both the rupee savings (₹250) and exact discount percentage (25%).",
  },
  {
    q: "Does the GST breakdown double-apply quantity from the main MRP calculator?",
    a: "No. The GST Breakdown Calculator works independently on the price you enter in that section so quantity from the main calculator is never accidentally multiplied twice.",
  },
  {
    q: "Can I use decimal prices and fractional discount percentages?",
    a: "Yes. Both prices and discount percentages accept decimal inputs (such as ₹499.50 or 12.5% discount) and round currency outputs cleanly to two decimal places.",
  },
  {
    q: "Is any pricing data sent to a server?",
    a: "No. All MRP, discount, multiple-discount, and GST calculations run locally in your browser without login or server storage.",
  },
];
