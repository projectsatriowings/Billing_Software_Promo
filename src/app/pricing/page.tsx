import type { Metadata } from "next";
import { PricingClient } from "@/components/sites/a2z/PricingClient";

export const metadata: Metadata = {
  title: "Plans & Pricing — Standard, Pro & Premium | Atriowings Billing Software",
  description:
    "Simple plans for every stage of your business. Compare Standard (₹599/mo), Pro (₹999/mo), and Premium (₹1,999/mo), save 2 months with yearly billing, and start a 7-day free trial.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Plans & Pricing | Atriowings Billing Software",
    description:
      "Choose a plan, add only what you need, and upgrade when your business grows. 7-day free trial on Standard, Pro, and Premium.",
    url: "/pricing",
    type: "website",
  },
};

export default function PricingPage() {
  return <PricingClient />;
}
