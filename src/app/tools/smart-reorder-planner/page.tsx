import type { Metadata } from "next";
import { SmartReorderClient } from "@/components/sites/a2z/tools/SmartReorderClient";
import { REORDER_FAQS } from "@/components/sites/a2z/tools/smartReorderContent";

export const metadata: Metadata = {
  title: "Smart Reorder Planner – Free Inventory Reorder Calculator | Atriowings",
  description:
    "Calculate reorder points, safety stock, stock coverage and recommended purchase quantities with the free Smart Reorder Planner from Atriowings.",
  alternates: {
    canonical: "/tools/smart-reorder-planner",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Smart Reorder Planner – Free Inventory Reorder Calculator | Atriowings",
    description:
      "Determine when to reorder products, how much stock to buy, days of stock remaining, safety stock, and estimated purchase cost.",
    url: "/tools/smart-reorder-planner",
    type: "website",
  },
};

export default function SmartReorderPlannerPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Smart Reorder Planner",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "Free inventory reorder calculator from Atriowings to determine reorder points, safety stock, days of stock remaining, MOQ/pack-size adjusted order quantities, and estimated reorder cost.",
        publisher: {
          "@type": "Organization",
          name: "Atriowings",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Atriowings Tools",
            item: "/tools/smart-reorder-planner",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Smart Reorder Planner",
            item: "/tools/smart-reorder-planner",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: REORDER_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SmartReorderClient />
    </>
  );
}
