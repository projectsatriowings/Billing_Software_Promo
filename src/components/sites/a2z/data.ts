export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/#overview" },
  { label: "Features", href: "/#features" },
  { label: "Screens", href: "/#screenshots" },
  { label: "Platforms", href: "/#platforms" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
];

export interface SolutionNavLink {
  label: string;
  slug: string;
  icon: string;
  href?: string;
}

export interface SolutionMenuGroup {
  title: string;
  items: SolutionNavLink[];
}

export const SOLUTION_MENU_GROUPS: SolutionMenuGroup[] = [
  {
    title: "Atriowings Tools",
    items: [
      {
        label: "Free Invoice Generator",
        slug: "free-invoice-generator",
        href: "/tools/free-invoice-generator",
        icon: "file-text",
      },
      {
        label: "Barcode & Label Generator",
        slug: "barcode-label-studio",
        href: "/tools/barcode-label-studio",
        icon: "barcode",
      },
      {
        label: "Daily Cash & UPI Reconciliation",
        slug: "daily-cash-upi-reconciliation",
        href: "/tools/daily-cash-upi-reconciliation",
        icon: "wallet",
      },
      {
        label: "Discount & Profit Impact",
        slug: "discount-profit-impact-analyzer",
        href: "/tools/discount-profit-impact-analyzer",
        icon: "trending",
      },
      {
        label: "MRP & Discount Calculator",
        slug: "mrp-discount-calculator",
        href: "/tools/mrp-discount-calculator",
        icon: "percent",
      },
      {
        label: "Smart Reorder Planner",
        slug: "smart-reorder-planner",
        href: "/tools/smart-reorder-planner",
        icon: "layers",
      },
    ],
  },
  {
    title: "Industry Solutions",
    items: [
      { label: "Grocery & Supermarkets", slug: "supermarket", icon: "cart" },
      { label: "Retail Stores", slug: "retail", icon: "store" },
      { label: "Textile & Apparel", slug: "clothing", icon: "shirt" },
      { label: "Wholesale & Distributors", slug: "wholesale", icon: "truck" },
    ],
  },
];

export const TRUST_STRIP_ITEMS = [
  { label: "GST & Non-GST Billing", icon: "receipt" },
  { label: "Staff Permissions & Control", icon: "shield" },
  { label: "Thermal, A4 & A5 Printing", icon: "printer" },
  { label: "Grocery, Retail, Textile & Wholesale", icon: "store" },
];

export const KEY_HIGHLIGHTS = [
  { value: "4 Formats", label: "58mm, 80mm, A4 & A5 Bills" },
  { value: "100% Exact", label: "Zero-Rounding-Error GST Bills" },
];

export interface OverviewTab {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  desc: string;
  points: string[];
  previewTitle: string;
  previewRows: { label: string; value: string }[];
  previewHighlight: string;
  image: string;
  imageAlt: string;
}

export const OVERVIEW_TABS: OverviewTab[] = [
  {
    id: "gst",
    tabLabel: "GST & Non-GST Billing",
    badge: "Tax & Compliance",
    title: "Error-Free GST & Non-GST Bills in Seconds",
    desc: "Switch between GST and non-GST billing per store. Automatically split CGST/SGST for local sales and IGST for out-of-state orders, with built-in HSN/SAC lookup and clean sequential bill numbers.",
    points: [
      "Supports tax-included and tax-added MRP pricing",
      "Item-wise and bill-wise discounts & festive offers",
      "Print 58mm/80mm thermal receipts, A4, A5 & Wholesale A4 PDFs",
    ],
    previewTitle: "GST & Invoice Highlights",
    previewRows: [
      { label: "Local Sales Tax", value: "Auto CGST + SGST Split" },
      { label: "Out-of-State Tax", value: "Auto IGST Calculation" },
      { label: "HSN / SAC Search", value: "Built-in Directory" },
    ],
    previewHighlight: "Clean audit trail with linked Credit Notes for returns",
    image: "/images/a2z/real/tax-invoice-preview.jpeg",
    imageAlt: "Atriowings Billing Software GST Tax Invoice print and download preview",
  },
  {
    id: "inventory",
    tabLabel: "Inventory & Variants",
    badge: "Stock & Textile Control",
    title: "Know Your Exact Stock Across Sizes & Branches",
    desc: "Never lose track of stock across purchases, sales, returns, physical counts, and branch transfers. Track every garment by size, colour, material, and pattern with its own barcode and MRP.",
    points: [
      "Unique barcode, MRP & stock count per size and colour",
      "Add supplier bills in seconds by uploading PDF or photo bills",
      "Track damaged items, supplier returns & replacements cleanly",
    ],
    previewTitle: "Stock & Variant Control",
    previewRows: [
      { label: "Stock Tracking", value: "Sale · Purchase · Return · Transfer" },
      { label: "Apparel Variants", value: "Size · Colour · Material · Pattern" },
      { label: "Barcode Labels", value: "40×20mm to 60×40mm Thermal" },
      { label: "Bulk Import", value: "Excel / CSV Upload & Export" },
    ],
    previewHighlight: "Low-stock alerts before fast-moving items run out",
    image: "/images/a2z/real/product-variants.jpeg",
    imageAlt: "Atriowings Billing Software Product Catalogue and Size-SKU Variants Matrix",
  },
  {
    id: "pos",
    tabLabel: "POS, Checkout & Payments",
    badge: "Faster Counter Checkout",
    title: "Clear Billing Queues Faster with Split Payments",
    desc: "Scan barcodes with a USB scanner, webcam, or your phone camera. Show live cart totals to customers on a counter display and accept split payments across Cash, UPI QR, Card, and customer credit.",
    points: [
      "Instant UPI QR codes (Razorpay, Paytm, PhonePe, or static QR)",
      "Works with card swipe machines & Customer-Facing Displays",
      "Built-in cash change calculator, hold bills & credit tracking",
    ],
    previewTitle: "Checkout & Payment Options",
    previewRows: [
      { label: "Payment Modes", value: "Cash · UPI QR · Card · Split" },
      { label: "Split Bills", value: "Combine Cash + UPI + Card" },
      { label: "Bill Sharing", value: "WhatsApp & SMS Receipts" },
      { label: "Barcode Scanning", value: "USB Scanner · Webcam · Phone App" },
    ],
    previewHighlight: "Live customer display keeps every counter transparent",
    image: "/images/a2z/real/pos-terminal.jpeg",
    imageAlt: "Atriowings Billing Software Counter POS Billing Terminal with Barcode Scanner and Payment Settlement",
  },
  {
    id: "reports",
    tabLabel: "GSTR & Sales Reports",
    badge: "Profit & GST Ready",
    title: "See Daily Profit, Shift Cash & GST Summaries Live",
    desc: "Check today's sales, item-wise profit margins, and peak hours from anywhere. Close cashier shifts with cash-note counting and export CA-ready GSTR-1, GSTR-2B ITC, and GSTR-3B summaries.",
    points: [
      "Separate permissions for Owner, Manager, Cashier, Accountant & Counter",
      "Control which screens and discounts each staff member can access",
      "End-of-day cash drawer matching to prevent counter leakages",
    ],
    previewTitle: "Owner Control & GST Filing",
    previewRows: [
      { label: "GST Filing", value: "GSTR-1 · GSTR-2B ITC · GSTR-3B" },
      { label: "Profit Margin", value: "Item-wise & Bill-wise Profit" },
      { label: "Shift Closing", value: "Cash-in/out & Note Counting" },
      { label: "Data Safety", value: "Automatic Daily Backups" },
    ],
    previewHighlight: "Dedicated views for Store Owners, Managers & Cashiers",
    image: "/images/a2z/real/gst-overview.jpeg",
    imageAlt: "Atriowings Billing Software GST Compliance and Return Summary dashboard",
  },
];

export const WORKFLOW_STEPS = [
  {
    num: "01",
    phase: "Shift Opening",
    title: "Open Cashier Shift",
    desc: "Staff sign in with their own permissions, record opening drawer cash, and start billing immediately.",
    icon: "clock",
  },
  {
    num: "02",
    phase: "Counter Checkout",
    title: "Fast Barcode Billing",
    desc: "Scan items or garment tags, apply offers, show the total on the customer display, and accept Cash, UPI, or Card.",
    icon: "barcode",
  },
  {
    num: "03",
    phase: "Post-Sale & Stock",
    title: "Easy Returns & Stock Entry",
    desc: "Handle partial returns or size exchanges without errors, and add supplier purchase bills in seconds.",
    icon: "refresh",
  },
  {
    num: "04",
    phase: "Day Closing",
    title: "Match Cash & Export GST",
    desc: "Verify cash drawer notes, check today's net profit, and download GSTR-1, 2B, and 3B summaries for your CA.",
    icon: "file-spreadsheet",
  },
];

export type FeatureCategory = "all" | "billing" | "inventory" | "gst";

export interface FeatureItem {
  title: string;
  desc: string;
  icon: string;
  category: Exclude<FeatureCategory, "all">;
}

export const FEATURES: FeatureItem[] = [
  {
    title: "Split Payments & Instant UPI QR",
    desc: "Never turn away a sale—accept Cash, UPI QR, Card, Bank Transfer, Cheque, or Advance balances, even split across two payment modes on one bill.",
    icon: "wallet",
    category: "billing",
  },
  {
    title: "Hassle-Free Returns & Exchanges",
    desc: "Handle partial returns, size swaps, and credit notes cleanly while keeping past bills intact and stock + customer balances automatically updated.",
    icon: "refresh",
    category: "billing",
  },
  {
    title: "Thermal, A4 & Wholesale Print Formats",
    desc: "Print 58mm/80mm counter receipts, A4/A5 retail invoices, or Wholesale A4 bills, with one-click silent printing on Windows Desktop.",
    icon: "printer",
    category: "billing",
  },
  {
    title: "WhatsApp & SMS Bill Sharing",
    desc: "Go paperless or send instant digital copies—share formatted bill summaries and PDFs directly to customers on WhatsApp or SMS.",
    icon: "message",
    category: "billing",
  },
  {
    title: "Card Machine & Customer Display",
    desc: "Connect card swipe terminals and a second Customer-Facing Display at the counter so shoppers see their items, discounts, and UPI QR live.",
    icon: "credit-card",
    category: "billing",
  },
  {
    title: "Barcode Labels & Phone Scanner",
    desc: "Print custom thermal barcode stickers (40×20mm to 60×40mm) and scan items using a USB scanner, webcam, or your Android phone camera.",
    icon: "barcode",
    category: "inventory",
  },
  {
    title: "Size, Colour & Pattern Variants",
    desc: "Built for garment and textile stores—track every piece by size, colour, material, and pattern with its own MRP, cost, barcode, and reorder alert.",
    icon: "shirt",
    category: "inventory",
  },
  {
    title: "Multi-Branch Stock Transfers",
    desc: "Move stock smoothly between godowns and store branches while keeping a clear record of purchases, sales, stock counts, and damaged items.",
    icon: "layers",
    category: "inventory",
  },
  {
    title: "Scan Supplier Bills to Stock",
    desc: "Skip hours of manual data entry—upload supplier PDF or photo bills to extract line items, verify rates, add stock, and export to Excel.",
    icon: "file-text",
    category: "inventory",
  },
  {
    title: "Tailoring & Job Works",
    desc: "Save customer measurements, track alteration or stitching due dates, and manage worker job works right alongside regular counter sales.",
    icon: "sparkles",
    category: "inventory",
  },
  {
    title: "GST & Non-GST Billing Flexibility",
    desc: "Bill with or without GST as needed. Automatically calculates CGST/SGST or IGST with zero rounding errors, HSN/SAC search, and item/bill discounts.",
    icon: "percent",
    category: "gst",
  },
  {
    title: "Ready-to-File GSTR-1, 2B & 3B",
    desc: "Save hours at month-end—generate GSTR-1 sales registers, match purchase ITC against GSTR-2B, and export GSTR-3B summaries for your CA.",
    icon: "file-spreadsheet",
    category: "gst",
  },
  {
    title: "Cashier Shifts & Day Closing",
    desc: "Eliminate end-of-day cash mismatches by tracking opening float, cash-in/out, cash refunds, and note-by-note drawer counting per shift.",
    icon: "clock",
    category: "gst",
  },
  {
    title: "Staff Permissions & Access Control",
    desc: "Protect your margins and data—give Owners, Managers, Cashiers, Accountants, and Counter staff access only to the screens and branches they need.",
    icon: "shield",
    category: "gst",
  },
  {
    title: "Customer Credit, Dues & Loyalty",
    desc: "Grow repeat business with loyalty points, advance wallets, B2B credit limits, and clear tracking of pending customer and supplier payments.",
    icon: "award",
    category: "gst",
  },
];

export interface ScreenshotItem {
  id: string;
  label: string;
  badge: string;
  title: string;
  desc: string;
  urlLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const SCREENSHOT_SHOWCASE: ScreenshotItem[] = [
  {
    id: "pos",
    label: "Counter POS",
    badge: "Live Counter Checkout",
    title: "Billing Terminal & Split Payment Checkout",
    desc: "Scan barcodes via hardware scanner, camera, or Phone-as-Scanner bridge, apply quick item/bill discounts, handle exchanges or hold bills, and settle via Cash, UPI, Card, or Split tender.",
    urlLabel: "billing.atriowings.in/pos",
    image: "/images/a2z/real/pos-terminal.jpeg",
    imageAlt: "Atriowings Billing Software live POS Billing Terminal with Barcode Scanner and Cash/UPI/Card settlement",
    highlights: [
      "Open Camera & Phone as Scanner built-in",
      "Return, Hold, Non-Inventory & Late Sale buttons",
      "Instant cash tender & change calculator",
    ],
  },
  {
    id: "variants",
    label: "Variant Matrix",
    badge: "Apparel & Catalogue",
    title: "Product Catalogue & Size Variant Matrix",
    desc: "Manage every item with HSN/SAC codes, expandable Size/SKU/Barcode variant rows, cost and selling price tracking, bulk barcode label printing, and supplier invoice import.",
    urlLabel: "billing.atriowings.in/products",
    image: "/images/a2z/real/product-variants.jpeg",
    imageAlt: "Atriowings Billing Software Product Catalogue showing expandable Variants Matrix with Size, SKU, and Barcode",
    highlights: [
      "Expandable per-item Size & SKU matrix",
      "Bulk Print Labels & Import from Supplier Invoice",
      "Direct barcode & Excel catalog import",
    ],
  },
  {
    id: "inventory-hub",
    label: "Inventory Hub",
    badge: "Live Stock Control",
    title: "Inventory Hub & Stock Movement Ledger",
    desc: "Monitor real-time portfolio valuation, in-stock, low-stock, and out-of-stock alerts across branches, with dedicated tabs for stock movement, physical counts, damaged stock, and supplier returns.",
    urlLabel: "billing.atriowings.in/inventory",
    image: "/images/a2z/real/inventory-hub.jpeg",
    imageAlt: "Atriowings Billing Software Inventory Hub with live portfolio valuation and restock status",
    highlights: [
      "Live valuation & multi-branch stock filter",
      "Replenishment alerts & physical stock counts",
      "Damaged stock, supplier returns & replacements",
    ],
  },
  {
    id: "invoice",
    label: "Tax Invoice Print",
    badge: "Invoicing & Formats",
    title: "GST Tax Invoice Print & PDF Download",
    desc: "Generate clean, compliant Tax Invoices with HSN/SAC breakup, CGST & SGST summary, amount in words, and one-click A4 print or PDF download.",
    urlLabel: "billing.atriowings.in/invoices/preview",
    image: "/images/a2z/real/tax-invoice-preview.jpeg",
    imageAlt: "Atriowings Billing Software Tax Invoice preview modal with Print A4 Invoice and Download Invoice",
    highlights: [
      "HSN code & CGST/SGST tax summary table",
      "Print A4 Invoice & Download PDF in one click",
      "Supports 58mm/80mm thermal, A4 & A5 formats",
    ],
  },
  {
    id: "dashboard",
    label: "Sales Analytics",
    badge: "Owner Dashboard",
    title: "Today's Retail Sales Overview & Profit Tracking",
    desc: "Track daily revenue, bill count, average bill value, gross profit margin, hourly peak sales trends, payment mode split, and active billing counters in real time.",
    urlLabel: "billing.atriowings.in/dashboard",
    image: "/images/a2z/real/sales-dashboard.jpeg",
    imageAlt: "Atriowings Billing Software Retail Sales Overview dashboard with hourly sales chart and payment donut",
    highlights: [
      "Live hourly Bills, Sales & Profit trend chart",
      "Collection breakdown by Cash, UPI & Card",
      "Per-counter status & reconciliation alerts",
    ],
  },
  {
    id: "supermarket-catalogue",
    label: "Supermarket Catalogue",
    badge: "Grocery & FMCG",
    title: "Supermarket Product Catalogue & Barcode Labels",
    desc: "Organize Grocery, Snacks, Personal Care, and Beverages by branch with SKU codes, HSN/SAC, selling and purchase prices, GST rates, and instant thermal barcode labels.",
    urlLabel: "billing.atriowings.in/supermarket-catalogue",
    image: "/images/a2z/real/supermarket-catalogue.jpeg",
    imageAlt: "Atriowings Billing Software Supermarket Product Catalogue with grocery categories, GST rates, and barcode labels",
    highlights: [
      "Category filters for Grocery, Snacks & Personal Care",
      "Per-item HSN/SAC, GST rate & barcode label preview",
      "Import Products & Convert Supplier Invoice to Excel",
    ],
  },
  {
    id: "supermarket-offers",
    label: "Discounts & Offers",
    badge: "Supermarket Promotions",
    title: "BOGO, Active Offers & Branch Promotions",
    desc: "Create and schedule Buy-2-Get-1-Free (BOGO) and percentage discount campaigns across branches and billing counters with live Active, Scheduled, and Expired tracking.",
    urlLabel: "billing.atriowings.in/promotions",
    image: "/images/a2z/real/supermarket-offers.jpeg",
    imageAlt: "Atriowings Billing Software Discounts and Offers dashboard showing BOGO promotion rules",
    highlights: [
      "BOGO & item-level offer rules across branches",
      "Active, Scheduled, Expired & Draft campaign views",
      "One-click pause, duplicate, and report tracking",
    ],
  },
  {
    id: "gst-overview",
    label: "GST Compliance",
    badge: "GST Filing & ITC",
    title: "GST Compliance & Return Summary",
    desc: "Monitor Outward Taxable sales, Output GST, Purchase & Expense GST, Potential ITC, and GSTR-2B differences in one live compliance view before filing.",
    urlLabel: "billing.atriowings.in/gst-overview",
    image: "/images/a2z/real/gst-overview.jpeg",
    imageAlt: "Atriowings Billing Software GST Compliance and Filing Overview showing Output GST and ITC",
    highlights: [
      "Estimated Net GST Payable calculation formula",
      "Reviewed Eligible ITC & GSTR-2B mismatch checks",
      "Guided 3-step Outward, Inward & Return workflow",
    ],
  },
  {
    id: "gstr-3b",
    label: "GSTR-3B Filing",
    badge: "Monthly Return",
    title: "GSTR-3B Preparation & JSON / CSV Export",
    desc: "Review Table 3.1 outward supplies and Table 4 eligible ITC with IGST, CGST, and SGST payable breakdowns, then lock and export JSON/CSV for filing.",
    urlLabel: "billing.atriowings.in/gst-3b",
    image: "/images/a2z/real/gstr-3b-filing.jpeg",
    imageAlt: "Atriowings Billing Software GSTR-3B Filing summary with IGST, CGST, and SGST payable breakdown",
    highlights: [
      "IGST, CGST & SGST payable summary cards",
      "Table 3.1 outward & reverse-charge breakdown",
      "Mark Reviewed & Lock with JSON / CSV export",
    ],
  },
  {
    id: "wholesale",
    label: "Wholesale Billing",
    badge: "B2B & Distributors",
    title: "Bulk Wholesale Invoicing & Party Credit",
    desc: "Create B2B wholesale GST invoices with party GSTIN, bulk rate tiers, credit limit tracking, and Wholesale A4 PDF layouts for distributors and traders.",
    urlLabel: "billing.atriowings.in/wholesale",
    image: "/images/a2z/real/wholesale-billing.jpeg",
    imageAlt: "Atriowings Billing Software Wholesale Billing screen with bulk pricing and B2B party invoicing",
    highlights: [
      "B2B party GSTIN, credit limits & due tracking",
      "Bulk quantity pricing & Wholesale A4 invoice print",
      "Multi-invoice payment allocation & ledger statements",
    ],
  },
];

export const PLATFORMS = [
  {
    title: "Web Application",
    subtitle: "Any Modern Browser",
    desc: "Manage billing, stock, and profit reports from any counter PC, laptop, or back-office browser with live multi-branch sync.",
    icon: "monitor-smartphone",
    image: "/images/a2z/real/sales-dashboard.jpeg",
    imageAlt: "Atriowings Billing Software Web Application Retail Sales Dashboard",
    isPortrait: false,
  },
  {
    title: "Windows Desktop",
    subtitle: "Dedicated Windows App",
    desc: "Fast Windows counter app with one-click silent thermal receipt printing and instant PDF sharing on WhatsApp.",
    icon: "monitor",
    image: "/images/a2z/real/desktop-app.jpeg",
    imageAlt: "Atriowings Billing Software Windows Desktop application running the Billing Terminal",
    isPortrait: false,
  },
  {
    title: "Mobile App & Scanner",
    subtitle: "Android App + Camera Bridge",
    desc: "Bill on the move with the Android app or use your phone camera as a wireless barcode scanner for your POS counter.",
    icon: "smartphone",
    image: "/images/a2z/real/mobile-scanner.jpeg",
    imageAlt: "Atriowings Billing Software Mobile App with Live Camera Barcode Scanner and Phone as Scanner bridge",
    isPortrait: true,
  },
];

export const BUSINESS_TYPES = [
  {
    title: "Grocery & Supermarkets",
    slug: "supermarket",
    desc: "Speed through rush-hour queues with barcode scanning, BOGO & festive offers, customer displays, and multi-branch stock transfers.",
    icon: "cart",
  },
  {
    title: "Retail Stores",
    slug: "retail",
    desc: "Fast GST & non-GST billing, split Cash/UPI/Card payments, customer credit & loyalty, and accurate daily shift closing.",
    icon: "store",
  },
  {
    title: "Textile & Apparel",
    slug: "clothing",
    desc: "Track size, colour, material, and pattern variants, inward size-ratio packs, print thermal hangtags, and handle instant size exchanges.",
    icon: "shirt",
  },
  {
    title: "Wholesale & Distributors",
    slug: "wholesale",
    desc: "Generate B2B GST invoices, manage party credit limits and pending dues, apply bulk pricing, and print Wholesale A4 bills.",
    icon: "truck",
  },
];

export const FAQS = [
  {
    q: "What is Atriowings Billing Software?",
    a: "Atriowings Billing Software is an all-in-one POS, inventory, and GST billing system built for grocery & supermarkets, retail stores, textile & apparel shops, and wholesale distributors.",
  },
  {
    q: "Does Atriowings Billing Software support both GST and Non-GST billing?",
    a: "Yes. You can turn GST on or off for each store. When GST is on, it automatically splits CGST/SGST for local sales and IGST for out-of-state sales with zero rounding errors, supporting both tax-included and tax-added pricing.",
  },
  {
    q: "Which devices can I run Atriowings Billing Software on?",
    a: "It works on any modern web browser, as a dedicated Windows Desktop app with silent thermal receipt printing, and as an Android Mobile App (which can also act as a wireless barcode scanner).",
  },
  {
    q: "Do my counters and branches stay synced in real time?",
    a: "Yes. All your billing counters, branches, and devices connect to one live central database, so stock counts, customer credit balances, and sales reports update instantly everywhere.",
  },
  {
    q: "How are returns, size exchanges, and apparel variants handled?",
    a: "Past bills stay clean for accounting while partial or full returns issue linked credit notes, and size exchanges update stock, tax, and customer balances in one step. Garment stores can track every size, colour, and pattern with its own barcode.",
  },
  {
    q: "What GST reports and bill print formats are included?",
    a: "Built-in reports cover GSTR-1 (including credit/debit notes), GSTR-2B purchase ITC matching, and GSTR-3B summaries. Print formats include 58mm/80mm thermal receipts, A4, A5, Wholesale A4, PDFs, and thermal barcode labels.",
  },
  {
    q: "Can we share bills on WhatsApp and SMS?",
    a: "Yes. Share formatted bill summaries and PDFs via WhatsApp directly from the counter, or connect SMS gateways such as MSG91, Fast2SMS, SMSLocal, or Twilio.",
  },
  {
    q: "How do staff permissions and data backups work?",
    a: "Assign Owner, Manager, Cashier, Accountant, or Counter permissions so staff only see the branches, discounts, and reports you allow. Automatic daily backups keep your business records safe.",
  },
];

export interface PromoBannerItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetHref: string;
  image: string;
  imageAlt: string;
}

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: "banner-1",
    badge: "Limited Demo Offer",
    title: "See Atriowings Billing Software Live for Your Store",
    subtitle: "Get a personalized walkthrough for your grocery, retail, textile, or wholesale counter.",
    ctaLabel: "Request Free Demo",
    targetHref: "/#overview",
    image: "/images/a2z/banners/promo-banner-1.jpg",
    imageAlt: "Atriowings Billing Software Smart GST Billing and POS Software promo banner",
  },
  {
    id: "banner-2",
    badge: "All-in-One POS",
    title: "Fast GST Invoicing, Stock & Multi-Store POS",
    subtitle: "Book a guided walkthrough with barcode scanning, thermal print, and live sync.",
    ctaLabel: "Book Walkthrough",
    targetHref: "/#screenshots",
    image: "/images/a2z/banners/promo-banner-2.jpg",
    imageAlt: "Atriowings Billing Software All-in-One Billing and Inventory promo banner",
  },
];

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const ATRIOWINGS_TOOLS_LINKS: FooterLink[] = [
  {
    label: "Discount & Profit Impact Analyzer",
    href: "/tools/discount-profit-impact-analyzer",
  },
  {
    label: "Daily Cash & UPI Reconciliation",
    href: "/tools/daily-cash-upi-reconciliation",
  },
  {
    label: "Smart Reorder Planner",
    href: "/tools/smart-reorder-planner",
  },
  {
    label: "Barcode & Product Label Studio",
    href: "/tools/barcode-label-studio",
  },
  {
    label: "MRP & Discount Calculator",
    href: "/tools/mrp-discount-calculator",
  },
  {
    label: "Free Invoice Generator",
    href: "/tools/free-invoice-generator",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/#overview" },
      { label: "Daily Workflow", href: "/#workflow" },
      { label: "All Features", href: "/#features" },
      { label: "Product Screens", href: "/#screenshots" },
      { label: "Platforms", href: "/#platforms" },
      { label: "Plans & Pricing", href: "/pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Industry Solutions",
    links: [
      { label: "Grocery & Supermarkets", href: "/solutions/supermarket" },
      { label: "Retail Stores", href: "/solutions/retail" },
      { label: "Textile & Apparel", href: "/solutions/clothing" },
      { label: "Wholesale & Distributors", href: "/solutions/wholesale" },
      { label: "Contact Our Team", href: "/company/contact-us" },
      { label: "Partner With Us", href: "/partner" },
    ],
  },
  {
    title: "Atriowings Tools",
    links: ATRIOWINGS_TOOLS_LINKS,
  },
];
