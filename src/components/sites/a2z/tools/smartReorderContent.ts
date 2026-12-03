export interface ReorderGuideStep {
  num: string;
  phase: string;
  title: string;
  desc: string;
}

export interface ReorderFaqItem {
  q: string;
  a: string;
}

export const REORDER_STEPS: ReorderGuideStep[] = [
  {
    num: "01",
    phase: "Step 1",
    title: "Enter Current Stock & Lead Time",
    desc: "Add your product name (optional), current units on shelf/warehouse, and how many days your supplier takes to deliver an order.",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Add Daily Sales Velocity",
    desc: "Enter your average units sold per day directly, or switch to calculate it from total units sold over a 30-day or custom period.",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "Set Safety Stock & Constraints",
    desc: "Specify your buffer safety stock, desired coverage days (e.g., 30 days), purchase price, and any supplier MOQ or pack-size multiples.",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "Review & Export Order Plan",
    desc: "Click Calculate / Update Recommendation to check stock health, reorder quantity, estimated cost, and download, print, or copy your plan.",
  },
];

export const REORDER_FAQS: ReorderFaqItem[] = [
  {
    q: "What is a Reorder Point and why does it include Safety Stock?",
    a: "Your reorder point is the exact stock level that triggers a new purchase order. It covers the units you expect to sell while waiting for the supplier (Daily Sales × Lead Time) plus a safety stock cushion in case sales spike or delivery is delayed.",
  },
  {
    q: "What is the difference between 'Reorder Now', 'Reorder Soon', and 'Stock Healthy'?",
    a: "'Reorder Now' means your current stock is already at or below your reorder point. 'Reorder Soon' means your stock is above the reorder point but within 7 days of sales of hitting it. 'Stock Healthy' means you have more than 7 days of buffer above your reorder point.",
  },
  {
    q: "How do Minimum Order Quantity (MOQ) and Pack Size work together?",
    a: "If a reorder is needed, the planner first ensures the quantity is at least your supplier's MOQ, and then rounds that number up to the next full pack multiple. For example, if you need 47 units with a pack size of 12, the final recommendation becomes 48 units (4 packs).",
  },
  {
    q: "What happens if a product currently has zero daily sales?",
    a: "When average daily sales are 0, the tool avoids dividing by zero, displays 'No Sales Data' instead of a misleading stock-out countdown, and does not automatically recommend ordering extra stock.",
  },
  {
    q: "Can I use the planner without knowing the purchase price?",
    a: "Yes. Purchase Price Per Unit is optional. If you leave it blank, the tool still calculates your days remaining, reorder point, and recommended order quantity, and displays 'Not provided' for the estimated purchase cost.",
  },
  {
    q: "Is my inventory or supplier pricing data saved anywhere?",
    a: "No. All calculations, clipboard summaries, and PDF downloads run locally in your browser without registration, login, or server storage.",
  },
];
