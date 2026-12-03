import type { Metadata } from "next";
import { AmountToWordsClient } from "@/components/sites/a2z/tools/AmountToWordsClient";
import { AMOUNT_TO_WORDS_FAQS } from "@/components/sites/a2z/tools/amountToWordsContent";

export const metadata: Metadata = {
  title: "Amount to Words Converter – Free Rupees to Words Tool | Atriowings",
  description:
    "Convert numbers into words instantly with the free Amount to Words Converter. Supports Indian Rupees, Paise, Lakhs and Crores for invoices, cheques and business payments.",
  alternates: {
    canonical: "/tools/amount-to-words-converter",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Amount to Words Converter – Free Rupees to Words Tool | Atriowings",
    description:
      "Convert numerical amounts into Indian Rupees, Paise, Lakhs, and Crores—plus USD, EUR, and GBP—with Standard, Cheque, and With Paise formats.",
    url: "/tools/amount-to-words-converter",
    type: "website",
  },
};

export default function AmountToWordsConverterPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Amount to Words Converter",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "Free business utility from Atriowings to convert numeric amounts into Indian Rupees, Paise, Lakhs, and Crores as well as USD, EUR, and GBP.",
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
            item: "/tools/amount-to-words-converter",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Amount to Words Converter",
            item: "/tools/amount-to-words-converter",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: AMOUNT_TO_WORDS_FAQS.map((faq) => ({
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
      <AmountToWordsClient />
    </>
  );
}
