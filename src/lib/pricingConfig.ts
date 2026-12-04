export type PlanId = "standard" | "pro" | "premium";
export type BillingPeriod = "monthly" | "yearly";

export interface PlanLimits {
  branches: number;
  branchesLabel: string;
  countersPerBranch: number;
  countersLabel: string;
  users: number;
  usersLabel: string;
  productLimit: number | "unlimited";
  productsLabel: string;
}

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  badge: string;
  featured: boolean;
  monthlyPrice: number;
  yearlyPrice: number;
  yearlySavings: number;
  shortDescription: string;
  fullDescription: string;
  limits: PlanLimits;
  quickLimits: string[];
  featureHeading: string;
  cardFeatures: string[];
  ctaLabel: string;
}

export type FeatureAvailability = "included" | "addon" | "unavailable" | string;

export interface FeatureComparisonRow {
  feature: string;
  standard: FeatureAvailability;
  pro: FeatureAvailability;
  premium: FeatureAvailability;
}

export interface FeatureComparisonGroup {
  id: string;
  title: string;
  rows: FeatureComparisonRow[];
}

export type AddonPricingStatus = "unpublished" | "published";

export interface AddonItem {
  id: string;
  name: string;
  description: string;
  iconKey:
    | "smartphone"
    | "camera"
    | "monitor"
    | "briefcase"
    | "scan-text"
    | "trending-up"
    | "heart"
    | "upload"
    | "tag"
    | "file-check"
    | "arrow-left-right"
    | "wallet";
  eligiblePlans: ("standard" | "pro")[];
  includedInPlans: PlanId[];
  monthlyPrice: number;
  yearlyPrice: number;
  pricingStatus: AddonPricingStatus;
  usageCondition: string;
  usageAllowance?: string;
  extraUsagePolicy?: string;
  availabilityLabel: string;
}

export interface PricingFaqItem {
  q: string;
  a: string;
}

export const TRIAL_DURATION_DAYS = 7;

export const PRICING_TAX_NOTE = "All prices are in INR, before applicable taxes.";

export const BILLING_CONFIG = {
  monthlyLabel: "Monthly",
  yearlyLabel: "Yearly — Save 2 Months",
  yearlyOfferText: "Save the equivalent of 2 months with yearly billing.",
} as const;

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "standard",
    name: "Standard",
    badge: "STANDARD",
    featured: false,
    monthlyPrice: 599,
    yearlyPrice: 5990,
    yearlySavings: 599 * 12 - 5990, // ₹1,198
    shortDescription:
      "Everything you need to manage everyday billing, products and stock.",
    fullDescription:
      "Essential billing, inventory and business management tools for small retail businesses.",
    limits: {
      branches: 1,
      branchesLabel: "1 branch",
      countersPerBranch: 3,
      countersLabel: "Up to 3 counters",
      users: 2,
      usersLabel: "2 user logins",
      productLimit: 1000,
      productsLabel: "Upload up to 1,000 products",
    },
    quickLimits: ["1 branch", "3 counters", "2 users", "1,000 products"],
    featureHeading: "Included in Standard:",
    cardFeatures: [
      "Executive Dashboard",
      "POS Counter & Retail Billing",
      "Products & Categories",
      "Customer & Supplier Management",
      "Barcode & Inventory Hub",
      "Purchase & Accounts Management",
      "GST & Non-GST Billing + Basic Reports",
    ],
    ctaLabel: "Start 7-Day Free Trial",
  },
  {
    id: "pro",
    name: "Pro",
    badge: "MOST POPULAR",
    featured: true,
    monthlyPrice: 999,
    yearlyPrice: 9990,
    yearlySavings: 999 * 12 - 9990, // ₹1,998
    shortDescription:
      "Advanced tools for growing businesses managing multiple branches.",
    fullDescription:
      "Advanced billing and inventory management for growing retail businesses with multiple branches.",
    limits: {
      branches: 5,
      branchesLabel: "Up to 5 branches",
      countersPerBranch: 4,
      countersLabel: "Up to 4 counters per branch",
      users: 5,
      usersLabel: "Up to 5 user logins",
      productLimit: 7000,
      productsLabel: "Upload up to 7,000 products",
    },
    quickLimits: [
      "Up to 5 branches",
      "4 counters per branch",
      "Up to 5 users",
      "7,000 products",
    ],
    featureHeading: "Everything in Standard, plus:",
    cardFeatures: [
      "Phone as Scanner",
      "Stock Transfer",
      "GST Filing & Compliance",
      "Discounts & Offers",
      "Advanced Reports",
      "Sales Analysis & Analytics",
      "User & Branch Management",
    ],
    ctaLabel: "Start 7-Day Free Trial",
  },
  {
    id: "premium",
    name: "Premium",
    badge: "PREMIUM",
    featured: false,
    monthlyPrice: 1999,
    yearlyPrice: 19990,
    yearlySavings: 1999 * 12 - 19990, // ₹3,998
    shortDescription:
      "Complete billing, inventory and business management for larger operations.",
    fullDescription:
      "A complete business management solution for larger retail operations and multi-branch businesses.",
    limits: {
      branches: 9,
      branchesLabel: "Up to 9 branches",
      countersPerBranch: 6,
      countersLabel: "Up to 6 counters per branch",
      users: 9,
      usersLabel: "Up to 9 user logins",
      productLimit: "unlimited",
      productsLabel: "Unlimited product uploads",
    },
    quickLimits: [
      "Up to 9 branches",
      "6 counters per branch",
      "Up to 9 users",
      "Unlimited products",
    ],
    featureHeading: "Everything in Standard and Pro, plus:",
    cardFeatures: [
      "POS Camera Scanner",
      "Customer Screen",
      "Wholesale Billing",
      "Photo to Excel (Invoice OCR)",
      "Stock Report & Movement Insights",
      "Expense Management",
      "Customer Loyalty Management",
    ],
    ctaLabel: "Start 7-Day Free Trial",
  },
];

export const FEATURE_COMPARISON_GROUPS: FeatureComparisonGroup[] = [
  {
    id: "billing-pos",
    title: "1. Billing & POS",
    rows: [
      {
        feature: "POS Counter & Retail Billing",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "GST & Non-GST Billing",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Customer Management",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Discounts & Offers",
        standard: "addon",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Wholesale Billing",
        standard: "addon",
        pro: "addon",
        premium: "included",
      },
      {
        feature: "Customer Screen",
        standard: "addon",
        pro: "addon",
        premium: "included",
      },
      {
        feature: "Customer Loyalty Management",
        standard: "addon",
        pro: "addon",
        premium: "included",
      },
    ],
  },
  {
    id: "product-inventory",
    title: "2. Product & Inventory",
    rows: [
      {
        feature: "Products & Categories",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Barcode Management",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Inventory Hub & Stock Adjustments",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Phone as Scanner",
        standard: "addon",
        pro: "included",
        premium: "included",
      },
      {
        feature: "POS Camera Scanner",
        standard: "addon",
        pro: "addon",
        premium: "included",
      },
      {
        feature: "Stock Transfer",
        standard: "addon",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Extra Product Import",
        standard: "addon",
        pro: "addon",
        premium: "Unlimited Included",
      },
    ],
  },
  {
    id: "purchase-supplier",
    title: "3. Purchase & Supplier Management",
    rows: [
      {
        feature: "Purchase Management",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Supplier Management",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Photo to Excel (Invoice OCR)",
        standard: "addon",
        pro: "addon",
        premium: "included",
      },
    ],
  },
  {
    id: "gst-compliance",
    title: "4. GST & Compliance",
    rows: [
      {
        feature: "Accounts & Finance",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "GST Filing & Compliance",
        standard: "addon",
        pro: "included",
        premium: "included",
      },
    ],
  },
  {
    id: "reports-analytics",
    title: "5. Reports & Analytics",
    rows: [
      {
        feature: "Executive Dashboard",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Basic Reports",
        standard: "included",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Advanced Reports",
        standard: "unavailable",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Sales Analysis & Analytics",
        standard: "unavailable",
        pro: "included",
        premium: "included",
      },
      {
        feature: "Stock Report & Movement Insights",
        standard: "addon",
        pro: "addon",
        premium: "included",
      },
    ],
  },
  {
    id: "branch-user",
    title: "6. Branch & User Management",
    rows: [
      {
        feature: "User & Branch Management",
        standard: "unavailable",
        pro: "included",
        premium: "included",
      },
    ],
  },
  {
    id: "advanced-tools",
    title: "7. Advanced Tools",
    rows: [
      {
        feature: "Expense Management",
        standard: "addon",
        pro: "addon",
        premium: "included",
      },
    ],
  },
  {
    id: "plan-limits",
    title: "8. Plan Limits",
    rows: [
      {
        feature: "Branches",
        standard: "1 branch",
        pro: "Up to 5 branches",
        premium: "Up to 9 branches",
      },
      {
        feature: "Counters per branch",
        standard: "Up to 3 counters",
        pro: "Up to 4 counters",
        premium: "Up to 6 counters",
      },
      {
        feature: "User logins",
        standard: "2 user logins",
        pro: "Up to 5 user logins",
        premium: "Up to 9 user logins",
      },
      {
        feature: "Product uploads",
        standard: "Up to 1,000 products",
        pro: "Up to 7,000 products",
        premium: "Unlimited",
      },
    ],
  },
];

export const ADDON_CATALOGUE: AddonItem[] = [
  {
    id: "phone-as-scanner",
    name: "Phone as Scanner",
    description: "Use a smartphone camera to scan product barcodes straight into your billing counter.",
    iconKey: "smartphone",
    eligiblePlans: ["standard"],
    includedInPlans: ["pro", "premium"],
    monthlyPrice: 149,
    yearlyPrice: 1490,
    pricingStatus: "published",
    usageCondition: "Per registered device",
    availabilityLabel: "Optional Add-on for Standard · Included in Pro & Premium",
  },
  {
    id: "pos-camera-scanner",
    name: "POS Camera Scanner",
    description: "Scan barcodes directly from a connected POS webcam or camera at checkout.",
    iconKey: "camera",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 299,
    yearlyPrice: 2990,
    pricingStatus: "published",
    usageCondition: "Per counter/device",
    availabilityLabel: "Optional Add-on for Standard & Pro · Included in Premium",
  },
  {
    id: "customer-screen",
    name: "Customer Screen",
    description: "Show live bill items, discounts, and payable totals on a customer-facing display.",
    iconKey: "monitor",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 199,
    yearlyPrice: 1990,
    pricingStatus: "published",
    usageCondition: "Per counter/display",
    availabilityLabel: "Optional Add-on for Standard & Pro · Included in Premium",
  },
  {
    id: "wholesale-billing",
    name: "Wholesale Billing",
    description: "Create B2B wholesale invoices with bulk quantity pricing and party billing.",
    iconKey: "briefcase",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 299,
    yearlyPrice: 2990,
    pricingStatus: "published",
    usageCondition: "Per business account",
    availabilityLabel: "Optional Add-on for Standard & Pro · Included in Premium",
  },
  {
    id: "photo-to-excel",
    name: "Photo to Excel (OCR)",
    description: "Extract supplier bill items from invoice photos into structured purchase entries.",
    iconKey: "scan-text",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 399,
    yearlyPrice: 3990,
    pricingStatus: "published",
    usageCondition: "Includes up to 100 invoice pages/month",
    usageAllowance: "Up to 100 invoice pages/month",
    extraUsagePolicy: "Additional OCR pages beyond 100/month are priced separately.",
    availabilityLabel: "Optional Add-on for Standard & Pro · Included in Premium",
  },
  {
    id: "stock-report-insights",
    name: "Stock Report & Movement Insights",
    description: "Track fast-moving, slow-moving, and low-stock items across your inventory.",
    iconKey: "trending-up",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 199,
    yearlyPrice: 1990,
    pricingStatus: "published",
    usageCondition: "Per business account",
    availabilityLabel: "Optional Add-on for Standard & Pro · Included in Premium",
  },
  {
    id: "customer-loyalty",
    name: "Customer Loyalty Management",
    description: "Reward repeat customers with points and loyalty tracking at checkout.",
    iconKey: "heart",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 299,
    yearlyPrice: 2990,
    pricingStatus: "published",
    usageCondition: "Per business account",
    availabilityLabel: "Optional Add-on for Standard & Pro · Included in Premium",
  },
  {
    id: "extra-product-import",
    name: "Extra Product Import",
    description: "Expand your product upload capacity beyond your base Standard or Pro plan limit.",
    iconKey: "upload",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 199,
    yearlyPrice: 1990,
    pricingStatus: "published",
    usageCondition: "Per additional 5,000 product records",
    usageAllowance: "+5,000 product records",
    availabilityLabel: "Optional Add-on for Standard & Pro · Unlimited in Premium",
  },
  {
    id: "discounts-offers",
    name: "Discounts & Offers",
    description: "Configure promotional discounts and item-level or bill-level offers.",
    iconKey: "tag",
    eligiblePlans: ["standard"],
    includedInPlans: ["pro", "premium"],
    monthlyPrice: 149,
    yearlyPrice: 1490,
    pricingStatus: "published",
    usageCondition: "Per business account",
    availabilityLabel: "Optional Add-on for Standard · Included in Pro & Premium",
  },
  {
    id: "gst-filing-compliance",
    name: "GST Filing & Compliance",
    description:
      "Software functionality for structured GST compliance summaries and tax reports (does not include statutory filing services, government fees, or professional tax services).",
    iconKey: "file-check",
    eligiblePlans: ["standard"],
    includedInPlans: ["pro", "premium"],
    monthlyPrice: 299,
    yearlyPrice: 2990,
    pricingStatus: "published",
    usageCondition: "Per business account (software functionality only)",
    availabilityLabel: "Optional Add-on for Standard · Included in Pro & Premium",
  },
  {
    id: "stock-transfer",
    name: "Stock Transfer",
    description: "Move inventory smoothly between branches and track stock transfer history.",
    iconKey: "arrow-left-right",
    eligiblePlans: ["standard"],
    includedInPlans: ["pro", "premium"],
    monthlyPrice: 199,
    yearlyPrice: 1990,
    pricingStatus: "published",
    usageCondition: "Per business account",
    availabilityLabel: "Optional Add-on for Standard · Included in Pro & Premium",
  },
  {
    id: "expense-management",
    name: "Expense Management",
    description: "Record and categorize daily store expenses alongside your billing accounts.",
    iconKey: "wallet",
    eligiblePlans: ["standard", "pro"],
    includedInPlans: ["premium"],
    monthlyPrice: 199,
    yearlyPrice: 1990,
    pricingStatus: "published",
    usageCondition: "Per business account",
    availabilityLabel: "Optional Add-on for Standard & Pro · Included in Premium",
  },
];

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    q: "What is included in the Standard plan?",
    a: "Standard (₹599/month or ₹5,990/year) includes Executive Dashboard, POS Counter & Retail Billing, Products & Categories, Customer Management, Barcode Management, Inventory Hub & Stock Adjustments, Purchase Management, Supplier Management, Accounts & Finance, GST & Non-GST Billing, and Basic Reports for 1 branch, up to 3 counters, 2 user logins, and up to 1,000 products.",
  },
  {
    q: "What is the difference between Standard and Pro?",
    a: "Pro (₹999/month or ₹9,990/year) includes everything in Standard plus Phone as Scanner, Stock Transfer, GST Filing & Compliance, Discounts & Offers, Advanced Reports, Sales Analysis & Analytics, and User & Branch Management. It also increases limits to up to 5 branches, 4 counters per branch, 5 user logins, and 7,000 products.",
  },
  {
    q: "What additional features are available in Premium?",
    a: "Premium (₹1,999/month or ₹19,990/year) includes everything in Standard and Pro plus POS Camera Scanner, Customer Screen, Wholesale Billing, Photo to Excel (Invoice OCR), Stock Report & Movement Insights, Expense Management, and Customer Loyalty Management—along with up to 9 branches, 6 counters per branch, 9 user logins, and unlimited product uploads.",
  },
  {
    q: "Can I purchase individual add-ons?",
    a: "Yes. Eligible features not already included in your Standard or Pro plan can be added individually (from ₹149/month or ₹1,490/year, before applicable taxes) without upgrading your entire subscription. Premium already includes the complete feature suite.",
  },
  {
    q: "Can I upgrade my subscription later?",
    a: "Yes, you can move from Standard to Pro or Premium as your store grows. Please contact our support or sales team through the enquiry flow to arrange a plan upgrade for your account.",
  },
  {
    q: "Is yearly billing available?",
    a: "Yes. Yearly billing is available on all three plans—Standard (₹5,990/year, saving ₹1,198), Pro (₹9,990/year, saving ₹1,998), and Premium (₹19,990/year, saving ₹3,998). That saves the equivalent of 2 months compared to monthly billing.",
  },
  {
    q: "Does every plan include a 7-day free trial?",
    a: "Yes, Standard, Pro, and Premium all offer a 7-day free trial so you can evaluate the billing and inventory tools before choosing a subscription. Click Start 7-Day Free Trial to request onboarding.",
  },
  {
    q: "How many branches can I manage?",
    a: "Standard supports 1 branch, Pro supports up to 5 branches, and Premium supports up to 9 branches.",
  },
  {
    q: "How many products can I upload?",
    a: "Standard supports up to 1,000 products, Pro supports up to 7,000 products, and Premium includes unlimited product uploads. Standard and Pro users can also enquire about the Extra Product Import add-on.",
  },
  {
    q: "Can I add more users or counters?",
    a: "Standard includes 2 user logins and up to 3 counters, Pro includes up to 5 user logins and 4 counters per branch, and Premium includes up to 9 user logins and 6 counters per branch. If your business needs a custom configuration beyond these limits, please reach out via our enquiry form.",
  },
];

export function formatRupees(amount: number): string {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}
