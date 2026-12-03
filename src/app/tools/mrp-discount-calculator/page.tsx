import type { Metadata } from "next";
import { MrpDiscountClient } from "@/components/sites/a2z/tools/MrpDiscountClient";
import { MRP_FAQS } from "@/components/sites/a2z/tools/mrpDiscountContent";

export const metadata: Metadata = {
  title: "MRP & Discount Calculator – Free Discount Calculator | Atriowings",
  description:
    "Calculate discounted prices, savings, successive discounts and GST breakdowns instantly with the free MRP & Discount Calculator from Atriowings.",
  alternates: {
    canonical: "/tools/mrp-discount-calculator",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "MRP & Discount Calculator – Free Discount Calculator | Atriowings",
    description:
      "Calculate final selling prices from MRP, reverse discount percentages, successive discounts, and GST-inclusive/exclusive breakdowns.",
    url: "/tools/mrp-discount-calculator",
    type: "website",
  },
};

export default function MrpDiscountCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "MRP & Discount Calculator",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "Free business calculator from Atriowings to calculate MRP discounts, customer savings, reverse discount percentages, successive discounts, and GST price breakdowns.",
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
            item: "/tools/mrp-discount-calculator",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "MRP & Discount Calculator",
            item: "/tools/mrp-discount-calculator",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: MRP_FAQS.map((faq) => ({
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
      <MrpDiscountClient />
    </>
  );
}
