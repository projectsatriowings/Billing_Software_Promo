import type { Metadata } from "next";
import { DiscountProfitAnalyzerClient } from "@/components/sites/a2z/tools/DiscountProfitAnalyzerClient";
import { TOOL_FAQS } from "@/components/sites/a2z/tools/discountProfitContent";

export const metadata: Metadata = {
  title: "Discount & Profit Impact Calculator – Free Business Tool | Atriowings",
  description:
    "Calculate product discounts, selling prices, profit margins and profit impact with the free Discount & Profit Impact Analyzer from Atriowings.",
  alternates: {
    canonical: "/tools/discount-profit-impact-analyzer",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Discount & Profit Impact Calculator – Free Business Tool | Atriowings",
    description:
      "Understand how discounts affect your product selling price, profit and profit margin, and find the maximum discount you can offer without making a loss.",
    url: "/tools/discount-profit-impact-analyzer",
    type: "website",
  },
};

export default function DiscountProfitImpactAnalyzerPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Discount & Profit Impact Analyzer",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "Free business utility from Atriowings to calculate discount amounts, discounted selling price, profit per unit, profit margin, markup, and maximum discount without loss.",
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
            item: "/tools/discount-profit-impact-analyzer",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Discount & Profit Impact Analyzer",
            item: "/tools/discount-profit-impact-analyzer",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: TOOL_FAQS.map((faq) => ({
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
      <DiscountProfitAnalyzerClient />
    </>
  );
}
