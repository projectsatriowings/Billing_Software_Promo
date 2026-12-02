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
  title: "Best GST Billing Software for Small Businesses (2026) | Vyapar",
  description:
    "Vyapar GST billing software for Indian small businesses offers offline billing, GSTR reports, stock tracking, payment reminders, multi-device sync. Try free basic billing on mobile app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-white text-[#111111] font-sans">
        {children}
      </body>
    </html>
  );
}
