export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Workflow", href: "#workflow" },
  { label: "Features", href: "#features" },
  { label: "Screens", href: "#screenshots" },
  { label: "Platforms", href: "#platforms" },
  { label: "Industries", href: "#industries" },
  { label: "FAQ", href: "#faq" },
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
      { label: "Bill Languages", value: "English · Tamil · Hindi" },
    ],
    previewHighlight: "Immutable invoices with linked Credit Notes for returns",
    image: "/images/a2z/overview/gst-billing.svg",
    imageAlt: "A2Z Billing GST and Non-GST tax invoice and 80mm thermal receipt preview",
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
    image: "/images/a2z/overview/inventory-variants.svg",
    imageAlt: "A2Z Billing textile variant stock matrix and EAN-13 barcode label preview",
  },
  {
    id: "pos",
    tabLabel: "POS, Wholesale & Payments",
    badge: "Checkout & Receivables",
    title: "Fast Counter POS & B2B Wholesale Billing",
    desc: "Speed up counter checkout with barcode scanning, Customer-Facing Display (CFD) sync, late-sale entry, and split payments across Cash, UPI QR, Card terminals, and customer credit.",
    points: [
      "Dynamic/static UPI QR (Razorpay, Paytm, PhonePe, manual)",
      "Card terminal adapters & Customer-Facing Display bridge",
      "B2B wholesale directory, credit limits & advance wallets",
    ],
    previewTitle: "Checkout & Payment Modes",
    previewRows: [
      { label: "Payment Modes", value: "Cash · UPI QR · Card · Bank · Cheque" },
      { label: "Split Tenders", value: "Multi-mode per invoice" },
      { label: "Customer Sharing", value: "WhatsApp Click-to-Chat & SMS" },
      { label: "Tailoring Orders", value: "Measurements & Job Works" },
    ],
    previewHighlight: "Live Customer-Facing Display sync per billing counter",
    image: "/images/a2z/overview/pos-payments.jpg",
    imageAlt: "A2Z Billing desktop, mobile invoice, and instant UPI payment overview",
  },
  {
    id: "reports",
    tabLabel: "GSTR & Shift Reports",
    badge: "Analytics & Control",
    title: "GSTR Reporting, Shifts & Role-Based Access",
    desc: "Keep every counter accountable with shift open/close cash reconciliation, item and bill profit tracking, and built-in GSTR-1, GSTR-2B ITC reconciliation, and GSTR-3B reports.",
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
    image: "/images/a2z/overview/reports-shifts.svg",
    imageAlt: "A2Z Billing GSTR-1, 2B, 3B reports and shift closing reconciliation preview",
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
    desc: "Share formatted bill summaries via WhatsApp click-to-chat in English, Tamil, or Hindi (with PDF reveal on Windows Desktop) and SMS gateways.",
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
    title: "Fast Barcode POS & Split Payment Screen",
    desc: "Search or scan EAN-13 barcodes, pick item size/colour variants, apply coupon promotions, and split bills across UPI QR, Cash, Card, or Customer Credit with live Customer-Facing Display sync.",
    urlLabel: "app.a2zbilling.in/pos",
    image: "/images/a2z/screenshots/pos-counter.svg",
    imageAlt: "A2Z Billing Counter POS and split payment screen preview",
    highlights: [
      "Instant barcode lookup & hotkeys",
      "Dynamic UPI QR + split tender support",
      "Customer-Facing Display live sync",
    ],
  },
  {
    id: "variants",
    label: "Variant Matrix",
    badge: "Apparel & Inventory",
    title: "Stock Ledger & Size-Colour Variant Matrix",
    desc: "View real-time stock quantities across sizes, colours, materials, and patterns at a glance. Track low-stock alerts and print 40×20mm to 60×40mm thermal barcode labels in one click.",
    urlLabel: "app.a2zbilling.in/inventory/variants",
    image: "/images/a2z/screenshots/variant-inventory.jpg",
    imageAlt: "A2Z Billing stock table and size-colour variant matrix interface",
    highlights: [
      "Per-variant SKU, barcode & MRP",
      "Low-stock alerts & reorder status",
      "Bulk thermal barcode label printing",
    ],
  },
  {
    id: "invoice",
    label: "GST & Thermal Print",
    badge: "Invoicing & Formats",
    title: "Multi-Format GST Tax Invoice & 80mm Receipt",
    desc: "Generate paise-exact GST and Non-GST invoices across A4, A5, Wholesale A4, 58mm, and 80mm thermal layouts in English, Tamil, or Hindi—ready for silent printing or WhatsApp sharing.",
    urlLabel: "app.a2zbilling.in/invoices/preview",
    image: "/images/a2z/screenshots/gst-invoice.svg",
    imageAlt: "A2Z Billing GST A4 tax invoice and 80mm thermal receipt preview",
    highlights: [
      "CGST/SGST & IGST with HSN/SAC lookup",
      "English, Tamil & Hindi bill templates",
      "A4 PDF reveal & WhatsApp summary",
    ],
  },
  {
    id: "gstr",
    label: "GSTR & Shifts",
    badge: "Reports & Closing",
    title: "GSTR-1 / 2B / 3B Reports & Shift Reconciliation",
    desc: "Monitor monthly revenue, item-wise profit margins, and GST liabilities from the owner dashboard while reconciling every cashier shift by cash denomination.",
    urlLabel: "app.a2zbilling.in/reports/gstr",
    image: "/images/a2z/screenshots/gstr-dashboard.jpg",
    imageAlt: "A2Z Billing GSTR reports and shift cash reconciliation dashboard",
    highlights: [
      "GSTR-1, GSTR-2B ITC & GSTR-3B exports",
      "Item & bill-wise profit margin charts",
      "Denomination-verified shift closing",
    ],
  },
];

export const PLATFORMS = [
  {
    title: "Web Application",
    subtitle: "Any Modern Browser",
    desc: "Access your billing, inventory, and reports from any counter PC or back-office browser connected to your central server.",
    icon: "monitor-smartphone",
    image: "/images/a2z/platforms/web-app.jpg",
    imageAlt: "A2Z Billing web application running in a modern browser with cloud sync",
  },
  {
    title: "Windows Desktop",
    subtitle: "Electron Desktop App",
    desc: "Dedicated Windows desktop client with silent thermal receipt printing and direct local PDF reveal for WhatsApp bill sharing.",
    icon: "monitor",
    image: "/images/a2z/platforms/windows-desktop.svg",
    imageAlt: "A2Z Billing Windows desktop client with 80mm silent thermal printing",
  },
  {
    title: "Mobile App & Scanner",
    subtitle: "Android App + Camera Bridge",
    desc: "Run the Android Mobile App or pair your phone camera to your POS counter over LAN or tunnel for instant barcode scanning.",
    icon: "smartphone",
    image: "/images/a2z/platforms/mobile-scanner.svg",
    imageAlt: "A2Z Billing Android app and wireless barcode camera bridge",
  },
];

export const BUSINESS_TYPES = [
  {
    title: "Textile & Apparel Stores",
    desc: "Size, colour, material, and pattern variants, size-ratio purchase inwarding, thermal barcode labels, and damaged stock tracking.",
    icon: "shirt",
  },
  {
    title: "Retail & Kirana Stores",
    desc: "Fast barcode checkout, GST and non-GST bills, split Cash/UPI/Card payments, customer credit balances, and daily shift closing.",
    icon: "store",
  },
  {
    title: "Supermarkets & Chains",
    desc: "High-volume counter POS, EAN-13 scanning, promotion coupons, Customer-Facing Display sync, and inter-branch stock transfers.",
    icon: "cart",
  },
  {
    title: "Wholesalers & Distributors",
    desc: "Dedicated B2B customer directory, Wholesale A4 tax invoices, credit limits, receivables, payables, and supplier returns.",
    icon: "building",
  },
  {
    title: "Boutiques & Tailoring",
    desc: "Store customer measurements, manage tailoring orders and worker job works, and process exchanges or credit notes cleanly.",
    icon: "sparkles",
  },
  {
    title: "Electronics & Hardware",
    desc: "HSN/SAC lookup, item-wise MRP and margin tracking, supplier invoice OCR inwarding, and A4/A5 tax invoice printing.",
    icon: "wrench",
  },
];

export const FAQS = [
  {
    q: "What is A2Z Billing software?",
    a: "A2Z Billing is a POS, inventory, and GST billing platform built for retail stores, supermarkets, textile/apparel shops, and wholesalers. It handles invoicing, stock tracking, customer receivables, supplier purchases, and GST reports in one system.",
  },
  {
    q: "Does A2Z Billing support both GST and Non-GST billing?",
    a: "Yes. Store GST settings can be enabled or disabled per tenant. When GST is enabled, it calculates CGST/SGST for intra-state sales and IGST for inter-state sales using integer-exact paise math, supporting both tax-inclusive and tax-exclusive pricing.",
  },
  {
    q: "Which platforms does A2Z Billing run on?",
    a: "A2Z Billing runs in modern web browsers, on Windows Desktop with silent receipt printing, and as an Android Mobile App. An iOS app is not currently available.",
  },
  {
    q: "Does it work offline without an internet connection?",
    a: "A2Z Billing uses a central PostgreSQL database, so counters, branches, and devices stay connected to live data. It requires network connectivity to the server (either hosted or on your local network) rather than an offline-only local database.",
  },
  {
    q: "How are returns, exchanges, and variants handled?",
    a: "Issued invoices remain immutable for audit accuracy. Partial or full returns create linked credit notes, and exchanges atomically update stock, tax, and dues. Textile stores can also manage size, colour, material, and pattern variants with per-variant SKUs and barcodes.",
  },
  {
    q: "What GST reports and print formats are included?",
    a: "A2Z Billing includes GSTR-1 (with 9B notes), GSTR-2B ITC reconciliation, and GSTR-3B preparation (NIC/IRP e-invoice IRN and e-way bill APIs are not included). Print formats include 58mm/80mm thermal receipts, A4, A5, Wholesale A4, PDFs, and thermal barcode labels.",
  },
  {
    q: "Can we share bills on WhatsApp and SMS?",
    a: "Yes. You can share formatted bill summaries via WhatsApp click-to-chat in English, Tamil, or Hindi (with local PDF reveal on Windows Desktop), and configure SMS gateways such as MSG91, Fast2SMS, SMSLocal, or Twilio.",
  },
  {
    q: "How do staff roles and database backups work?",
    a: "Access is controlled through five roles—Owner, Manager, Cashier, Accountant, and Counter—with branch-scoped permissions and per-role module toggles. PostgreSQL backup and restore are supported via dedicated CLI scripts.",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#overview" },
      { label: "Daily Workflow", href: "#workflow" },
      { label: "All Features", href: "#features" },
      { label: "Product Screens", href: "#screenshots" },
      { label: "Platforms", href: "#platforms" },
      { label: "Industries", href: "#industries" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Key Capabilities",
    links: [
      { label: "POS & Wholesale Billing", href: "#features" },
      { label: "GST & Non-GST Invoicing", href: "#overview" },
      { label: "Inventory & Variants", href: "#overview" },
      { label: "Returns & Credit Notes", href: "#features" },
      { label: "OCR Supplier Invoices", href: "#features" },
      { label: "Tailoring & Job Works", href: "#features" },
    ],
  },
  {
    title: "Print & Reports",
    links: [
      { label: "58mm & 80mm Thermal", href: "#features" },
      { label: "A4 & A5 Tax Invoices", href: "#features" },
      { label: "Wholesale A4 Format", href: "#overview" },
      { label: "Thermal Barcode Labels", href: "#features" },
      { label: "GSTR-1, 2B & 3B", href: "#overview" },
      { label: "Shifts & Day Closing", href: "#workflow" },
    ],
  },
];
