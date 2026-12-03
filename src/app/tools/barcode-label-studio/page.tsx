import type { Metadata } from "next";
import { BarcodeLabelClient } from "@/components/sites/a2z/tools/BarcodeLabelClient";
import { BARCODE_STUDIO_FAQS } from "@/components/sites/a2z/tools/barcodeLabelContent";

export const metadata: Metadata = {
  title: "Free Barcode & Product Label Generator | Atriowings",
  description:
    "Create product barcodes, QR codes and printable retail labels with the free Barcode & Product Label Studio from Atriowings. Customize product details and print multiple labels easily.",
  alternates: {
    canonical: "/tools/barcode-label-studio",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Free Barcode & Product Label Generator | Atriowings",
    description:
      "Generate CODE 128, EAN-13, UPC-A, and QR Code labels for products, customize dimensions and pricing details, and print single or multi-label sheets.",
    url: "/tools/barcode-label-studio",
    type: "website",
  },
};

export default function BarcodeLabelStudioPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Barcode & Product Label Studio",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        description:
          "Free client-side barcode and product label studio from Atriowings supporting CODE 128, EAN-13, UPC-A, QR Code, custom label dimensions, PNG/SVG/PDF export, and multi-label sheet printing.",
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
            item: "/tools/barcode-label-studio",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Barcode & Product Label Studio",
            item: "/tools/barcode-label-studio",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: BARCODE_STUDIO_FAQS.map((faq) => ({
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
      <BarcodeLabelClient />
    </>
  );
}
