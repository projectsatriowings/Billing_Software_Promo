"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Database, Mail, MapPin, Phone } from "lucide-react";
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
                className="bg-white border border-[#E9B1C8] rounded-2xl p-6 sm:p-7 shadow-[0_4px_18px_rgba(55,16,36,0.04)] hover:border-[#904C6B] transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#904C6B] text-white flex items-center justify-center">
                    <ThemedIcon name={p.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#371024]">{p.title}</h3>
                    <p className="text-[12.5px] font-semibold text-[#904C6B]">{p.subtitle}</p>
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
              Tailored for Retail, Textile &amp; Wholesale Businesses
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
              Configurable role-based modules let single-counter shops keep things simple while
              growing chains unlock full variant, transfer, and wholesale workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BUSINESS_TYPES.map((biz) => (
              <div
                key={biz.title}
                className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-[0_2px_10px_rgba(55,16,36,0.03)] hover:border-[#904C6B] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center mb-3.5">
                  <ThemedIcon name={biz.icon} className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-[17px] font-bold text-[#371024] mb-2">{biz.title}</h3>
                <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{biz.desc}</p>
              </div>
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
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
            Frequently Asked Questions
          </h2>
          <p className="text-[15px] text-[#551F3A]/85">
            Clear answers about A2Z Billing&rsquo;s features, supported platforms, GST reports, and
            deployment.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="bg-white border border-[#E9B1C8] rounded-xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#E9B1C8]/15"
                >
                  <h3 className="text-[15.5px] font-semibold text-[#371024]">{faq.q}</h3>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#904C6B] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#AE6987] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[14px] text-[#551F3A]/85 leading-relaxed border-t border-[#E9B1C8]/40 pt-3">
                    {faq.a}
                  </div>
                )}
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
              Request a guided walkthrough of A2Z Billing for your retail, textile, or wholesale
              counters.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDownload}
            className="px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white text-[14.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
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
