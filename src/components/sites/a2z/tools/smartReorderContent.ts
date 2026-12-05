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
    title: "Enter Current Stock & Delivery Time",
    desc: "Type how many pieces you have in your shop right now and how many days your supplier takes to deliver.",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Enter Daily Sales",
    desc: "Type how many pieces you usually sell in 1 day so the tool can tell you how many days your stock will last.",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "Add Backup Stock & Buying Price",
    desc: "Optionally add extra backup pieces to keep on hand, how many days the new stock should last (default 14 days), and your buying price per piece.",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "See How Much to Order",
    desc: "Instantly see when to order, how many pieces to buy, and your total order bill—then download PDF, print, or copy.",
  },
];

export const REORDER_FAQS: ReorderFaqItem[] = [
  {
    q: "What is 'Order When Stock Reaches' and 'Extra Backup Stock'?",
    a: "It tells you the stock level at which you should place a new order. It includes the pieces you will sell while waiting for delivery plus any Extra Backup Stock you want to keep in your shop in case sales jump or delivery is late.",
  },
  {
    q: "What is the difference between 'Reorder Now', 'Reorder Soon', and 'Stock Healthy'?",
    a: "'Reorder Now' means your stock is already low enough that you should order today. 'Reorder Soon' means you will need to order within the next 7 days. 'Stock Healthy' means you have plenty of stock for now.",
  },
  {
    q: "What does 'Days of Stock to Buy For' mean?",
    a: "It is how many days you want the new order to last (14 days, or 2 weeks, by default). For example, if you want to buy enough stock for 1 month, enter 30 days.",
  },
  {
    q: "What happens if a product has 0 daily sales?",
    a: "When daily sales are 0, the tool will not suggest ordering extra stock.",
  },
  {
    q: "Can I use this tool without entering the Buying Price?",
    a: "Yes. Buying Price Per Piece is optional. Even if you leave it empty, the tool still tells you how many days your stock will last and how many pieces to order.",
  },
  {
    q: "Is my shop or supplier data saved anywhere?",
    a: "No. Everything runs in your browser—no login is needed and nothing is saved on any server.",
  },
];
