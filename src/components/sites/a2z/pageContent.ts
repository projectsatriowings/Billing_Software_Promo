export interface SolutionPageData {
  slug: string;
  category: "Business Management Solutions" | "Industry Solutions";
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  transparentHero?: boolean;
  highlights: { title: string; desc: string }[];
  steps: string[];
}

export const SOLUTION_PAGES: Record<string, SolutionPageData> = {
  accounting: {
    slug: "accounting",
    category: "Business Management Solutions",
    title: "GSTR Reports, Accounting & Shift Reconciliation",
    subtitle: "Keep books accurate with paise-exact ledgers, margin tracking, and GSTR-1, 2B & 3B reports.",
    description:
      "Every invoice, return, credit note, expense, and supplier payment feeds directly into your live PostgreSQL ledger. Reconcile cashier shifts by denomination and export CA-ready GSTR-1, GSTR-2B ITC, and GSTR-3B summaries.",
    heroImage: "/images/a2z/real/gst-overview.jpeg",
    highlights: [
      {
        title: "GSTR-1, 2B ITC & 3B Ready",
        desc: "Built-in GSTR-1 (with 9B notes), GSTR-2B input tax credit reconciliation, and GSTR-3B summaries.",
      },
      {
        title: "Shift Cash Reconciliation",
        desc: "Track opening cash, cash-in/out entries, cash refund deductions, and end-of-day denomination variance.",
      },
      {
        title: "Receivables, Payables & Margins",
        desc: "Monitor item-wise and bill-wise profit margins, customer credit limits, advance wallets, and expenses.",
      },
    ],
    steps: [
      "Open cashier shift with opening cash count",
      "Bill sales, inward supplier purchases, and record expenses",
      "Reconcile shift cash and export GSTR-1, 2B, or 3B reports",
    ],
  },
  inventory: {
    slug: "inventory",
    category: "Business Management Solutions",
    title: "Real-Time Inventory & Textile Variant Matrix",
    subtitle: "Track every SKU across sizes, colours, materials, patterns, and multiple branches.",
    description:
      "Manage single items or full apparel variant matrices in a live stock ledger. Print 40×20mm to 60×40mm thermal barcode labels, track damaged stock, inward size ratios, and transfer stock between branches cleanly.",
    heroImage: "/images/a2z/real/inventory-hub.jpeg",
    highlights: [
      {
        title: "Size, Colour & Pattern Variants",
        desc: "Manage per-variant SKU, EAN-13/custom barcode, MRP, and live stock counts across attributes.",
      },
      {
        title: "Thermal Barcode Labels & Bulk Import",
        desc: "Print thermal labels directly and import or export item catalogs cleanly via Excel or CSV.",
      },
      {
        title: "Multi-Branch Transfers & Audits",
        desc: "Run physical stock counts, inter-branch transfers, damaged stock tracking, and auto out-of-stock deactivation.",
      },
    ],
    steps: [
      "Import catalog via Excel/CSV or create variant matrices",
      "Print thermal barcode labels for racks and shelves",
      "Track live stock across sales, inwarding, and branch transfers",
    ],
  },
  invoicing: {
    slug: "invoicing",
    category: "Business Management Solutions",
    title: "GST & Non-GST Multi-Format Invoicing",
    subtitle: "Generate paise-exact GST or Non-GST bills across 58mm, 80mm, A4, A5 & Wholesale A4.",
    description:
      "Toggle GST on or off per store configuration. Automatically split CGST/SGST for intra-state bills and IGST for inter-state bills using integer-exact paise math, with built-in HSN/SAC lookup and automated bill numbering.",
    heroImage: "/images/a2z/real/tax-invoice-preview.jpeg",
    highlights: [
      {
        title: "58mm/80mm Thermal & A4/A5 PDFs",
        desc: "Switch seamlessly between counter thermal receipts, A4, A5, and B2B Wholesale A4 tax invoices.",
      },
      {
        title: "WhatsApp & SMS Bill Sharing",
        desc: "Print and share formatted bill summaries with WhatsApp click-to-chat, desktop PDF reveal, and SMS.",
      },
      {
        title: "Tax-Inclusive & Exclusive Modes",
        desc: "Supports line-level and bill-level discounts, promotions, and automated sequential bill numbering.",
      },
    ],
    steps: [
      "Configure store GST mode and default print format",
      "Select customer, scan items, and apply discounts",
      "Print silently on Windows Desktop or share via WhatsApp",
    ],
  },
  "returns-credit-notes": {
    slug: "returns-credit-notes",
    category: "Business Management Solutions",
    title: "Immutable Returns, Exchanges & Credit Notes",
    subtitle: "Keep audit trails clean while handling partial returns, exchanges, and supplier returns.",
    description:
      "Issued invoices stay immutable for complete compliance. Process partial or full returns via linked Credit Notes, execute atomic size/item exchanges that update stock and dues together, and track supplier returns.",
    heroImage: "/images/a2z/real/pos-terminal.jpeg",
    highlights: [
      {
        title: "Linked Credit Notes",
        desc: "Every return references the original invoice while keeping financial and GSTR-1 9B records accurate.",
      },
      {
        title: "Atomic Counter Exchanges",
        desc: "Swap sizes or items in one transaction—stock, tax differences, and customer balances update together.",
      },
      {
        title: "Supplier Returns & Replacements",
        desc: "Handle damaged stock and outward supplier returns without distorting active counter inventory.",
      },
    ],
    steps: [
      "Look up the original invoice by bill number or customer",
      "Select returned or exchanged items and quantities",
      "Issue linked Credit Note or settle exchange balance",
    ],
  },
  pos: {
    slug: "pos",
    category: "Business Management Solutions",
    title: "Fast Counter POS & Split Payment Billing",
    subtitle: "Speed up queues with barcode scanning, Customer-Facing Display sync, and split tenders.",
    description:
      "Built for high-volume retail counters. Scan EAN-13 or custom barcodes via hardware scanners or the mobile camera bridge, sync live totals to your Customer-Facing Display (CFD), and split payments across Cash, UPI QR, Card, or Credit.",
    heroImage: "/images/a2z/real/pos-terminal.jpeg",
    highlights: [
      {
        title: "Split Cash, UPI QR & Card",
        desc: "Accept Cash, dynamic/static UPI QR (Razorpay, Paytm, PhonePe, manual), Card terminals, Bank, Cheque & Wallet.",
      },
      {
        title: "Customer-Facing Display Sync",
        desc: "Mirror cart items, totals, and UPI payment QR live on a secondary customer screen at the counter.",
      },
      {
        title: "Late-Sale Entry & Mobile Bridge",
        desc: "Record back-dated late sales cleanly or pair an Android phone over LAN/tunnel as a wireless barcode scanner.",
      },
    ],
    steps: [
      "Open cashier shift and connect barcode scanner & thermal printer",
      "Scan items, apply coupons, and sync to Customer-Facing Display",
      "Collect split payment and print 58mm/80mm receipt in seconds",
    ],
  },
  ocr: {
    slug: "ocr",
    category: "Business Management Solutions",
    title: "OCR Supplier Bill Converter & Purchase Inwarding",
    subtitle: "Turn paper or PDF supplier invoices into structured purchase and stock entries faster.",
    description:
      "Reduce manual typing at the back office. Upload or scan supplier purchase bills using Atriowings Billing Software's OCR converter, verify line items, size ratios, and tax rates, and post inward stock directly into your live inventory ledger.",
    heroImage: "/images/a2z/real/product-variants.jpeg",
    highlights: [
      {
        title: "OCR Purchase Extraction",
        desc: "Convert supplier invoice images or PDFs into structured purchase line items ready for review.",
      },
      {
        title: "Size-Ratio Inwarding",
        desc: "Inward apparel packs and size ratios cleanly across all colour and size variants in one pass.",
      },
      {
        title: "Payables & ITC Ready",
        desc: "Automatically updates supplier payables and feeds purchase tax records for GSTR-2B reconciliation.",
      },
    ],
    steps: [
      "Upload or capture the supplier purchase bill",
      "Review extracted items, quantities, GST rates, and variants",
      "Confirm inwarding to update stock ledger and supplier payables",
    ],
  },
  retail: {
    slug: "retail",
    category: "Industry Solutions",
    title: "Retail Store Billing Software",
    subtitle: "Fast barcode checkout, GST/Non-GST billing, customer credit, and shift closing.",
    description:
      "Run daily counter operations smoothly whether you operate a single neighbourhood store or multiple retail counters. Handle barcode billing, split UPI/Cash payments, customer advance wallets, and end-of-day cash reconciliation.",
    heroImage: "/images/a2z/real/retail-hero.png",
    transparentHero: true,
    highlights: [
      {
        title: "Quick Barcode & Counter POS",
        desc: "Scan items instantly and accept Cash, UPI QR, Card, or customer credit in split tenders.",
      },
      {
        title: "Customer Credit & Loyalty",
        desc: "Manage regular customer credit limits, advance wallets, loyalty points, and WhatsApp bill summaries.",
      },
      {
        title: "5 Role-Based Staff Controls",
        desc: "Separate Owner, Manager, Cashier, Accountant, and Counter permissions with branch scoping.",
      },
    ],
    steps: [
      "Import your item catalog via Excel/CSV",
      "Set cashier permissions and open counter shift",
      "Bill customers quickly and reconcile daily cash at closing",
    ],
  },
  supermarket: {
    slug: "supermarket",
    category: "Industry Solutions",
    title: "Grocery, Supermarket & Chain POS",
    subtitle: "High-volume counter checkout, BOGO & festive offers, customer display & branch stock transfers.",
    description:
      "Keep multiple checkout lanes moving quickly on one synced stock and billing system. Pair barcode scanners, Customer-Facing Displays, BOGO promotions, and inter-branch stock transfers with real-time owner visibility.",
    heroImage: "/images/a2z/real/supermarket-catalogue.jpeg",
    transparentHero: true,
    highlights: [
      {
        title: "Multi-Counter Live Sync",
        desc: "Every checkout lane, web terminal, and Windows desktop counter stays synced to the same live stock count.",
      },
      {
        title: "BOGO & Bill-Level Promotions",
        desc: "Run Buy-2-Get-1-Free offers, festive coupon codes, and loyalty point redemptions right at checkout.",
      },
      {
        title: "Inter-Branch Stock Transfers",
        desc: "Move grocery and FMCG stock across godowns and store branches with complete movement history.",
      },
    ],
    steps: [
      "Configure branches, counters, and staff permissions",
      "Connect barcode scanners, printers & Customer-Facing Displays",
      "Monitor live sales, low-stock alerts, and branch transfers",
    ],
  },
  clothing: {
    slug: "clothing",
    category: "Industry Solutions",
    title: "Textile, Garment & Apparel Store Software",
    subtitle: "Size, colour, material & pattern variants, size-ratio inwarding & thermal barcode tags.",
    description:
      "Purpose-built for textile showrooms and apparel retailers. Manage size-ratio supplier inwarding, print custom thermal barcode hangtags (40×20mm to 60×40mm), track damaged stock, and handle instant counter size exchanges.",
    heroImage: "/images/a2z/real/textile-hero.png",
    transparentHero: true,
    highlights: [
      {
        title: "Full Apparel Variant Matrix",
        desc: "Track stock by Size, Colour, Material, and Pattern—each with its own SKU, barcode, and MRP.",
      },
      {
        title: "Size-Ratio Purchase Inwarding",
        desc: "Inward assorted garment packs rapidly and print thermal barcode stickers straight from the purchase.",
      },
      {
        title: "Instant Exchanges & Damaged Stock",
        desc: "Handle size swaps cleanly with linked credit notes and isolate damaged items from sellable stock.",
      },
    ],
    steps: [
      "Set up apparel styles with Size, Colour & Pattern variants",
      "Inward purchases by size ratio and print thermal barcode labels",
      "Scan tags at the POS counter and process exchanges in one click",
    ],
  },
  wholesale: {
    slug: "wholesale",
    category: "Industry Solutions",
    title: "Wholesale & Distribution Billing Software",
    subtitle: "Bulk B2B GST invoicing, party credit limits, pending dues tracking & Wholesale A4 prints.",
    description:
      "Built for wholesalers, traders, and distributors. Generate B2B GST invoices with party GSTIN, manage credit limits and multi-invoice payment allocations, apply bulk rate tiers, and print clean Wholesale A4 bills.",
    heroImage: "/images/a2z/real/wholesale-billing.jpeg",
    transparentHero: false,
    highlights: [
      {
        title: "B2B GST & Wholesale A4 Prints",
        desc: "Print detailed Wholesale A4 tax invoices with party GSTIN, HSN summaries, and amount in words.",
      },
      {
        title: "Party Credit & Payment Allocation",
        desc: "Set customer credit limits, record part-payments across multiple bills, and track pending receivables.",
      },
      {
        title: "Bulk Pricing & Godown Stock",
        desc: "Apply wholesale rate tiers and transfer bulk stock cleanly between godowns and sales branches.",
      },
    ],
    steps: [
      "Add B2B party profiles with GSTIN and credit limits",
      "Create bulk wholesale GST invoices and print or share PDFs",
      "Track pending party dues, collections, and GSTR-1 B2B filings",
    ],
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
    category: "Business Management Solutions",
    title: readable,
    subtitle: `Explore ${readable} in Atriowings Billing Software for retail, textile, and wholesale businesses.`,
    description: `Streamline your daily operations with Atriowings Billing Software's ${readable} — engineered for paise-exact GST compliance, role-based access control, and real-time multi-counter PostgreSQL sync.`,
    heroImage: "/images/a2z/real/pos-terminal.jpeg",
    highlights: [
      {
        title: "GST & Non-GST Ready",
        desc: "Paise-exact CGST/SGST & IGST calculation with HSN/SAC lookup and multi-format printing.",
      },
      {
        title: "Real-Time PostgreSQL Sync",
        desc: "Web browser, Windows Desktop, and Android Mobile counters stay synchronized live.",
      },
      {
        title: "WhatsApp & SMS Sharing",
        desc: "Share formatted bill summaries via WhatsApp click-to-chat with direct desktop PDF reveal.",
      },
    ],
    steps: [
      "Sign in on Web, Windows Desktop, or Android Mobile",
      `Configure ${readable} for your branch and staff roles`,
      "Bill customers, track stock live, and export GSTR reports",
    ],
  };
}
