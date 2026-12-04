"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { ScrollReveal } from "@/components/sites/a2z/motion/ScrollReveal";

const COMPARISON_ROWS = [
  { feature: "Unlimited GST & Non-GST Invoices (CGST/SGST & IGST)", starter: true, silver: true, gold: true },
  { feature: "58mm / 80mm Thermal, A4, A5 & Wholesale A4 PDFs", starter: "58mm / A4", silver: "All Formats", gold: "All Formats" },
  { feature: "Size, Colour, Material & Pattern Variant Matrix", starter: false, silver: true, gold: true },
  { feature: "Thermal Barcode Labels (40×20mm to 60×40mm) & Scanner", starter: false, silver: true, gold: true },
  { feature: "GSTR-1 (9B), GSTR-2B ITC & GSTR-3B Reports", starter: "Basic Summary", silver: true, gold: true },
  { feature: "WhatsApp Click-to-Chat & SMS Gateway Sharing", starter: true, silver: true, gold: true },
  { feature: "Customer-Facing Display (CFD) & Card Terminal Bridge", starter: false, silver: true, gold: true },
  { feature: "5-Role Staff Access Control (Owner to Counter)", starter: "Single User", silver: "Up to 3 Staff", gold: "Unlimited Staff" },
  { feature: "Multi-Branch Stock Transfers & Centralized Sync", starter: false, silver: false, gold: true },
  { feature: "OCR Supplier Bill Converter & Size-Ratio Inwarding", starter: false, silver: false, gold: true },
  { feature: "Tailoring Orders, Measurements & Worker Job Works", starter: false, silver: false, gold: true },
  { feature: "PostgreSQL CLI Backup & Priority Onboarding Support", starter: false, silver: true, gold: true },
];

export default function PricingPage() {
  const [duration, setDuration] = useState<"1y" | "3y">("1y");
  const [device, setDevice] = useState<"all_platforms" | "web_desktop">("all_platforms");

  const silverPrice =
    duration === "1y"
      ? device === "all_platforms"
        ? "₹3,399"
        : "₹2,999"
      : device === "all_platforms"
      ? "₹7,899"
      : "₹6,999";

  const goldPrice =
    duration === "1y"
      ? device === "all_platforms"
        ? "₹4,999"
        : "₹3,999"
      : device === "all_platforms"
      ? "₹11,499"
      : "₹9,499";

  return (
    <PageShell>
      {(openDownload) => (
        <>
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
                <Link href="/" className="hover:underline font-medium">
                  Home
                </Link>
                <span>&rsaquo;</span>
                <span className="font-semibold text-[#371024]">Plans &amp; Pricing</span>
              </div>

              <div className="text-center max-w-[780px] mx-auto space-y-4 mb-10">
                <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full" style={{ animationDelay: "0ms" }}>
                  Transparent Plans
                </span>
                <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-tight" style={{ animationDelay: "80ms" }}>
                  Simple Plans for Single Counters to Multi-Branch Stores
                </h1>
                <p className="animate-hero-up text-[15.5px] text-[#551F3A]/85" style={{ animationDelay: "160ms" }}>
                  Evaluate with Starter Trial, or choose Silver or Gold for full POS, Variant
                  Inventory, Silent Windows Printing, and GSTR reporting.
                </p>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
                <div className="inline-flex rounded-xl bg-white border border-[#CC8BA6] p-1 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setDuration("1y")}
                    className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-all cursor-pointer ${
                      duration === "1y" ? "bg-[#904C6B] text-white" : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    1 Year Plan
                  </button>
                  <button
                    type="button"
                    onClick={() => setDuration("3y")}
                    className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-all cursor-pointer ${
                      duration === "3y" ? "bg-[#904C6B] text-white" : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    3 Years (Save 22%)
                  </button>
                </div>

                <div className="inline-flex rounded-xl bg-white border border-[#CC8BA6] p-1 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setDevice("all_platforms")}
                    className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-all cursor-pointer ${
                      device === "all_platforms"
                        ? "bg-[#551F3A] text-white"
                        : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    Web + Desktop + Android
                  </button>
                  <button
                    type="button"
                    onClick={() => setDevice("web_desktop")}
                    className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-all cursor-pointer ${
                      device === "web_desktop"
                        ? "bg-[#551F3A] text-white"
                        : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    Web + Windows Desktop
                  </button>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1060px] mx-auto">
                {/* Starter */}
                <ScrollReveal variant="stagger" delayMs={0} className="glass-light rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#904C6B] transition-all duration-300 ease-out">
                  <div>
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/30 px-3 py-1 rounded-full">
                      Starter
                    </span>
                    <h2 className="text-[22px] font-extrabold text-[#371024] mt-4">
                      Single Counter Trial
                    </h2>
                    <p className="text-[13.5px] text-[#551F3A]/80 mt-1">
                      Evaluate core GST &amp; Non-GST billing on a single counter.
                    </p>
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="text-[36px] font-extrabold text-[#371024]">Free</span>
                      <span className="text-[13px] text-[#723351]">/ guided demo trial</span>
                    </div>
                    <ul className="mt-6 space-y-3 text-[14px] text-[#551F3A]">
                      {[
                        "GST & Non-GST invoicing (CGST/SGST/IGST)",
                        "58mm thermal & A4 invoice print",
                        "HSN / SAC lookup & sequential bill numbers",
                        "WhatsApp click-to-chat bill summary",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDownload()}
                    className="mt-8 w-full py-3 rounded-xl border border-[#904C6B] text-[#723351] font-semibold text-[14.5px] hover:bg-[#E9B1C8]/20 transition-colors cursor-pointer"
                  >
                    Request Trial &amp; Demo
                  </button>
                </ScrollReveal>

                {/* Silver */}
                <ScrollReveal variant="stagger" delayMs={80} className="bg-white border-2 border-[#CC8BA6] rounded-3xl p-7 flex flex-col justify-between shadow-md hover:-translate-y-1.5 hover:border-[#904C6B] hover:shadow-[0_18px_36px_-8px_rgba(144,76,107,0.24)] transition-all duration-300 ease-out">
                  <div>
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
                      Popular
                    </span>
                    <h2 className="text-[22px] font-extrabold text-[#371024] mt-4">Silver Plan</h2>
                    <p className="text-[13.5px] text-[#551F3A]/80 mt-1">
                      Complete POS, variants &amp; GSTR billing for single-branch shops.
                    </p>
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="text-[36px] font-extrabold text-[#371024]">{silverPrice}</span>
                      <span className="text-[13px] text-[#723351]">
                        / {duration === "1y" ? "year" : "3 years"}
                      </span>
                    </div>
                    <ul className="mt-6 space-y-3 text-[14px] text-[#551F3A]">
                      {[
                        "Unlimited GST & Non-GST invoices",
                        "58mm/80mm thermal, A4, A5 & Wholesale A4",
                        "Size, colour & pattern variant matrix",
                        "Thermal barcode labels & mobile scanner bridge",
                        "GSTR-1 (9B), GSTR-2B ITC & GSTR-3B reports",
                        "Shift cash closing & up to 3 staff roles",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDownload()}
                    className="neon-cta-hover mt-8 w-full py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] cursor-pointer"
                  >
                    Choose Silver Plan
                  </button>
                </ScrollReveal>

                {/* Gold */}
                <ScrollReveal variant="stagger" delayMs={160} className="relative overflow-hidden glass-dark neon-edge-dark glass-sweep text-white rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 ease-out">
                  <div>
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                      Best Value
                    </span>
                    <h2 className="text-[22px] font-extrabold mt-4">Gold Plan</h2>
                    <p className="text-[13.5px] text-[#E9B1C8]/85 mt-1">
                      Multi-branch chains, wholesale B2B &amp; full automation suite.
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
                        "Multi-branch stock transfers & live sync",
                        "Unlimited staff across all 5 role levels",
                        "OCR supplier invoice converter & size-ratio inward",
                        "Tailoring measurements & worker job works",
                        "PostgreSQL backup setup & priority onboarding",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDownload()}
                    className="neon-cta-hover mt-8 w-full py-3 rounded-xl bg-[#E9B1C8] hover:bg-[#CC8BA6] text-[#371024] font-bold text-[14.5px] cursor-pointer"
                  >
                    Choose Gold Plan
                  </button>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* Feature Comparison Table */}
          <section className="w-full bg-white py-14 md:py-20 border-t border-[#E9B1C8]">
            <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10">
              <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024] text-center mb-8">
                Compare Plans &amp; Capabilities
              </h2>

              <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#E9B1C8]/25 text-[#371024] text-[14px] font-bold">
                      <th className="p-4">Capability</th>
                      <th className="p-4 text-center">Starter</th>
                      <th className="p-4 text-center">Silver</th>
                      <th className="p-4 text-center bg-[#551F3A] text-white">Gold</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9B1C8]/60 text-[14px]">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#E9B1C8]/10 transition-colors">
                        <td className="p-4 font-medium text-[#371024]">{row.feature}</td>
                        <td className="p-4 text-center text-[#551F3A]">
                          {typeof row.starter === "boolean" ? (
                            row.starter ? (
                              <Check className="w-5 h-5 text-[#904C6B] mx-auto" />
                            ) : (
                              <Minus className="w-5 h-5 text-[#CC8BA6] mx-auto" />
                            )
                          ) : (
                            <span className="text-[12.5px] font-semibold">{row.starter}</span>
                          )}
                        </td>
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
        </>
      )}
    </PageShell>
  );
}
