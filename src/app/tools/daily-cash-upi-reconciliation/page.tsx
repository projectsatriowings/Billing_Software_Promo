import type { Metadata } from "next";
import { DailyReconciliationClient } from "@/components/sites/a2z/tools/DailyReconciliationClient";
import { RECONCILIATION_FAQS } from "@/components/sites/a2z/tools/dailyReconciliationContent";

export const metadata: Metadata = {
  title: "Daily Cash & UPI Reconciliation Calculator – Free Business Tool | Atriowings",
  description:
    "Reconcile daily cash, UPI and card collections with the free Atriowings Daily Cash & UPI Reconciliation tool. Calculate cash shortages, surpluses and payment differences.",
  alternates: {
    canonical: "/tools/daily-cash-upi-reconciliation",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Daily Cash & UPI Reconciliation Calculator – Free Business Tool | Atriowings",
    description:
      "Calculate your daily cash balance, reconcile UPI and card collections, count cash denominations, and identify payment differences in minutes.",
    url: "/tools/daily-cash-upi-reconciliation",
    type: "website",
  },
};

export default function DailyCashUpiReconciliationPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Daily Cash & UPI Reconciliation",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "Free business utility from Atriowings to reconcile daily opening cash, drawer cash movements, cash denominations, UPI collections, and card terminal totals.",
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
            item: "/tools/daily-cash-upi-reconciliation",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Daily Cash & UPI Reconciliation",
            item: "/tools/daily-cash-upi-reconciliation",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: RECONCILIATION_FAQS.map((faq) => ({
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
      <DailyReconciliationClient />
    </>
  );
}
