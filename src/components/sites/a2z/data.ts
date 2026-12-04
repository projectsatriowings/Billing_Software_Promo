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
        label: "Amount to Words Converter",
        slug: "amount-to-words-converter",
        href: "/tools/amount-to-words-converter",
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
      { label: "Retail Stores", slug: "retail", icon: "store" },
      { label: "Supermarkets & Chains", slug: "supermarket", icon: "cart" },
      { label: "Textile & Apparel", slug: "clothing", icon: "shirt" },
    ],
  },
];

export const TRUST_STRIP_ITEMS = [
  { label: "GST & Non-GST Billing", icon: "receipt" },
  { label: "Role-Based Access Control", icon: "shield" },
  { label: "Thermal, A4 & A5 Printing", icon: "printer" },
  { label: "Multi-Branch & Wholesale Ready", icon: "store" },
];

export const KEY_HIGHLIGHTS = [
  { value: "4 Formats", label: "58mm, 80mm, A4 & A5 Bills" },
  { value: "Paise-Exact", label: "Integer GST & Ledger Math" },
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
    title: "Accurate GST & Non-GST Invoicing",
    desc: "Enable or disable GST per store configuration. Calculate CGST/SGST for intra-state sales and IGST for inter-state sales with HSN/SAC lookup and automated sequential bill numbering.",
    points: [
      "Tax-inclusive and tax-exclusive pricing modes",
      "Line-level and bill-level discounts & promotions",
      "58mm/80mm thermal receipts, A4, A5 & Wholesale A4 PDFs",
    ],
    previewTitle: "Tax & Invoice Engine (IN-GST-1.0)",
    previewRows: [
      { label: "Intra-State Tax", value: "CGST + SGST Split" },
      { label: "Inter-State Tax", value: "IGST Calculation" },
      { label: "HSN / SAC Search", value: "Built-in Local Directory" },
    ],
    previewHighlight: "Immutable invoices with linked Credit Notes for returns",
    image: "/images/a2z/real/tax-invoice-preview.jpeg",
    imageAlt: "Atriowings Billing Software GST Tax Invoice print and download preview",
  },
  {
    id: "inventory",
    tabLabel: "Inventory & Variants",
    badge: "Stock & Textile Control",
    title: "Real-Time Stock Ledger & Variant Matrix",
    desc: "Track every stock movement across purchases, sales, returns, physical stock counts, and inter-branch transfers. Built with full size, colour, material, and pattern variants for apparel stores.",
    points: [
      "Per-variant SKU, EAN-13/custom barcode, MRP & stock",
      "Size-ratio purchase inwarding & OCR supplier bill converter",
      "Damaged stock tracking, supplier returns & replacements",
    ],
    previewTitle: "Inventory & Variant Ledger",
    previewRows: [
      { label: "Stock Movements", value: "Sale · Purchase · Return · Transfer" },
      { label: "Variant Matrix", value: "Size · Colour · Material · Pattern" },
      { label: "Barcode Labels", value: "40×20mm to 60×40mm Thermal" },
      { label: "Bulk Operations", value: "Excel / CSV Import & Export" },
    ],
    previewHighlight: "Auto out-of-stock deactivation & reorder alerts",
    image: "/images/a2z/real/product-variants.jpeg",
    imageAlt: "Atriowings Billing Software Product Catalogue and Size-SKU Variants Matrix",
  },
  {
    id: "pos",
    tabLabel: "POS, Checkout & Payments",
    badge: "Checkout & Receivables",
    title: "Fast Counter POS & Split Payment Billing",
    desc: "Speed up counter checkout with barcode scanning, Customer-Facing Display (CFD) sync, late-sale entry, and split payments across Cash, UPI QR, Card terminals, and customer credit.",
    points: [
      "Dynamic/static UPI QR (Razorpay, Paytm, PhonePe, manual)",
      "Card terminal adapters & Customer-Facing Display bridge",
      "Cash tender calculator, hold bills & customer credit",
    ],
    previewTitle: "Checkout & Payment Modes",
    previewRows: [
      { label: "Payment Modes", value: "Cash · UPI QR · Card · Split" },
      { label: "Split Tenders", value: "Multi-mode per invoice" },
      { label: "Customer Sharing", value: "WhatsApp Click-to-Chat & SMS" },
      { label: "Scanner Support", value: "USB Barcode · Camera · Phone Bridge" },
    ],
    previewHighlight: "Live Customer-Facing Display sync per billing counter",
    image: "/images/a2z/real/pos-terminal.jpeg",
    imageAlt: "Atriowings Billing Software Counter POS Billing Terminal with Barcode Scanner and Payment Settlement",
  },
  {
    id: "reports",
    tabLabel: "GSTR & Sales Reports",
    badge: "Analytics & Control",
    title: "Sales Overview, GSTR Reporting & Shift Control",
    desc: "Keep every counter accountable with live hourly sales tracking, item and bill profit margins, shift open/close cash reconciliation, and built-in GSTR-1, GSTR-2B ITC, and GSTR-3B reports.",
    points: [
      "5 roles (Owner, Manager, Cashier, Accountant, Counter)",
      "Per-role module toggles & branch-scoped permissions",
      "Denomination variance & cash refund shift reconciliation",
    ],
    previewTitle: "Compliance & Store Control",
    previewRows: [
      { label: "GST Returns", value: "GSTR-1 · GSTR-2B ITC · GSTR-3B" },
      { label: "Profit Tracking", value: "Item-wise & Bill-wise Margins" },
      { label: "Shift Closing", value: "Cash-in/out & Denomination Check" },
      { label: "Database", value: "PostgreSQL with CLI Backup/Restore" },
    ],
    previewHighlight: "Role-based dashboards for Owner, Manager & Cashier",
    image: "/images/a2z/real/gst-overview.jpeg",
    imageAlt: "Atriowings Billing Software GST Compliance and Return Summary dashboard",
  },
];

export const WORKFLOW_STEPS = [
  {
    num: "01",
    phase: "Shift Opening",
    title: "Open Cashier Shift",
    desc: "Staff sign in with role-based permissions, record opening counter cash, and load branch-scoped inventory.",
    icon: "clock",
  },
  {
    num: "02",
    phase: "Counter Checkout",
    title: "POS & Barcode Billing",
    desc: "Scan item or variant barcodes, apply discounts, sync the Customer-Facing Display, and accept split Cash/UPI/Card.",
    icon: "barcode",
  },
  {
    num: "03",
    phase: "Post-Sale & Stock",
    title: "Returns, Credit & Inwarding",
    desc: "Issue credit notes for partial/full returns, process atomic exchanges, and inward supplier bills via OCR or Excel.",
    icon: "refresh",
  },
  {
    num: "04",
    phase: "Day Closing",
    title: "Reconcile & Export GSTR",
    desc: "Verify cash denominations, review branch sales and profit margins, and prepare GSTR-1, 2B, and 3B reports.",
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
    title: "Multiple Payment Modes & UPI QR",
    desc: "Accept Cash, UPI, Card, Bank Transfer, Cheque, and Advance wallet payments, including split tenders and Razorpay, Paytm, PhonePe, or manual UPI QR.",
    icon: "wallet",
    category: "billing",
  },
  {
    title: "Returns, Exchanges & Credit Notes",
    desc: "Keep issued invoices immutable while handling partial or full returns via linked credit notes and atomic exchanges that update stock and dues.",
    icon: "refresh",
    category: "billing",
  },
  {
    title: "Thermal, A4 & A5 Print Formats",
    desc: "Print 58mm/80mm thermal receipts, A4, A5, and Wholesale A4 invoices, plus server-generated PDFs and silent Windows Desktop printing.",
    icon: "printer",
    category: "billing",
  },
  {
    title: "WhatsApp & SMS Bill Sharing",
    desc: "Share formatted bill summaries via WhatsApp click-to-chat (with PDF reveal on Windows Desktop) and SMS gateways.",
    icon: "message",
    category: "billing",
  },
  {
    title: "Card Terminal & Customer Display",
    desc: "Supports POS card terminal adapters and a live Customer-Facing Display (CFD) showing cart items, totals, and UPI QR at the counter.",
    icon: "credit-card",
    category: "billing",
  },
  {
    title: "Barcode Generator & Scanner",
    desc: "Generate EAN-13 or custom barcodes, print thermal labels (40×20mm to 60×40mm), and scan via hardware scanners or mobile camera bridge.",
    icon: "barcode",
    category: "inventory",
  },
  {
    title: "Size, Colour & Pattern Variants",
    desc: "Full textile and apparel variant matrix with per-variant SKU, barcode, MRP, cost, selling price, stock, and reorder levels.",
    icon: "shirt",
    category: "inventory",
  },
  {
    title: "Inter-Branch Stock Transfers",
    desc: "Track stock ledger movements across purchases, sales, returns, physical stock counts, damaged stock, and inter-branch transfers.",
    icon: "layers",
    category: "inventory",
  },
  {
    title: "OCR Supplier Invoice Converter",
    desc: "Upload supplier PDF or image bills to extract line items via OCR and AI matching, review corrections, inward stock, and export to Excel.",
    icon: "file-text",
    category: "inventory",
  },
  {
    title: "Tailoring & Job Works",
    desc: "Record customer measurements, manage tailoring orders, and track worker job works alongside regular retail billing.",
    icon: "sparkles",
    category: "inventory",
  },
  {
    title: "GST & Non-GST Tax Engine",
    desc: "Integer-exact CGST/SGST and IGST calculations, inclusive/exclusive tax modes, HSN/SAC search, and item or bill discounts.",
    icon: "percent",
    category: "gst",
  },
  {
    title: "GSTR-1, GSTR-2B & GSTR-3B",
    desc: "Generate GSTR-1 sales registers with 9B credit/debit notes, reconcile GSTR-2B JSON/CSV ITC, and prepare GSTR-3B summaries.",
    icon: "file-spreadsheet",
    category: "gst",
  },
  {
    title: "Shifts & Day Closing",
    desc: "Track cashier shift opening cash, cash-in/out entries, cash refund deductions, and end-of-day denomination reconciliation.",
    icon: "clock",
    category: "gst",
  },
  {
    title: "Role-Based Access & Module Toggles",
    desc: "Assign Owner, Manager, Cashier, Accountant, or Counter roles with branch-scoped access and per-role module toggles.",
    icon: "shield",
    category: "gst",
  },
  {
    title: "Receivables, Credit & Loyalty",
    desc: "Manage B2B/retail credit limits, advance wallets, multi-invoice payment allocations, payables, expenses, and loyalty points.",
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
];

export const PLATFORMS = [
  {
    title: "Web Application",
    subtitle: "Any Modern Browser",
    desc: "Access your billing, inventory, and reports from any counter PC or back-office browser connected to your central server.",
    icon: "monitor-smartphone",
    image: "/images/a2z/real/sales-dashboard.jpeg",
    imageAlt: "Atriowings Billing Software Web Application Retail Sales Dashboard",
    isPortrait: false,
  },
  {
    title: "Windows Desktop",
    subtitle: "Electron Desktop App",
    desc: "Dedicated Windows desktop client with silent thermal receipt printing and direct local PDF reveal for WhatsApp bill sharing.",
    icon: "monitor",
    image: "/images/a2z/real/desktop-app.jpeg",
    imageAlt: "Atriowings Billing Software Windows Desktop application running the Billing Terminal",
    isPortrait: false,
  },
  {
    title: "Mobile App & Scanner",
    subtitle: "Android App + Camera Bridge",
    desc: "Run the Android Mobile App or pair your phone camera to your POS counter over LAN or tunnel for instant barcode scanning.",
    icon: "smartphone",
    image: "/images/a2z/real/mobile-scanner.jpeg",
    imageAlt: "Atriowings Billing Software Mobile App with Live Camera Barcode Scanner and Phone as Scanner bridge",
    isPortrait: true,
  },
];

export const BUSINESS_TYPES = [
  {
    title: "Retail Stores",
    slug: "retail",
    desc: "Fast barcode checkout, GST and non-GST bills, split Cash/UPI/Card payments, customer credit balances, and daily shift closing.",
    icon: "store",
  },
  {
    title: "Supermarkets & Chains",
    slug: "supermarket",
    desc: "High-volume counter POS, EAN-13 scanning, promotion coupons, Customer-Facing Display sync, and inter-branch stock transfers.",
    icon: "cart",
  },
  {
    title: "Textile & Apparel Stores",
    slug: "clothing",
    desc: "Size, colour, material, and pattern variants, size-ratio purchase inwarding, thermal barcode labels, and damaged stock tracking.",
    icon: "shirt",
  },
];

export const FAQS = [
  {
    q: "What is Atriowings Billing Software?",
    a: "Atriowings Billing Software is a POS, inventory, and GST billing platform built for retail stores, supermarkets, and textile & apparel shops. It handles invoicing, stock tracking, customer receivables, supplier purchases, and GST reports in one system.",
  },
  {
    q: "Does Atriowings Billing Software support both GST and Non-GST billing?",
    a: "Yes. Store GST settings can be enabled or disabled per tenant. When GST is enabled, it calculates CGST/SGST for intra-state sales and IGST for inter-state sales using integer-exact paise math, supporting both tax-inclusive and tax-exclusive pricing.",
  },
  {
    q: "Which platforms does Atriowings Billing Software run on?",
    a: "Atriowings Billing Software runs in modern web browsers, on Windows Desktop with silent receipt printing, and as an Android Mobile App. An iOS app is not currently available.",
  },
  {
    q: "Does it work offline without an internet connection?",
    a: "Atriowings Billing Software uses a central PostgreSQL database, so counters, branches, and devices stay connected to live data. It requires network connectivity to the server (either hosted or on your local network) rather than an offline-only local database.",
  },
  {
    q: "How are returns, exchanges, and variants handled?",
    a: "Issued invoices remain immutable for audit accuracy. Partial or full returns create linked credit notes, and exchanges atomically update stock, tax, and dues. Textile stores can also manage size, colour, material, and pattern variants with per-variant SKUs and barcodes.",
  },
  {
    q: "What GST reports and print formats are included?",
    a: "Atriowings Billing Software includes GSTR-1 (with 9B notes), GSTR-2B ITC reconciliation, and GSTR-3B preparation (NIC/IRP e-invoice IRN and e-way bill APIs are not included). Print formats include 58mm/80mm thermal receipts, A4, A5, Wholesale A4, PDFs, and thermal barcode labels.",
  },
  {
    q: "Can we share bills on WhatsApp and SMS?",
    a: "Yes. You can share formatted bill summaries via WhatsApp click-to-chat (with local PDF reveal on Windows Desktop), and configure SMS gateways such as MSG91, Fast2SMS, SMSLocal, or Twilio.",
  },
  {
    q: "How do staff roles and database backups work?",
    a: "Access is controlled through five roles—Owner, Manager, Cashier, Accountant, and Counter—with branch-scoped permissions and per-role module toggles. PostgreSQL backup and restore are supported via dedicated CLI scripts.",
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
    subtitle: "Get a personalized walkthrough for your retail, supermarket, or textile counter.",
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
    label: "Amount to Words Converter",
    href: "/tools/amount-to-words-converter",
  },
  {
    label: "MRP & Discount Calculator",
    href: "/tools/mrp-discount-calculator",
  },
  {
    label: "Barcode & Product Label Studio",
    href: "/tools/barcode-label-studio",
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
    title: "Business Solutions",
    links: [
      { label: "POS & Barcode Billing", href: "/solutions/pos" },
      { label: "GST & Non-GST Invoicing", href: "/solutions/invoicing" },
      { label: "Inventory & Variants", href: "/solutions/inventory" },
      { label: "Returns & Credit Notes", href: "/solutions/returns-credit-notes" },
      { label: "OCR Supplier Invoices", href: "/solutions/ocr" },
      { label: "GSTR & Accounting", href: "/solutions/accounting" },
    ],
  },
  {
    title: "Industry Solutions",
    links: [
      { label: "Retail Stores", href: "/solutions/retail" },
      { label: "Supermarkets & Chains", href: "/solutions/supermarket" },
      { label: "Textile & Apparel", href: "/solutions/clothing" },
      { label: "Contact Us", href: "/company/contact-us" },
      { label: "Partner With Us", href: "/partner" },
    ],
  },
  {
    title: "Atriowings Tools",
    links: ATRIOWINGS_TOOLS_LINKS,
  },
];
