export interface SolutionPageData {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  highlights: { title: string; desc: string }[];
  steps: string[];
}

export const SOLUTION_PAGES: Record<string, SolutionPageData> = {
  accounting: {
    slug: "accounting",
    category: "Business Solutions",
    title: "Small Business Accounting Software",
    subtitle: "Simplify books, cash flow, bank reconciliation, and balance sheets.",
    description:
      "Track every rupee coming in and going out with automated ledgers, expense categorization, profit & loss statements, and CA-ready balance sheets.",
    heroImage: "/sites/vyapar/images/Financial-Reports-1-1024x1024.webp",
    highlights: [
      { title: "Automated Daybook & Ledgers", desc: "Every invoice and payment automatically updates party ledgers." },
      { title: "Profit & Loss & Balance Sheet", desc: "Real-time financial health reports ready for your CA." },
      { title: "Bank & Cash Management", desc: "Track cash-in-hand, bank accounts, and cheque statuses effortlessly." },
    ],
    steps: ["Add your business & opening balances", "Record sales, purchases & expenses", "Export P&L, Trial Balance & GST reports"],
  },
  inventory: {
    slug: "inventory",
    category: "Business Solutions",
    title: "Smart Inventory Management Software",
    subtitle: "Track stock levels, batch numbers, expiry dates, and low-stock alerts.",
    description:
      "Never run out of best-selling items or overstock slow movers. Manage godowns, barcodes, MRP-wise pricing, and real-time stock valuation.",
    heroImage: "/sites/vyapar/images/Smart-Inventory-Management-1024x1024.webp",
    highlights: [
      { title: "Batch, Serial & Expiry Tracking", desc: "Ideal for pharma, electronics, FMCG, and retail stores." },
      { title: "Low-Stock Alerts", desc: "Automatic reorder reminders before shelves go empty." },
      { title: "Barcode Generation & Scan", desc: "Print custom barcode labels and bill faster at the counter." },
    ],
    steps: ["Import items via Excel or barcode", "Set min stock & sale/purchase prices", "Track live stock in/out with every bill"],
  },
  invoicing: {
    slug: "invoicing",
    category: "Business Solutions",
    title: "GST & Non-GST Invoicing Software",
    subtitle: "Create professional GST invoices in seconds and share via WhatsApp.",
    description:
      "Choose from 12+ customizable invoice templates with your business logo, UPI QR code, digital signature, and automatic HSN/SAC tax calculation.",
    heroImage: "/sites/vyapar/images/Accurate-GST-Billing-Invoicing-1024x1024.webp",
    highlights: [
      { title: "12+ Professional Themes", desc: "Thermal, A4, A5, and modern color invoice layouts." },
      { title: "UPI QR Code on Bills", desc: "Collect instant payments right from the printed or PDF invoice." },
      { title: "Auto Tax & Discount", desc: "CGST, SGST, IGST, and cess calculated with 100% accuracy." },
    ],
    steps: ["Select customer & add items", "Apply GST/discounts automatically", "Print or share PDF on WhatsApp"],
  },
  "e-invoice": {
    slug: "e-invoice",
    category: "Business Solutions",
    title: "E-Invoice & E-Way Bill Software",
    subtitle: "Generate IRN, QR codes, and e-Way bills in a single click.",
    description:
      "Stay 100% compliant with GSTN e-Invoicing and e-Way bill mandates directly inside Vyapar without switching portals.",
    heroImage: "/sites/vyapar/images/generate-e-invoice.webp",
    highlights: [
      { title: "1-Click IRN Generation", desc: "Direct NIC portal integration for instant IRN & signed QR." },
      { title: "Auto E-Way Bill", desc: "Generate Part-A & Part-B e-Way bills straight from your invoice." },
      { title: "Bulk E-Invoicing", desc: "Process multiple B2B invoices together in seconds." },
    ],
    steps: ["Connect your GSP credentials once", "Create a B2B GST invoice", "Click Generate E-Invoice / E-Way Bill"],
  },
  pos: {
    slug: "pos",
    category: "Business Solutions",
    title: "Fast POS Billing Software",
    subtitle: "Built for high-speed retail counters, supermarkets, and restaurants.",
    description:
      "Handle rush-hour queues with keyboard shortcuts, barcode scanner support, split payments, and instant 2-inch or 3-inch thermal receipts.",
    heroImage: "/sites/vyapar/images/Vyapar-POS-Billing-1024x1024.webp",
    highlights: [
      { title: "Touch & Keyboard Shortcuts", desc: "Bill 3x faster with zero mouse clicks needed." },
      { title: "Split Payment Modes", desc: "Accept Cash + UPI + Card on the same bill." },
      { title: "Hardware Ready", desc: "Plug-and-play with thermal printers, barcode scanners & cash drawers." },
    ],
    steps: ["Connect barcode scanner & thermal printer", "Scan items at the checkout counter", "Print receipt & update stock live"],
  },
  ocr: {
    slug: "ocr",
    category: "Business Solutions",
    title: "OCR Scan-to-Bill Software",
    subtitle: "Scan paper purchase bills and convert them into digital entries.",
    description:
      "Stop typing long supplier bills manually. Snap a photo or upload a PDF purchase invoice and let Vyapar OCR extract items, quantities, and GST.",
    heroImage: "/sites/vyapar/images/vyh-img-accurate-gst-billing-and-invoicing.webp",
    highlights: [
      { title: "99% Accurate Extraction", desc: "Reads supplier GSTIN, HSN codes, rates, and taxes automatically." },
      { title: "Instant Stock Update", desc: "Scanned purchase items immediately add to your inventory." },
      { title: "Saves Hours Daily", desc: "Eliminate manual data entry errors and paperwork." },
    ],
    steps: ["Upload photo or PDF of supplier bill", "Review auto-extracted line items", "Save to update purchases & stock"],
  },
  retail: {
    slug: "retail",
    category: "Industry Solutions",
    title: "Billing Software for Retail Shops",
    subtitle: "Complete billing, stock, and customer loyalty for retail stores.",
    description:
      "Manage fast-moving SKUs, barcode billing, customer credit (khata), and festive discounts effortlessly.",
    heroImage: "/sites/vyapar/images/vyh-img-retailers-and-kirana-stores-scaled.webp",
    highlights: [
      { title: "MRP & Discount Billing", desc: "Handle item-wise and bill-wise offers cleanly." },
      { title: "Customer Khata & Reminders", desc: "Track udhar balances and send polite WhatsApp reminders." },
      { title: "Daily Sales Summary", desc: "Check daily profit and top-selling items from your phone." },
    ],
    steps: ["Add your store catalog", "Start fast POS/barcode billing", "Track daily profit & customer dues"],
  },
  pharmacy: {
    slug: "pharmacy",
    category: "Industry Solutions",
    title: "Pharmacy & Medical Store Billing Software",
    subtitle: "Batch, expiry, and schedule-drug tracking made simple.",
    description:
      "Prevent expired medicine losses with automated expiry alerts, batch-wise stock tracking, and fast patient billing.",
    heroImage: "/sites/vyapar/images/Smart-Inventory-Management-1024x1024.webp",
    highlights: [
      { title: "Batch & Expiry Alerts", desc: "Get notified 30/60/90 days before medicines expire." },
      { title: "Salt & Substitute Search", desc: "Quickly locate medicines by composition or brand name." },
      { title: "Doctor & Patient Records", desc: "Print compliant medical store bills in seconds." },
    ],
    steps: ["Import medicine stock with batch & expiry", "Bill patients with auto-batch selection", "Review near-expiry & reorder reports"],
  },
  grocery: {
    slug: "grocery",
    category: "Industry Solutions",
    title: "Grocery & Kirana Store Billing Software",
    subtitle: "Weighing scale integration, loose items, and fast checkout.",
    description:
      "Handle both packaged MRP goods and loose weight-based items (kg/gm) with barcode stickers and instant thermal receipts.",
    heroImage: "/sites/vyapar/images/Vyapar-POS-Billing-1024x1024.webp",
    highlights: [
      { title: "Loose & Packaged Items", desc: "Supports dual units like Bag/Kg or Box/Piece." },
      { title: "Kirana Khata Management", desc: "Track monthly household credit accounts easily." },
      { title: "Online Grocery Catalog", desc: "Accept local WhatsApp orders from regular customers." },
    ],
    steps: ["Set up units (Kg, gm, pcs, pack)", "Bill with barcode or quick search", "Send monthly statements on WhatsApp"],
  },
  restaurant: {
    slug: "restaurant",
    category: "Industry Solutions",
    title: "Restaurant & Cafe Billing Software",
    subtitle: "Table management, KOT printing, and menu combo billing.",
    description:
      "Speed up dine-in, takeaway, and delivery orders with Kitchen Order Tickets (KOT), table status tracking, and GST-compliant receipts.",
    heroImage: "/sites/vyapar/images/Vyapar-POS-Billing-1024x1024.webp",
    highlights: [
      { title: "Instant KOT Printing", desc: "Send orders straight to the kitchen printer." },
      { title: "Dine-in & Takeaway", desc: "Manage tables, split bills, and parcel charges." },
      { title: "Ingredient Stock Control", desc: "Track raw material consumption and daily margins." },
    ],
    steps: ["Configure menu categories & tax slabs", "Take table or takeaway orders", "Print KOT & final GST bill"],
  },
  jewellery: {
    slug: "jewellery",
    category: "Industry Solutions",
    title: "Jewellery Shop Billing Software",
    subtitle: "Gold/silver weight, making charges, hallmark & 3% GST billing.",
    description:
      "Handle gross/net weight, wastage, making charges, old gold exchange, and hallmark details on elegant jewellery invoices.",
    heroImage: "/sites/vyapar/images/Accurate-GST-Billing-Invoicing-1024x1024.webp",
    highlights: [
      { title: "Weight & Making Charges", desc: "Calculate net weight, purity (22K/18K), and labour charges." },
      { title: "3% GST Compliance", desc: "Accurate tax breakup for jewellery sales and repairs." },
      { title: "Customer Order Book", desc: "Track custom ornaments, advances, and delivery dates." },
    ],
    steps: ["Add items with purity & weight fields", "Include making charges & exchange value", "Generate hallmarked GST invoice"],
  },
  clothing: {
    slug: "clothing",
    category: "Industry Solutions",
    title: "Clothing & Apparel Store Billing Software",
    subtitle: "Size, color, brand variants, and barcode tag printing.",
    description:
      "Organize garments by size (S/M/L/XL), color, and season with fast barcode tagging and easy exchange/return handling.",
    heroImage: "/sites/vyapar/images/Smart-Inventory-Management-1024x1024.webp",
    highlights: [
      { title: "Size & Color Matrix", desc: "Track stock across every size and shade variant." },
      { title: "Hangtag Barcode Printing", desc: "Print custom garment price & barcode labels." },
      { title: "Easy Returns & Credit Notes", desc: "Process size exchanges in seconds." },
    ],
    steps: ["Add apparel items with size/color", "Print barcode tags for racks", "Bill & handle exchanges seamlessly"],
  },
};

export function getSolutionPage(slug: string): SolutionPageData {
  if (SOLUTION_PAGES[slug]) return SOLUTION_PAGES[slug];

  const readable = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    slug,
    category: "Vyapar Platform",
    title: readable,
    subtitle: `Explore ${readable} designed for Indian small & medium businesses.`,
    description: `Simplify your daily business operations with Vyapar's ${readable} — built for speed, GST compliance, offline reliability, and effortless multi-device sync.`,
    heroImage: "/sites/vyapar/images/hero-image-themed.jpg",
    highlights: [
      { title: "100% GST Ready", desc: "Compliant templates, HSN/SAC codes, and automated tax breakup." },
      { title: "Works Online & Offline", desc: "Create and print anytime, with automatic cloud sync." },
      { title: "Instant WhatsApp Sharing", desc: "Share PDFs, reminders, and reports directly with customers." },
    ],
    steps: [
      "Open Vyapar on Mobile or Desktop",
      `Configure ${readable} for your business`,
      "Save, print, or share in one click",
    ],
  };
}
