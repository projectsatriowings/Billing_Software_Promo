"use client";

import { use } from "react";
import Link from "next/link";
import { PageShell } from "@/components/sites/vyapar/PageShell";

const COMPANY_PAGES: Record<string, { title: string; subtitle: string; body: string[] }> = {
  careers: {
    title: "Careers at Vyapar",
    subtitle: "Build technology that powers 1.5 Cr+ Indian small businesses.",
    body: [
      "We are a product-first team of engineers, designers, and MSME specialists working to make GST billing, accounting, and inventory management effortless across Bharat.",
      "Explore open roles across Engineering, Product Design, Customer Success, and Regional Sales in Bengaluru and across India.",
    ],
  },
  "contact-us": {
    title: "Contact Vyapar Support",
    subtitle: "We are here to help you 7 days a week in 9+ Indian languages.",
    body: [
      "Phone Support: +91-6364-444-752 / +91-9333-911-911 (Monday–Saturday 9 AM – 9 PM, Sunday 10 AM – 7 PM).",
      "Email Support: help@vyaparapp.in | Head Office: GGR Towers -3, 18/2B, Ambilipura Village, Varthur Hobli, Bengaluru, Karnataka 560103.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "Clear terms governing the use of Vyapar Billing & Accounting Software.",
    body: [
      "By downloading or using Vyapar on mobile or desktop, you agree to use the software for lawful business invoicing, inventory, and accounting purposes.",
      "Your business data remains 100% yours. Subscription renewals, trial periods, and multi-device sync entitlements follow your selected Silver or Gold plan.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "Your business data is encrypted, private, and never sold.",
    body: [
      "Vyapar uses bank-grade SSL encryption and secure cloud storage to protect your invoices, party ledgers, and GST filings.",
      "You retain full ownership of your business records and can export or delete backups at any time from your account settings.",
    ],
  },
};

export default function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const info = COMPANY_PAGES[slug] ?? {
    title: slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    subtitle: "Vyapar Company Information",
    body: ["Learn more about Vyapar's commitment to Indian small and medium businesses."],
  };

  return (
    <PageShell>
      <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">{info.title}</span>
          </div>

          <div className="bg-white border border-[#E9B1C8] rounded-3xl p-8 sm:p-10 shadow-xs space-y-5">
            <h1 className="text-[30px] sm:text-[38px] font-extrabold text-[#371024]">
              {info.title}
            </h1>
            <p className="text-[16px] font-medium text-[#723351]">{info.subtitle}</p>
            <div className="space-y-4 text-[15px] text-[#551F3A]/85 leading-relaxed pt-2 border-t border-[#E9B1C8]/50">
              {info.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="pt-4">
              <Link
                href="/"
                className="inline-block px-6 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14px] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
