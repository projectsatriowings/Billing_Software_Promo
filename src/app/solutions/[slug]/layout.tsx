import type { Metadata } from "next";
import { getSolutionPage } from "@/components/sites/a2z/pageContent";

const INDUSTRY_METADATA: Record<string, { title: string; description: string }> = {
  supermarket: {
    title: "Grocery & Supermarket Billing Software — Atriowings Billing Software",
    description:
      "The Living Supermarket: barcode billing, organised product catalogue, multi-branch stock transfers, BOGO promotions, supplier purchases, and GSTR-1/2B/3B reporting.",
  },
  "provision-store": {
    title: "Provision & General Store Billing & Credit Ledger — Atriowings Billing Software",
    description:
      "The Digital Shop Ledger: fast counter billing for loose goods (kg/grams) and FMCG items, customer credit ledger, purchase history, supplier records, and payment tracking.",
  },
  kirana: {
    title: "Provision & General Store Billing & Credit Ledger — Atriowings Billing Software",
    description:
      "The Digital Shop Ledger: fast counter billing for loose goods (kg/grams) and FMCG items, customer credit ledger, purchase history, supplier records, and payment tracking.",
  },
  departmental: {
    title: "Departmental Store Inventory & Billing Software — Atriowings Billing Software",
    description:
      "The Multi-Category Universe: multi-level product categories, central inventory hub, shelf replenishment alerts, barcode billing, purchases, and category sales reporting.",
  },
  "fruits-vegetables": {
    title: "Fruits & Vegetables Mart Weighing & Billing Software — Atriowings Billing Software",
    description:
      "Fresh Produce in Motion: loose goods in kg and grams, electronic weighing scale integration, daily rate updates, touch speed keys, and fresh stock management.",
  },
  minimart: {
    title: "Mini Mart & Convenience Store Quick Checkout — Atriowings Billing Software",
    description:
      "The Quick Checkout Experience: rapid barcode lookup, dynamic UPI QR and Cash/Card split settlement, thermal receipts, and cashier shift day closing.",
  },
  retail: {
    title: "Retail POS Counter Billing Command Centre — Atriowings Billing Software",
    description:
      "The Billing Command Centre: multi-counter cashier billing, barcode scanning, split payment tenders, linked returns and exchanges, and multi-format GST/Non-GST printing.",
  },
  clothing: {
    title: "Textile & Garment Billing Software — Atriowings Billing Software",
    description:
      "From Fabric to Finished Sale: size and colour variants, size-ratio inwarding, fabric inward in metres with shrinkage %, job work, customer tailoring measurements, and retail plus wholesale B2B billing.",
  },
  restaurant: {
    title: "Restaurant, Cafe & Cloud Kitchen Billing Software — Atriowings Billing Software",
    description:
      "Table QR ordering, live multi-station Kitchen Display System (KDS) & KOT, token-based takeaway billing, CGST/SGST thermal receipts, and UPI/Card settlement.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (INDUSTRY_METADATA[slug]) {
    return INDUSTRY_METADATA[slug];
  }

  const page = getSolutionPage(slug);
  return {
    title: `${page.title} — Atriowings Billing Software`,
    description: page.description,
  };
}

export default function SolutionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
