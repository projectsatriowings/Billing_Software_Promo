export interface SolutionLink {
  label: string;
  href: string;
  icon: string;
}

export interface SolutionColumn {
  heading: string;
  items: SolutionLink[];
}

export const SOLUTION_COLUMNS: SolutionColumn[] = [
  {
    heading: "Core Modules",
    items: [
      { label: "POS Billing", href: "#features", icon: "/sites/vyapar/images/POS.webp" },
      { label: "GST & Non-GST Invoicing", href: "#solutions", icon: "/sites/vyapar/images/Invoicing.webp" },
      { label: "Inventory & Stock", href: "#solutions", icon: "/sites/vyapar/images/Inventory.webp" },
      { label: "Receivables & Khata", href: "#features", icon: "/sites/vyapar/images/Accounting.webp" },
      { label: "Returns & Credit Notes", href: "#features", icon: "/sites/vyapar/images/E-Invoice.webp" },
      { label: "Supplier Invoice OCR", href: "#growth", icon: "/sites/vyapar/images/OCR.webp" },
    ],
  },
  {
    heading: "Business Types",
    items: [
      { label: "Retail Shops", href: "#industries", icon: "/sites/vyapar/images/Retail.webp" },
      { label: "Textile & Apparel", href: "#industries", icon: "/sites/vyapar/images/Clothing.webp" },
      { label: "Supermarkets", href: "#who-can-use", icon: "/sites/vyapar/images/Grocery.webp" },
      { label: "Wholesale & B2B", href: "#industries", icon: "/sites/vyapar/images/Accounting.webp" },
      { label: "Boutiques & Tailoring", href: "#who-can-use", icon: "/sites/vyapar/images/Clothing.webp" },
      { label: "Electronics & Hardware", href: "#who-can-use", icon: "/sites/vyapar/images/Retail.webp" },
    ],
  },
  {
    heading: "Platforms & Printing",
    items: [
      { label: "Web Application", href: "#platforms", icon: "/sites/vyapar/images/Invoicing.webp" },
      { label: "Windows Desktop (.exe)", href: "#platforms", icon: "/sites/vyapar/images/POS.webp" },
      { label: "Android App (.apk)", href: "#mobile-app", icon: "/sites/vyapar/images/mobile-icon-01-01.png" },
      { label: "Thermal & A4/A5 Print", href: "#features", icon: "/sites/vyapar/images/invoice.webp" },
    ],
  },
  {
    heading: "Compliance & Control",
    items: [
      { label: "GSTR-1, 2B & 3B", href: "#solutions", icon: "/sites/vyapar/images/Guides.webp" },
      { label: "HSN / SAC Lookup", href: "#features", icon: "/sites/vyapar/images/calculator.webp" },
      { label: "Role-Based Access", href: "#journey", icon: "/sites/vyapar/images/Use-Case.webp" },
      { label: "Shifts & Day Closing", href: "#journey", icon: "/sites/vyapar/images/Blogs.webp" },
    ],
  },
];

export const TRUST_STRIP_ITEMS = [
  {
    label: "GST & Non-GST Billing",
    icon: "/sites/vyapar/images/vyh-ic-gst-ready-billing.webp",
  },
  {
    label: "Role-Based Access Control",
    icon: "/sites/vyapar/images/vyh-ic-secure-ssl-data-protection.webp",
  },
  {
    label: "Thermal, A4 & A5 Printing",
    icon: "/sites/vyapar/images/vyh-ic-trusted-by-icai-professionals.webp",
  },
  {
    label: "Multi-Branch & Wholesale Ready",
    icon: "/sites/vyapar/images/vyh-ic-used-by-top-retail-and-manufacturing-brands.webp",
  },
];

export const LOCAL_STATS = [
  { value: "4 Formats", label: "58mm, 80mm, A4 & A5 Bills" },
  { value: "3 Languages", label: "English, Tamil & Hindi" },
  { value: "5 Roles", label: "Owner to Counter Control" },
  { value: "Multi-Mode", label: "Cash, UPI QR, Card & Khata" },
];

export const JOURNEY_STEPS = [
  {
    num: "01",
    time: "SHIFT OPENING · COUNTER READY",
    title: "Open Cashier Shift",
    desc: "Start the counter with opening cash tracking, role-based staff logins, and branch-scoped access permissions.",
    tag: "Shift & Role Control",
    icon: "/sites/vyapar/images/Start-Anywhere.webp",
  },
  {
    num: "02",
    time: "BUSY HOURS · FAST CHECKOUT",
    title: "POS & Barcode Billing",
    desc: "Scan item or variant barcodes, apply line or bill discounts, and accept split Cash, UPI QR, or Card payments.",
    tag: "POS & Payments",
    icon: "/sites/vyapar/images/vyh-ic-role-based-access.webp",
  },
  {
    num: "03",
    time: "RETURNS & KHATA · ACCURATE",
    title: "Returns, Exchanges & Khata",
    desc: "Process partial or full returns with credit notes, handle exchanges, and track customer dues and advance balances.",
    tag: "Credit & Returns",
    icon: "/sites/vyapar/images/vyh-ic-work-without-internet.webp",
  },
  {
    num: "04",
    time: "CLOSING TIME · FULL CLARITY",
    title: "Day Closing & GST Reports",
    desc: "Reconcile cash denominations, review branch-wise sales and margins, and prepare GSTR-1, GSTR-2B, and GSTR-3B data.",
    tag: "Closing & Reports",
    icon: "/sites/vyapar/images/vyh-ic-data-synced-and-secured.webp",
  },
];

export const TESTIMONIALS = [
  {
    id: "pos-workflow",
    name: "Counter POS & Customer Display",
    role: "Retail & Supermarket Checkout",
    quote:
      "Fast barcode scanning, size/colour variant selection, split Cash/UPI/Card tenders, live Customer-Facing Display sync, and instant 58mm/80mm thermal or A4/A5 invoice printing.",
    thumbnail: "/sites/vyapar/images/vyh-img-vyapar-pos-billing.webp",
    avatar: "/sites/vyapar/images/POS.webp",
    buttonText: "Preview Counter POS Workflow",
    storyLink: "#features",
  },
  {
    id: "backoffice-workflow",
    name: "Inventory, Wholesale & GST",
    role: "Back-Office & Multi-Branch Control",
    quote:
      "Manage item masters, bulk Excel imports, inter-branch stock transfers, supplier purchases with OCR invoice conversion, customer khata allocations, and GSTR-1/2B/3B reports.",
    thumbnail: "/sites/vyapar/images/vyh-img-financial-reports.webp",
    avatar: "/sites/vyapar/images/Accounting.webp",
    buttonText: "Preview Back-Office Workflow",
    storyLink: "#solutions",
  },
];

export const FEATURES = [
  {
    title: "Multiple Payment Modes & UPI QR",
    desc: "Accept Cash, UPI, Card, Bank Transfer, Cheque, and Advance wallet payments, including split payments. Supports Razorpay, Paytm, PhonePe, and manual UPI QR codes.",
    icon: "/sites/vyapar/images/Multiple-Payment-Options.webp",
  },
  {
    title: "GST & Non-GST Tax Handling",
    desc: "Supports both GST-enabled and non-GST billing with integer-exact CGST/SGST and IGST calculation, inclusive or exclusive tax, HSN/SAC lookup, and item or bill discounts.",
    icon: "/sites/vyapar/images/vyh-ic-discount-and-tax-handling.webp",
  },
  {
    title: "Returns, Exchanges & Credit Notes",
    desc: "Keep invoices immutable while handling partial or full returns through linked credit notes and atomic exchanges that automatically reverse stock, tax, and customer dues.",
    icon: "/sites/vyapar/images/vyh-ic-e-invoice-and-e-way-bill-creation.webp",
  },
  {
    title: "Automated Bill Numbering",
    desc: "Automatically assigns sequential invoice and credit note numbers with status and void tracking to keep your sales register organized and audit-ready.",
    icon: "/sites/vyapar/images/vyh-ic-automated-bill-numbering-and-tracking.webp",
  },
  {
    title: "WhatsApp & SMS Bill Sharing",
    desc: "Share formatted bill summaries via WhatsApp click-to-chat in English, Tamil, or Hindi, and send transaction alerts using configurable SMS gateways.",
    icon: "/sites/vyapar/images/vyh-ic-whatsapp-billing-and-reminders.webp",
  },
  {
    title: "Barcode Generator & Scanner",
    desc: "Generate EAN-13 or custom barcodes, print thermal barcode labels (40x20mm to 60x40mm), and scan with hardware scanners or the mobile camera scanner bridge.",
    icon: "/sites/vyapar/images/vyh-ic-barcode-generator-and-scanner.webp",
  },
  {
    title: "MRP, Cost & Margin Tracking",
    desc: "Track MRP, purchase cost, selling price, and offer percentages per item or variant to monitor item-wise and bill-wise profit margins.",
    icon: "/sites/vyapar/images/vyh-ic-mrp-based-billing.webp",
  },
  {
    title: "Size, Colour & Pattern Variants",
    desc: "Built for textile and apparel stores with a full variant matrix covering size, colour, material, and pattern, each with its own SKU, barcode, stock, and reorder level.",
    icon: "/sites/vyapar/images/vyh-ic-estimates-and-quotations.webp",
  },
  {
    title: "Thermal, A4 & A5 Invoice Formats",
    desc: "Print 58mm and 80mm thermal receipts, A4, A5, and Wholesale A4 invoices, plus server-generated PDF invoices and silent Electron desktop printing.",
    icon: "/sites/vyapar/images/vyh-ic-customizable-invoice-formats.webp",
  },
  {
    title: "Card Terminal & Customer Display",
    desc: "Includes terminal adapters for major POS card machines and a live Customer-Facing Display (CFD) bridge showing cart items, totals, and UPI QR at the counter.",
    icon: "/sites/vyapar/images/vyh-ic-hardware-integrations.webp",
  },
  {
    title: "Shifts & Day Closing Reconciliation",
    desc: "Manage cashier shifts with opening cash, cash-in/cash-out entries, cash refund deductions, and end-of-day denomination and variance reconciliation.",
    icon: "/sites/vyapar/images/vyh-ic-bill-wise-profit-tracking.webp",
  },
  {
    title: "Inter-Branch Stock Transfers",
    desc: "Track every stock movement across opening balances, purchases, sales, returns, physical stock counts, adjustments, and inter-branch transfers.",
    icon: "/sites/vyapar/images/vyh-ic-delivery-challan-and-order-tracking.webp",
  },
  {
    title: "OCR Supplier Invoice Converter",
    desc: "Upload supplier PDF or image bills to extract line items via OCR and AI matching, review corrections, inward stock, and export spreadsheets to Excel.",
    icon: "/sites/vyapar/images/vyh-ic-ocr-scan-to-bill.webp",
  },
  {
    title: "Role-Based Access & Module Control",
    desc: "Assign Owner, Manager, Cashier, Accountant, or Counter roles with branch-scoped permissions and per-role module toggles tailored to your store size.",
    icon: "/sites/vyapar/images/vyh-ic-role-based-access.webp",
  },
  {
    title: "Khata, Receivables & Loyalty",
    desc: "Track customer credit limits, advance wallets, multi-invoice payment allocations, supplier payables, expenses, and configurable loyalty reward points.",
    icon: "/sites/vyapar/images/vyh-ic-data-transfer.webp",
  },
];

export const BILLING_SOLUTIONS = [
  {
    id: "gst",
    title: "Accurate GST Billing & Reporting",
    desc: "Create GST and non-GST bills with automated CGST/SGST/IGST calculation, HSN/SAC search, and built-in GSTR-1, GSTR-2B ITC reconciliation, and GSTR-3B reports.",
    ctaText: "View GST Features",
    ctaHref: "#features",
    icon: "/sites/vyapar/images/vyh-ic-accurate-gst-billing-and-invoicing-icon.webp",
    previewImg: "/sites/vyapar/images/Accurate-GST-Billing-Invoicing-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-accurate-gst-billing-and-invoicing.webp",
  },
  {
    id: "inventory",
    title: "Inventory, Variants & Damaged Stock",
    desc: "Manage products, size/colour variants, bulk Excel imports, physical stock counts, reorder alerts, damaged stock, and supplier returns from one ledger.",
    ctaText: "Explore Inventory Control",
    ctaHref: "#features",
    icon: "/sites/vyapar/images/vyh-ic-smart-inventory-management-icon.webp",
    previewImg: "/sites/vyapar/images/Smart-Inventory-Management-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-smart-inventory-management.webp",
  },
  {
    id: "pos",
    title: "Retail POS & Wholesale Billing",
    desc: "Speed up counter checkout with barcode scanning, late-sale entry, temporary product sales, wholesale B2B billing, and live Customer-Facing Display sync.",
    ctaText: "See POS Workflow",
    ctaHref: "#platforms",
    icon: "/sites/vyapar/images/vyh-ic-vyapar-pos-billing-icon.webp",
    previewImg: "/sites/vyapar/images/Vyapar-POS-Billing-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-vyapar-pos-billing.webp",
  },
  {
    id: "reports",
    title: "Financial, Shift & Profit Reports",
    desc: "Monitor daily sales, item/bill profit margins, receivables, payables, expenses, and cashier shift closings with role-based dashboards.",
    ctaText: "Explore Reporting",
    ctaHref: "#features",
    icon: "/sites/vyapar/images/vyh-ic-professional-reports-icon.webp",
    previewImg: "/sites/vyapar/images/Financial-Reports-1-1024x1024.webp",
    bannerImg: "/sites/vyapar/images/vyh-img-financial-reports.webp",
  },
];

export const SETUP_STEPS = [
  {
    step: 1,
    title: "Launch on Web, Windows or Android",
    desc: "Access A2Z Billing in your browser, install the Windows Desktop (.exe) app, or run the Android (.apk) app connected to your PostgreSQL server.",
    image: "/sites/vyapar/images/Accurate-GST-Billing-Invoicing-1024x1024.webp",
  },
  {
    step: 2,
    title: "Add Store Details, Items & Variants",
    desc: "Configure GST settings, branches, HSN codes, and import your product catalog and size/colour variants via bulk Excel upload.",
    image: "/sites/vyapar/images/Smart-Inventory-Management-1024x1024.webp",
  },
  {
    step: 3,
    title: "Set Roles, Printers & Payments",
    desc: "Assign staff permissions, configure 58mm/80mm thermal or A4/A5 printers, and enable UPI QR or card terminal settings.",
    image: "/sites/vyapar/images/Vyapar-POS-Billing-1024x1024.webp",
  },
  {
    step: 4,
    title: "Bill Customers & Track Reports",
    desc: "Start generating GST/non-GST bills, managing khata dues, reconciling shifts, and reviewing GSTR and profit reports.",
    image: "/sites/vyapar/images/Financial-Reports-1-1024x1024.webp",
  },
];

export const IMPACT_STATS = [
  {
    value: "GSTR-1, 2B & 3B",
    label: "Built-in GST Reporting & ITC",
    icon: "/sites/vyapar/images/vyh-ic-gst-returns-prepared-10125.webp",
  },
  {
    value: "Paise-Exact",
    label: "Integer Tax & Ledger Math",
    icon: "/sites/vyapar/images/vyh-ic-invoices-created-today-500000.webp",
  },
  {
    value: "Multi-Branch",
    label: "Central PostgreSQL Architecture",
    icon: "/sites/vyapar/images/vyh-ic-businesses-using-vyapar-1.5-cr.webp",
  },
];

export const SMART_GROWTH_TABS = [
  {
    id: "wholesale",
    tabLabel: "Wholesale & B2B",
    title: "Manage B2B Wholesale Billing & Credit",
    desc: "Dedicated wholesale customer directory, credit limit tracking, advance wallets, multi-invoice payment allocations, and Wholesale A4 invoice formats.",
    image: "/sites/vyapar/images/vyh-img-sell-your-products-online-easily.webp",
    showcaseImg: "/sites/vyapar/images/Sell-Your-Products-Online-Easily-1024x571.webp",
  },
  {
    id: "whatsapp",
    tabLabel: "WhatsApp & SMS",
    title: "Share Bills Directly via WhatsApp & SMS",
    desc: "Send formatted bill summaries in English, Tamil, or Hindi via WhatsApp click-to-chat (with local PDF reveal on Windows Desktop) and automated SMS alerts.",
    image: "/sites/vyapar/images/vyh-img-connect-with-customers-directly.webp",
    showcaseImg: "/sites/vyapar/images/vyh-img-connect-with-customers-directly.webp",
  },
  {
    id: "ocr-tailoring",
    tabLabel: "OCR & Tailoring",
    title: "Supplier Invoice OCR & Tailoring Orders",
    desc: "Convert supplier PDF/image bills into stock entries using OCR and AI matching, and manage customer measurements, tailoring orders, and worker job works.",
    image: "/sites/vyapar/images/vyh-img-promote-your-business-easily.webp",
    showcaseImg: "/sites/vyapar/images/vyh-img-promote-your-business-easily.webp",
  },
];

export const INDIAN_LANGUAGES = [
  "English",
  "தமிழ் (Tamil)",
  "हिन्दी (Hindi)",
];

export const TECH_BADGES = [
  { name: "PostgreSQL Database" },
  { name: "Windows Desktop (Electron)" },
  { name: "Android App (Capacitor)" },
  { name: "Razorpay / Paytm / PhonePe QR" },
  { name: "Thermal 58mm & 80mm" },
  { name: "A4 & A5 PDF Invoices" },
  { name: "GSTR-1, 2B & 3B" },
  { name: "Excel Import & Export" },
];

export const INDUSTRIES = [
  {
    title: "Retailers & Kirana Stores",
    desc: "Handle fast counter checkout with barcode scanning, GST and non-GST bills, split payments, customer khata, and daily shift closing.",
    icon: "/sites/vyapar/images/vyh-ic-retailers-and-kirana-stores-icon.webp",
  },
  {
    title: "Textile, Apparel & Boutiques",
    desc: "Manage size, colour, and pattern variants, size-ratio purchase inwarding, barcode labels, damaged stock, and tailoring measurements and job works.",
    icon: "/sites/vyapar/images/vyh-ic-cloth-shop.webp",
  },
  {
    title: "Wholesalers & Distributors",
    desc: "Manage B2B wholesale customers, Wholesale A4 tax invoices, multi-branch stock transfers, credit limits, receivables, payables, and supplier returns.",
    icon: "/sites/vyapar/images/vyh-ic-wholesalers-and-distributors-icon.webp",
  },
];

export const WHO_CAN_USE = [
  {
    title: "Textile & Garment Stores",
    desc: "Track size, colour, material, and pattern variants with per-variant SKUs, barcodes, size-ratio inwarding, and thermal price labels.",
    icon: "/sites/vyapar/images/vyh-ic-cloth-shop.webp",
  },
  {
    title: "Supermarkets",
    desc: "Handle high-volume counter billing, EAN-13 barcode scanning, promotion rules, Customer-Facing Display sync, and cashier shift closing.",
    icon: "/sites/vyapar/images/vyh-ic-supermarket.webp",
  },
  {
    title: "Grocery & Kirana Stores",
    desc: "Create GST and non-GST bills quickly, record cash/UPI/credit payments, track low-stock items, and manage daily customer udhaar.",
    icon: "/sites/vyapar/images/vyh-ic-grocery-store.webp",
  },
  {
    title: "Boutiques & Tailoring Shops",
    desc: "Record customer measurements, manage tailoring orders and worker job works alongside regular retail billing and alterations.",
    icon: "/sites/vyapar/images/vyh-ic-salon-and-spa.webp",
  },
  {
    title: "Wholesale Traders",
    desc: "Bill B2B buyers with Wholesale A4 invoices, manage IGST/CGST/SGST tax slabs, track receivables and advance balances, and allocate payments.",
    icon: "/sites/vyapar/images/vyh-ic-wholesalers-and-distributors-icon.webp",
  },
  {
    title: "Electronics & Mobile Shops",
    desc: "Manage item-wise MRP, cost, and selling prices, barcode labels, supplier purchases, returns, and card/UPI terminal payments.",
    icon: "/sites/vyapar/images/Mobile-Shop-Business.webp",
  },
  {
    title: "Multi-Branch Retail Chains",
    desc: "Operate multiple branches under one tenant with branch-scoped staff roles, inter-branch stock transfers, and consolidated dashboards.",
    icon: "/sites/vyapar/images/vyh-ic-retailers-and-kirana-stores-icon.webp",
  },
  {
    title: "Footwear & Fashion Accessories",
    desc: "Organize products by size and colour variants, run seasonal discount rules, and process customer exchanges and credit notes cleanly.",
    icon: "/sites/vyapar/images/vyh-ic-jewellery-store.webp",
  },
  {
    title: "Home Furnishing & Fabrics",
    desc: "Bill by unit, track material and design patterns, convert supplier PDF invoices via OCR, and monitor slow- or fast-moving stock.",
    icon: "/sites/vyapar/images/vyh-ic-manufacturers-icons.webp",
  },
  {
    title: "Hardware & Electrical Shops",
    desc: "Search HSN codes, manage supplier payables and purchase invoices, track physical stock counts, and print A4/A5 tax invoices.",
    icon: "/sites/vyapar/images/vyh-ic-electric-and-electronics.webp",
  },
  {
    title: "Departmental Stores",
    desc: "Use multiple billing counters with cashier shift reconciliation, loyalty points, promotion coupons, and mobile camera barcode scanning.",
    icon: "/sites/vyapar/images/vyh-ic-supermarket.webp",
  },
  {
    title: "Distributors & Stockists",
    desc: "Track bulk inwarding, supplier returns and replacements, overdue receivables, and GSTR-1/2B/3B compliance reports.",
    icon: "/sites/vyapar/images/vyh-ic-transportation.webp",
  },
];

export const FAQS = [
  {
    q: "What is A2Z Billing software?",
    a: "A2Z Billing is a POS, inventory, and GST billing platform built for retail stores, supermarkets, textile/apparel shops, and wholesalers. It handles invoicing, stock tracking, customer khata, supplier purchases, and GST reports in one system.",
  },
  {
    q: "Does A2Z Billing support both GST and Non-GST billing?",
    a: "Yes. Store GST settings can be enabled or disabled per tenant. When GST is enabled, it calculates CGST/SGST for intra-state sales and IGST for inter-state sales using integer-exact paise math, supporting both tax-inclusive and tax-exclusive pricing.",
  },
  {
    q: "Which platforms does A2Z Billing run on?",
    a: "A2Z Billing runs in modern web browsers, on Windows Desktop via an Electron (.exe) app with silent receipt printing, and on Android via a Capacitor (.apk) app. An iOS app is not currently available.",
  },
  {
    q: "Does it work offline without an internet connection?",
    a: "A2Z Billing uses a central PostgreSQL database, so counters, branches, and devices stay connected to live data. It requires network connectivity to the server (either hosted or on your local network) rather than an offline-only local database.",
  },
  {
    q: "How are returns and exchanges handled?",
    a: "Issued invoices remain immutable for audit accuracy. Partial or full returns create linked credit notes, and exchanges atomically process the return and new sale while reversing or updating stock, tax, and customer dues.",
  },
  {
    q: "Does it support size, colour, and textile variants?",
    a: "Yes. The textile-extended edition supports product variants across size, colour, material, and pattern—each with its own SKU, barcode, MRP, cost, selling price, and stock level—along with tailoring measurements and job works.",
  },
  {
    q: "What GST reports are included?",
    a: "A2Z Billing includes a GST overview, GSTR-1 sales register and 9B credit/debit notes, GSTR-2B JSON/CSV import for ITC reconciliation, and GSTR-3B preparation. NIC/IRP e-invoice IRN and e-way bill APIs are not currently included.",
  },
  {
    q: "What invoice and receipt print formats are supported?",
    a: "You can print 58mm and 80mm thermal receipts, A4, A5, and Wholesale A4 invoices, plus server-generated A4 PDFs and thermal barcode labels in multiple sizes (40x20mm to 60x40mm).",
  },
  {
    q: "What payment modes can we accept at the counter?",
    a: "You can record Cash, UPI, Card, Bank Transfer, Cheque, Advance wallet, and split payments. It also supports dynamic/static UPI QR via Razorpay, Paytm, PhonePe, or manual UPI, plus POS card terminal adapters.",
  },
  {
    q: "Can we share bills on WhatsApp and SMS?",
    a: "Yes. You can share formatted bill summaries via WhatsApp click-to-chat in English, Tamil, or Hindi (with local PDF reveal on Windows Desktop), and configure SMS gateways such as MSG91, Fast2SMS, SMSLocal, or Twilio.",
  },
  {
    q: "How does staff access and security work?",
    a: "Access is controlled through five roles—Owner, Manager, Cashier, Accountant, and Counter—with branch-scoped permissions and per-role module toggles so smaller shops can hide unused modules.",
  },
  {
    q: "How is database backup and restore handled?",
    a: "PostgreSQL database backup and restore are supported via dedicated CLI scripts in the server package, allowing scheduled or manual backups by your administrator.",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Core Features",
    links: [
      { label: "POS & Wholesale Billing", href: "#features" },
      { label: "GST & Non-GST Invoicing", href: "#solutions" },
      { label: "Inventory & Variants", href: "#solutions" },
      { label: "Returns & Credit Notes", href: "#features" },
      { label: "Customer Khata & Loyalty", href: "#features" },
      { label: "Shifts & Day Closing", href: "#journey" },
    ],
  },
  {
    title: "Advanced Modules",
    links: [
      { label: "OCR Supplier Invoice Converter", href: "#growth" },
      { label: "Tailoring & Job Works", href: "#growth" },
      { label: "Inter-Branch Stock Transfers", href: "#features" },
      { label: "Damaged Stock & Supplier Returns", href: "#solutions" },
      { label: "UPI QR & Card Terminals", href: "#features" },
      { label: "Mobile Scanner Bridge", href: "#mobile-app" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Retail & Kirana Stores", href: "#industries" },
      { label: "Textile & Apparel Shops", href: "#industries" },
      { label: "Supermarkets", href: "#who-can-use" },
      { label: "Wholesale & Distributors", href: "#industries" },
      { label: "Boutiques & Tailoring", href: "#who-can-use" },
      { label: "Multi-Branch Chains", href: "#who-can-use" },
    ],
  },
  {
    title: "Platforms & Compliance",
    links: [
      { label: "Web Application", href: "#platforms" },
      { label: "Windows Desktop (.exe)", href: "#platforms" },
      { label: "Android App (.apk)", href: "#mobile-app" },
      { label: "GSTR-1, 2B & 3B Reports", href: "#solutions" },
      { label: "Frequently Asked Questions", href: "#faq" },
    ],
  },
];

export const FOOTER_TOOLS = [
  { label: "GST & Non-GST Calculator", href: "#solutions", icon: "/sites/vyapar/images/calculator.webp" },
  { label: "Thermal 58mm / 80mm Bills", href: "#features", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "A4 & A5 PDF Invoices", href: "#features", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Wholesale A4 Invoices", href: "#growth", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Barcode Label Printer", href: "#features", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "UPI QR Generator", href: "#features", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Mobile Camera Scanner", href: "#mobile-app", icon: "/sites/vyapar/images/invoice.webp" },
  { label: "Bulk Excel Importer", href: "#solutions", icon: "/sites/vyapar/images/invoice.webp" },
];

export const FOOTER_FORMATS = [
  { label: "58mm Thermal Receipt", href: "#features" },
  { label: "80mm Thermal Receipt", href: "#features" },
  { label: "A4 Tax Invoice", href: "#features" },
  { label: "A5 Invoice", href: "#features" },
  { label: "Wholesale A4 Invoice", href: "#growth" },
  { label: "Credit Note Format", href: "#features" },
  { label: "GSTR-1 / 2B / 3B", href: "#solutions" },
  { label: "Barcode Labels", href: "#features" },
];
