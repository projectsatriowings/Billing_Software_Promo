"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Database, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS_TYPES, FAQS, FOOTER_COLUMNS, PLATFORMS } from "./data";
import { ThemedIcon } from "./ThemedIcon";

interface PlatformsIndustriesAndFaqProps {
  onOpenDownload: () => void;
}

export function PlatformsAndIndustriesSection({ onOpenDownload }: PlatformsIndustriesAndFaqProps) {
  return (
    <>
      {/* Platforms */}
      <section
        id="platforms"
        className="w-full bg-gradient-to-br from-[#E9B1C8]/25 via-[#F9EEF3]/40 to-white py-14 md:py-20 border-y border-[#E9B1C8]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
              Multi-Platform Access
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Run Across Web, Windows Desktop &amp; Mobile
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
              Every counter, branch, and device connects to a central PostgreSQL database so stock
              and invoices stay synchronized in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLATFORMS.map((p) => (
              <div
                key={p.title}
                className="group bg-white border border-[#E9B1C8] rounded-3xl overflow-hidden shadow-[0_6px_22px_rgba(55,16,36,0.06)] hover:-translate-y-1.5 hover:border-[#904C6B] hover:shadow-[0_18px_38px_-10px_rgba(144,76,107,0.24)] transition-all duration-300 ease-out flex flex-col"
              >
                <div className="relative bg-gradient-to-br from-[#2B0B1B] via-[#551F3A] to-[#904C6B] border-b border-[#E9B1C8]/60 overflow-hidden aspect-[16/10] flex items-center justify-center p-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#E9B1C8]/25 blur-2xl"
                  />
                  {p.isPortrait ? (
                    <div className="relative flex items-center justify-center gap-3 h-full">
                      <div className="relative h-full max-h-[190px] rounded-[20px] bg-[#19050F] p-1.5 ring-1 ring-[#E9B1C8]/45 shadow-[0_16px_32px_-8px_rgba(10,2,6,0.65)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105 group-hover:-rotate-1 flex flex-col items-center">
                        <span className="w-8 h-1 rounded-full bg-white/25 mb-1 shrink-0" />
                        <img
                          src={p.image}
                          alt={p.imageAlt}
                          className="h-full w-auto max-w-full object-contain rounded-[13px] bg-white"
                        />
                      </div>
                      <div className="hidden sm:flex flex-col gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 rounded-xl px-3 py-2 text-white shadow-lg">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#E9B1C8]">
                          Live Bridge
                        </span>
                        <span className="text-[11.5px] font-semibold leading-tight">
                          Camera Barcode
                          <br />
                          to POS Sync
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full rounded-xl overflow-hidden bg-white ring-1 ring-white/25 shadow-[0_16px_34px_-8px_rgba(10,2,6,0.55)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03]">
                      <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#1E0712] border-b border-white/10">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FB7185]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                        </div>
                        <span className="text-[9.5px] font-medium text-[#E9B1C8]/90">
                          {p.subtitle}
                        </span>
                      </div>
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        className="w-full h-auto block"
                      />
                    </div>
                  )}
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#904C6B] text-white flex items-center justify-center shrink-0 transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#723351] group-hover:shadow-[0_6px_14px_rgba(114,51,81,0.28)]">
                      <ThemedIcon name={p.icon} className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-bold text-[#371024] transition-colors duration-300 group-hover:text-[#723351]">
                        {p.title}
                      </h3>
                      <p className="text-[12.5px] font-semibold text-[#904C6B]">{p.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-[14px] text-[#551F3A]/80 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white border border-[#CC8BA6]/70 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center shrink-0">
                <Database className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[14.5px] font-bold text-[#371024]">
                  Centralized PostgreSQL Architecture
                </p>
                <p className="text-[13px] text-[#551F3A]/80">
                  Multi-tenant, multi-branch database with CLI backup and restore scripts.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenDownload}
              className="px-5 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Request App &amp; Demo
            </button>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3.5 py-1 rounded-full">
              Who Uses A2Z Billing
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Tailored for Retail, Supermarket &amp; Textile Businesses
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
              Configurable role-based modules let single-counter retail shops keep things simple
              while supermarkets and textile stores unlock full variant, transfer, and POS
              workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_TYPES.map((biz) => (
              <Link
                key={biz.title}
                href={`/solutions/${biz.slug}`}
                className="group bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-[0_2px_10px_rgba(55,16,36,0.03)] hover:-translate-y-1.5 hover:border-[#904C6B] hover:bg-[#FDF8FA] hover:shadow-[0_14px_30px_-8px_rgba(144,76,107,0.2)] transition-all duration-300 ease-out flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center mb-3.5 transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#904C6B] group-hover:text-white group-hover:shadow-[0_6px_14px_rgba(144,76,107,0.28)]">
                    <ThemedIcon name={biz.icon} className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-[17px] font-bold text-[#371024] mb-2 transition-colors duration-300 group-hover:text-[#723351]">
                    {biz.title}
                  </h3>
                  <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{biz.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#904C6B] group-hover:text-[#723351] transition-colors">
                  <span>Explore solution</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqSection({ onOpenDownload }: PlatformsIndustriesAndFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
            Frequently Asked Questions
          </h2>
          <p className="text-[15px] text-[#551F3A]/85">
            Clear answers about A2Z Billing&rsquo;s features, supported platforms, GST reports, and
            deployment.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <div
                key={faq.q}
                className={`group bg-white border rounded-2xl overflow-hidden transition-all duration-300 ease-out ${isOpen
                  ? "border-[#904C6B] shadow-[0_12px_28px_-8px_rgba(144,76,107,0.18)]"
                  : "border-[#E9B1C8] shadow-[0_2px_10px_rgba(55,16,36,0.03)] hover:-translate-y-0.5 hover:border-[#904C6B] hover:shadow-[0_10px_24px_-8px_rgba(144,76,107,0.16)]"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors duration-200 hover:bg-[#FDF8FA]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`text-[12px] font-bold px-2.5 py-1 rounded-lg shrink-0 transition-all duration-300 ease-out ${isOpen
                        ? "bg-[#904C6B] text-white"
                        : "bg-[#E9B1C8]/35 text-[#723351] group-hover:bg-[#904C6B] group-hover:text-white"
                        }`}
                    >
                      {num}
                    </span>
                    <h3
                      className={`text-[15.5px] font-semibold transition-colors duration-200 ${isOpen
                        ? "text-[#723351]"
                        : "text-[#371024] group-hover:text-[#723351]"
                        }`}
                    >
                      {faq.q}
                    </h3>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ease-out ${isOpen
                      ? "bg-[#904C6B] text-white rotate-180"
                      : "bg-[#E9B1C8]/25 text-[#904C6B] group-hover:bg-[#E9B1C8]/45"
                      }`}
                  >
                    <ChevronDown className="w-4.5 h-4.5" />
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 pt-3 ml-0 sm:ml-[50px] text-[14px] text-[#551F3A]/85 leading-relaxed border-t border-[#E9B1C8]/40">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-12 bg-[#371024] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_12px_30px_rgba(55,16,36,0.18)]">
          <div className="text-center sm:text-left space-y-1.5">
            <h3 className="text-[20px] sm:text-[22px] font-extrabold">
              Ready to Streamline Your Store Billing?
            </h3>
            <p className="text-[13.5px] text-[#E9B1C8]/90">
              Request a guided walkthrough of A2Z Billing for your retail, supermarket, or textile
              counters.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDownload}
            className="px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white text-[14.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(144,76,107,0.35)] active:translate-y-0 whitespace-nowrap cursor-pointer"
          >
            Request App &amp; Demo
          </button>
        </div>
      </div>
    </section>
  );
}

export function A2ZFooter() {
  return (
    <footer id="footer" className="w-full bg-[#371024] text-white border-t border-[#723351]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-7 mb-7 border-b border-[#723351]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-9 h-9 rounded-xl bg-[#904C6B] text-white flex items-center justify-center shrink-0">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </span>
              <span className="text-[19px] font-extrabold tracking-tight text-white">
                A2Z Billing
              </span>
            </div>
            <p className="text-[13.5px] text-[#E9B1C8]/90 max-w-[340px] leading-snug">
              GST Billing, POS, Inventory &amp; Wholesale Software for Retail and Textile Businesses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold text-[#E9B1C8]/95">
            <span className="px-3 py-1.5 rounded-lg bg-[#551F3A]/60 border border-[#723351]">
              Web Browser
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#551F3A]/60 border border-[#723351]">
              Windows Desktop
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#551F3A]/60 border border-[#723351]">
              Mobile App
            </span>
          </div>
        </div>

        {/* Links & Publisher Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="bg-[#551F3A]/55 border border-[#723351] rounded-xl p-5"
            >
              <h3 className="text-[15px] font-semibold text-white mb-3">{col.title}</h3>
              <ul className="space-y-2 text-[13.5px] text-[#E9B1C8]/85">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="bg-[#551F3A]/55 border border-[#723351] rounded-xl p-5 space-y-3">
            <h3 className="text-[15px] font-semibold text-white">Publisher &amp; Support</h3>
            <div className="space-y-2.5 text-[13px] text-[#E9B1C8]/85">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Atriowings · A2Z Billing Platform (Office address to be configured)</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Support phone to be configured</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Support email to be configured</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#723351] text-center text-[12.5px] text-[#CC8BA6]">
          &copy; {new Date().getFullYear()} Atriowings &middot; A2Z Billing Software.
        </div>
      </div>
    </footer>
  );
}
