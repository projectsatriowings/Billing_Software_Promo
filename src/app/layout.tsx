import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atriowings Billing Software — GST Billing, POS, Inventory & Wholesale Software",
  description:
    "Atriowings Billing Software helps retail stores, supermarkets, textile shops, and wholesalers manage GST & non-GST billing, inventory, variants, receivables, and GSTR reports on Web, Windows Desktop, and Android.",
  icons: {
    icon: "/images/a2z/atriowings-favicon.png",
    apple: "/images/a2z/atriowings-favicon.png",
  },
  openGraph: {
    title: "Atriowings Billing Software — GST Billing, POS, Inventory & Wholesale Software",
    description:
      "Manage GST and non-GST invoicing, barcode POS, size/colour variants, customer receivables, UPI/card payments, and GSTR-1/2B/3B reporting with Atriowings Billing Software.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-white text-[#371024] font-sans">
        {children}
      </body>
    </html>
  );
}
