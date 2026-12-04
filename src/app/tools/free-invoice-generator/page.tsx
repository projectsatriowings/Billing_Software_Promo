import type { Metadata } from "next";
import { InvoiceGeneratorClient } from "@/components/sites/a2z/tools/InvoiceGeneratorClient";
import { INVOICE_GENERATOR_FAQS } from "@/components/sites/a2z/tools/invoiceGeneratorContent";

export const metadata: Metadata = {
  title: "Free Invoice Generator – Create and Download Invoices | Atriowings",
  description:
    "Create professional invoices online for free with the Atriowings Invoice Generator. Add business details, products, discounts and optional GST, then download or print your invoice.",
  alternates: {
    canonical: "/tools/free-invoice-generator",
  },
  openGraph: {
    title: "Free Invoice Generator – Create and Download Invoices | Atriowings",
    description:
      "Create professional invoices online for free. Add business and customer details, items, discounts, and optional GST, then download PDF or print.",
    url: "/tools/free-invoice-generator",
    type: "website",
  },
};

export default function FreeInvoiceGeneratorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Free Invoice Generator",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        description:
          "Create professional invoices online for free with business details, line items, discounts, optional GST (CGST/SGST/IGST), live A4 preview, PDF download, and print.",
        url: "/tools/free-invoice-generator",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        publisher: {
          "@type": "Organization",
          name: "Atriowings",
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
            item: "/tools/free-invoice-generator",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Free Invoice Generator",
            item: "/tools/free-invoice-generator",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: INVOICE_GENERATOR_FAQS.map((faq) => ({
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
      <InvoiceGeneratorClient />
    </>
  );
}
