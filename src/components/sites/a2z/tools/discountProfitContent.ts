export interface ToolStep {
  num: string;
  phase: string;
  title: string;
  desc: string;
}

export interface FormulaItem {
  title: string;
  formula: string;
  explanation: string;
  example: string;
}

export interface ToolFaqItem {
  q: string;
  a: string;
}

export const HOW_TO_USE_STEPS: ToolStep[] = [
  {
    num: "01",
    phase: "Step 1",
    title: "Enter Product & Purchase Cost",
    desc: "Add an optional product name (such as Cotton Shirt) and enter your per-unit purchase cost in rupees.",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Set Selling Price & Discount %",
    desc: "Enter your regular selling price before discount and the discount percentage (0% to 100%) you plan to offer.",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "Add Quantity (Optional)",
    desc: "Leave quantity as 1 for per-unit analysis, or enter your batch/order quantity to see total profit and total discount impact.",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "Review & Export Impact",
    desc: "Click Calculate Profit Impact to inspect margins, break-even limits, 5%–25% comparisons, and download or print a PDF summary.",
  },
];

export const FORMULA_EXPLANATIONS: FormulaItem[] = [
  {
    title: "Discount Amount & Final Selling Price",
    formula: "Final Price = Original Price − (Original Price × Discount % ÷ 100)",
    explanation:
      "Shows the exact rupee reduction per unit and the net price your customer pays after the discount is applied.",
    example: "On a ₹1,000 item with a 20% discount: ₹1,000 − ₹200 = ₹800 final selling price.",
  },
  {
    title: "Profit Per Unit After Discount",
    formula: "Profit After Discount = Final Selling Price − Purchase Cost",
    explanation:
      "Measures the actual rupee profit you keep on each unit sold after deducting your purchase cost from the discounted price.",
    example: "With ₹800 final price and ₹600 purchase cost: ₹800 − ₹600 = ₹200 profit per unit.",
  },
  {
    title: "Profit Margin vs. Markup",
    formula: "Margin % = (Profit ÷ Selling Price) × 100  |  Markup % = (Profit ÷ Purchase Cost) × 100",
    explanation:
      "Profit margin expresses profit as a share of the selling price, while markup expresses profit as a percentage added over your purchase cost.",
    example: "₹200 profit on ₹800 selling price = 25% margin, while ₹200 over ₹600 cost = 33.33% markup.",
  },
  {
    title: "Maximum Discount Without Loss",
    formula: "Max Discount % = ((Original Price − Purchase Cost) ÷ Original Price) × 100",
    explanation:
      "Identifies the break-even discount ceiling. Offering a discount higher than this percentage drops your selling price below purchase cost.",
    example: "For ₹600 cost and ₹1,000 price: ((1,000 − 600) ÷ 1,000) × 100 = 40% maximum discount.",
  },
];

export const TOOL_FAQS: ToolFaqItem[] = [
  {
    q: "What is the difference between profit margin and markup?",
    a: "Profit margin is your profit divided by the selling price, whereas markup is your profit divided by the purchase cost. For example, buying an item at ₹600 and selling it at ₹1,000 gives ₹400 profit—that is a 40% profit margin (400 ÷ 1,000) and a 66.67% markup (400 ÷ 600).",
  },
  {
    q: "Why does a 20% discount reduce my profit by 50%?",
    a: "A discount is calculated on the full selling price, not just on your profit. When your original profit is ₹400 on a ₹1,000 item and you give a 20% discount (₹200), that entire ₹200 reduction comes directly out of your ₹400 profit—cutting your profit in half (50%).",
  },
  {
    q: "What does 'Maximum Discount Without Loss' mean?",
    a: "It is the highest discount percentage you can offer before your discounted selling price falls below your purchase cost. At that exact percentage, your profit is ₹0 (break-even). Any higher discount results in a loss on every unit sold.",
  },
  {
    q: "What happens if my purchase cost is already higher than the selling price?",
    a: "The analyzer detects that the item is already being sold at a loss before any discount is applied, sets the safe maximum discount to 0%, and clearly marks the result as a Loss so you never misread a negative margin as profitable.",
  },
  {
    q: "What happens if I apply a 100% discount or enter a ₹0 selling price?",
    a: "When the final selling price becomes ₹0, profit margin cannot be computed by dividing by zero. The calculator handles this safely and displays 'Not Applicable' instead of an error or invalid number.",
  },
  {
    q: "Is any of my pricing or business data stored on a server?",
    a: "No. All calculations, comparisons, clipboard copies, and PDF report exports run completely locally in your browser without registration, login, or server storage.",
  },
];
