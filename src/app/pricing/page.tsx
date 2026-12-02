"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PageShell } from "@/components/sites/vyapar/PageShell";

const COMPARISON_ROWS = [
  { feature: "Unlimited GST & Non-GST Invoices", silver: true, gold: true },
  { feature: "Sync Data Across Devices (Mobile + Desktop)", silver: false, gold: true },
  { feature: "Multiple Businesses / Firms", silver: "Up to 1", gold: "Up to 3" },
  { feature: "Multiple Users & Role-Based Permissions", silver: false, gold: true },
  { feature: "GSTR-1, GSTR-2, GSTR-3B & JSON Export", silver: true, gold: true },
  { feature: "E-Invoice & E-Way Bill Generation", silver: "Limited", gold: "Unlimited" },
  { feature: "WhatsApp Payment Reminders & Auto-Share", silver: true, gold: true },
  { feature: "Online Store & Barcode / Thermal Printing", silver: true, gold: true },
  { feature: "Priority Phone & WhatsApp Support", silver: true, gold: true },
];

export default function PricingPage() {
  const [duration, setDuration] = useState<"1y" | "3y">("1y");
  const [device, setDevice] = useState<"desktop_mobile" | "desktop">("desktop_mobile");

  const silverPrice =
    duration === "1y"
      ? device === "desktop_mobile"
        ? "₹3,399"
        : "₹2,999"
      : device === "desktop_mobile"
      ? "₹7,899"
      : "₹6,999";

  const goldPrice =
    duration === "1y"
      ? device === "desktop_mobile"
        ? "₹4,999"
        : "₹3,999"
      : device === "desktop_mobile"
      ? "₹11,499"
      : "₹9,499";

  return (
    <PageShell>
      <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Pricing</span>
          </div>

          <div className="text-center max-w-[760px] mx-auto space-y-4 mb-10">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
              Transparent Plans
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-tight">
              Simple, Affordable Pricing for Every Business
            </h1>
            <p className="text-[15.5px] text-[#551F3A]/85">
              Start free on mobile, or upgrade to Silver or Gold for full Desktop &amp; Multi-Device
              GST billing power.
            </p>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <div className="inline-flex rounded-xl bg-white border border-[#CC8BA6] p-1">
              <button
                type="button"
                onClick={() => setDuration("1y")}
                className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  duration === "1y" ? "bg-[#904C6B] text-white" : "text-[#551F3A]"
                }`}
              >
                1 Year Plan
              </button>
              <button
                type="button"
                onClick={() => setDuration("3y")}
                className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  duration === "3y" ? "bg-[#904C6B] text-white" : "text-[#551F3A]"
                }`}
              >
                3 Years (Save 22%)
              </button>
            </div>

            <div className="inline-flex rounded-xl bg-white border border-[#CC8BA6] p-1">
              <button
                type="button"
                onClick={() => setDevice("desktop_mobile")}
                className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  device === "desktop_mobile" ? "bg-[#551F3A] text-white" : "text-[#551F3A]"
                }`}
              >
                Desktop + Mobile
              </button>
              <button
                type="button"
                onClick={() => setDevice("desktop")}
                className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  device === "desktop" ? "bg-[#551F3A] text-white" : "text-[#551F3A]"
                }`}
              >
                Desktop Only
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1040px] mx-auto">
            {/* Free Mobile */}
            <div className="bg-white border border-[#E9B1C8] rounded-3xl p-7 flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/30 px-3 py-1 rounded-full">
                  Starter
                </span>
                <h2 className="text-[22px] font-extrabold text-[#371024] mt-4">Basic Mobile</h2>
                <p className="text-[13.5px] text-[#551F3A]/80 mt-1">
                  Essential GST invoicing on Android &amp; iOS.
                </p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-[36px] font-extrabold text-[#371024]">Free</span>
                  <span className="text-[13px] text-[#723351]">/ forever</span>
                </div>
                <ul className="mt-6 space-y-3 text-[14px] text-[#551F3A]">
                  {[
                    "Create & share GST invoices",
                    "Basic inventory tracking",
                    "Payment reminders via WhatsApp",
                    "Offline billing support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/login"
                className="mt-8 block text-center py-3 rounded-xl border border-[#904C6B] text-[#723351] font-semibold text-[14.5px] hover:bg-[#E9B1C8]/20 transition-colors"
              >
                Start Free on Mobile
              </Link>
            </div>

            {/* Silver */}
            <div className="bg-white border-2 border-[#CC8BA6] rounded-3xl p-7 flex flex-col justify-between shadow-md">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
                  Popular
                </span>
                <h2 className="text-[22px] font-extrabold text-[#371024] mt-4">Silver Plan</h2>
                <p className="text-[13.5px] text-[#551F3A]/80 mt-1">
                  Complete GST billing for single-owner businesses.
                </p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-[36px] font-extrabold text-[#371024]">{silverPrice}</span>
                  <span className="text-[13px] text-[#723351]">
                    / {duration === "1y" ? "year" : "3 years"}
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-[14px] text-[#551F3A]">
                  {[
                    "Unlimited GST & non-GST invoices",
                    "Thermal & A4 invoice printing",
                    "GSTR-1, GSTR-2 & GSTR-3B reports",
                    "Barcode generation & scanning",
                    "Online store & catalog sharing",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/login"
                className="mt-8 block text-center py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] transition-colors"
              >
                Choose Silver Plan
              </Link>
            </div>

            {/* Gold */}
            <div className="bg-[#371024] text-white rounded-3xl p-7 flex flex-col justify-between shadow-xl border border-[#723351]">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                  Best Value
                </span>
                <h2 className="text-[22px] font-extrabold mt-4">Gold Plan</h2>
                <p className="text-[13.5px] text-[#E9B1C8]/85 mt-1">
                  Multi-user, multi-firm, &amp; unlimited cloud sync.
                </p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-[36px] font-extrabold">{goldPrice}</span>
                  <span className="text-[13px] text-[#E9B1C8]">
                    / {duration === "1y" ? "year" : "3 years"}
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-[14px] text-[#E9B1C8]/95">
                  {[
                    "Everything in Silver Plan",
                    "Real-time multi-device cloud sync",
                    "Multiple users & staff permissions",
                    "Up to 3 firms / companies",
                    "Unlimited e-Invoices & e-Way bills",
                    "Dedicated priority support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/login"
                className="mt-8 block text-center py-3 rounded-xl bg-[#E9B1C8] hover:bg-[#CC8BA6] text-[#371024] font-bold text-[14.5px] transition-colors"
              >
                Choose Gold Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="w-full bg-white py-14 md:py-20 border-t border-[#E9B1C8]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024] text-center mb-8">
            Compare Silver vs Gold Features
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E9B1C8]/25 text-[#371024] text-[14px] font-bold">
                  <th className="p-4">Feature</th>
                  <th className="p-4 text-center">Silver</th>
                  <th className="p-4 text-center bg-[#551F3A] text-white">Gold</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9B1C8]/60 text-[14px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#E9B1C8]/10">
                    <td className="p-4 font-medium text-[#371024]">{row.feature}</td>
                    <td className="p-4 text-center text-[#551F3A]">
                      {typeof row.silver === "boolean" ? (
                        row.silver ? (
                          <Check className="w-5 h-5 text-[#904C6B] mx-auto" />
                        ) : (
                          <Minus className="w-5 h-5 text-[#CC8BA6] mx-auto" />
                        )
                      ) : (
                        <span className="font-semibold">{row.silver}</span>
                      )}
                    </td>
                    <td className="p-4 text-center bg-[#E9B1C8]/10 text-[#371024]">
                      {typeof row.gold === "boolean" ? (
                        row.gold ? (
                          <Check className="w-5 h-5 text-[#723351] mx-auto" />
                        ) : (
                          <Minus className="w-5 h-5 text-[#CC8BA6] mx-auto" />
                        )
                      ) : (
                        <span className="font-bold text-[#723351]">{row.gold}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
