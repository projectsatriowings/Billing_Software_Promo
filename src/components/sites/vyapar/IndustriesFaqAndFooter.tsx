"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Star } from "lucide-react";
import {
  INDUSTRIES,
  WHO_CAN_USE,
  FAQS,
  FOOTER_COLUMNS,
  FOOTER_TOOLS,
  FOOTER_FORMATS,
} from "./data";

export function IndustriesSection() {
  return (
    <section id="industries" className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#ed1a3b] bg-[#fff5f5] px-3 py-1 rounded-full">
            For Retail, Textile &amp; Wholesale
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111] leading-tight">
            One Billing Software Across Business Types
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#666666]">
            Built for Indian retail shops, textile &amp; apparel stores, supermarkets, and
            wholesalers that need reliable daily billing and stock control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.title}
              className="bg-white border border-[#e8e8e8] rounded-2xl p-7 shadow-[0_4px_18px_rgba(0,0,0,0.04)] hover:border-[#ed1a3b] transition-colors"
            >
              <img
                src={ind.icon}
                alt={ind.title}
                width={56}
                height={56}
                className="w-14 h-14 object-contain mb-4"
              />
              <h3 className="text-[19px] font-bold text-[#111111] mb-2">{ind.title}</h3>
              <p className="text-[14px] text-[#666666] leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface MobileAppSectionProps {
  onOpenDownload: () => void;
}

export function MobileAppSection({ onOpenDownload }: MobileAppSectionProps) {
  return (
    <section id="mobile-app" className="w-full bg-gradient-to-br from-[#fff5f5] via-white to-[#fff5f5] py-14 md:py-20 border-y border-[#ffe4e8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111] leading-tight">
              Manage Billing Across Desktop, Web &amp; Android
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#555555] leading-relaxed">
              Run A2Z Billing on your counter PC with the Windows Desktop app, open it in any web
              browser, or use the Android app and mobile camera scanner.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <img
                  src="/sites/vyapar/images/vyh-ic-available-on-android-and-ios.webp"
                  alt=""
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#111111]">
                    Windows Desktop (.exe) &amp; Android (.apk)
                  </h3>
                  <p className="text-[13.5px] text-[#666666]">
                    Includes silent thermal receipt printing on Windows Electron and a native
                    Capacitor Android app.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <img
                  src="/sites/vyapar/images/vyh-ic-lifetime-free-plan-available.webp"
                  alt=""
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#111111]">
                    Mobile Camera Barcode Scanner
                  </h3>
                  <p className="text-[13.5px] text-[#666666]">
                    Pair your phone camera to your POS counter over LAN or tunnel for instant
                    barcode scanning.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <img
                  src="/sites/vyapar/images/vyh-ic-instant-cloud-sync.webp"
                  alt=""
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#111111]">
                    Live PostgreSQL Database
                  </h3>
                  <p className="text-[13.5px] text-[#666666]">
                    All counters, branches, and devices stay connected to your central database in
                    real time.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenDownload}
                className="px-6 py-3 rounded-xl bg-[#ed1a3b] hover:bg-[#c41530] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(237,26,59,0.25)] transition-colors cursor-pointer"
              >
                Request App &amp; Demo
              </button>
              <span className="px-4 py-2.5 rounded-xl bg-white border border-[#e5e7eb] text-[13px] font-semibold text-[#111827]">
                Windows (.exe) &middot; Android (.apk) &middot; Web
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Phone-Screen-without-buttons-1-867x1024.webp"
              alt="A2Z Billing Android App and Mobile Scanner"
              className="w-full max-w-[380px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhoCanUseSection() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? WHO_CAN_USE : WHO_CAN_USE.slice(0, 6);

  return (
    <section id="who-can-use" className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111] leading-tight">
            Who Can Use A2Z Billing Software?
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#666666]">
            A2Z Billing adapts to retail shops, textile &amp; apparel stores, supermarkets, and
            wholesale businesses across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((biz) => (
            <div
              key={biz.title}
              className="bg-white border border-[#e8e8e8] rounded-2xl p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#ed1a3b] transition-colors"
            >
              <img
                src={biz.icon}
                alt={biz.title}
                width={48}
                height={48}
                className="w-12 h-12 object-contain mb-3.5"
              />
              <h3 className="text-[17px] font-bold text-[#111111] mb-2">{biz.title}</h3>
              <p className="text-[13.5px] text-[#666666] leading-relaxed">{biz.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#ed1a3b] text-[#ed1a3b] font-semibold text-[14.5px] hover:bg-[#fff5f5] transition-colors cursor-pointer"
          >
            <span>{expanded ? "View Less" : "View More"}</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}

interface FaqSectionProps {
  onOpenDownload: () => void;
}

export function FaqSection({ onOpenDownload }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const visibleFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 6);

  return (
    <section id="faq" className="w-full bg-[#f9fafb] py-14 md:py-20">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111]">
            Frequently Asked Questions
          </h2>
          <p className="text-[15px] text-[#666666]">
            Find quick answers about A2Z Billing&rsquo;s GST &amp; non-GST billing, inventory,
            variants, platforms, and reporting capabilities.
          </p>
        </div>

        <div className="space-y-3">
          {visibleFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="bg-white border border-[#e8e8e8] rounded-xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#fafafa]"
                >
                  <h3 className="text-[15.5px] font-semibold text-[#111111]">{faq.q}</h3>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#ed1a3b] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#6b7280] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[14px] text-[#555555] leading-relaxed border-t border-[#f3f4f6] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setShowAllFaqs((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#d1d5db] bg-white text-[#111827] font-semibold text-[14px] hover:border-[#ed1a3b] transition-colors cursor-pointer"
          >
            <span>{showAllFaqs ? "View Less FAQs" : "View More FAQs"}</span>
            {showAllFaqs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenDownload}
            className="px-6 py-2.5 rounded-xl bg-[#ed1a3b] hover:bg-[#c41530] text-white font-semibold text-[14.5px] transition-colors cursor-pointer"
          >
            Request App &amp; Demo
          </button>
        </div>

        {/* User Rating Widget */}
        <div className="mt-14 bg-white border border-[#e8e8e8] rounded-2xl p-6 sm:p-8 text-center shadow-xs">
          <h3 className="text-[20px] sm:text-[24px] font-bold text-[#111111] mb-4">
            How Useful is A2Z Billing for Your Business?
          </h3>
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= (hoverRating || rating);
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1 transition-transform hover:scale-110 cursor-pointer"
                >
                  <Star
                    className={`w-9 h-9 ${
                      filled ? "fill-[#f5a623] text-[#f5a623]" : "text-[#d1d5db]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          {rating > 0 && (
            <p className="mt-3 text-[14px] font-semibold text-[#28a745]">
              Thank you for rating A2Z Billing {rating}/5!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function VyaparFooter() {
  return (
    <footer id="footer-new" className="w-full bg-[#2e2c2c] text-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {/* Top Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-6 mb-6 border-b border-[#444]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-9 h-9 rounded-xl bg-[#ed1a3b] text-white flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </span>
              <span className="text-[19px] font-extrabold tracking-tight text-white">
                A2Z Billing
              </span>
            </div>
            <p className="text-[13.5px] text-white/85 max-w-[330px] leading-snug">
              GST Billing, POS, Inventory &amp; Wholesale Software for Retail and Textile Businesses.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-[11.5px] font-semibold uppercase tracking-[1.2px] text-white">
              Supported Platforms
            </span>
            <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-semibold text-white/90">
              <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                Web Browser
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                Windows Desktop (.exe)
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                Android (.apk)
              </span>
            </div>
          </div>
        </div>

        {/* Link Cards Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5"
            >
              <h3 className="text-[15.5px] font-semibold text-white mb-3">{col.title}</h3>
              <ul className="space-y-2 text-[13.5px] text-white/80">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Company & Contact Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/company.webp" alt="" className="w-4 h-4" />
              <span>Product</span>
            </h3>
            <ul className="space-y-2 text-[13.5px] text-white/80">
              {[
                { label: "Home", href: "#top" },
                { label: "Core Features", href: "#features" },
                { label: "Billing Solutions", href: "#solutions" },
                { label: "Platforms", href: "#platforms" },
                { label: "Industries", href: "#industries" },
                { label: "FAQ", href: "#faq" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/address.webp" alt="" className="w-4 h-4" />
              <span>Publisher</span>
            </h3>
            <p className="text-[13.5px] text-white/80 leading-relaxed">
              Atriowings
              <br />
              A2Z Billing Platform
              <br />
              <span className="text-[12px] text-white/60">
                Office address to be configured
              </span>
            </p>
          </div>

          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/phone_outline.webp" alt="" className="w-4 h-4" />
              <span>Support Phone</span>
            </h3>
            <p className="text-[13px] text-white/75 leading-relaxed">
              Support phone and WhatsApp contact numbers can be configured here once finalized.
            </p>
          </div>

          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/e-mail.webp" alt="" className="w-4 h-4" />
              <span>Support Email</span>
            </h3>
            <p className="text-[13px] text-white/75 leading-relaxed">
              Support email address can be configured here once finalized.
            </p>
          </div>
        </div>

        {/* Billing Capabilities */}
        <div className="mb-6">
          <h3 className="text-[15px] font-semibold text-white mb-3">A2Z Billing Tools</h3>
          <div className="flex flex-wrap gap-2.5">
            {FOOTER_TOOLS.map((tool) => (
              <a
                key={tool.label}
                href={tool.href}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-[#3e3e4d] text-[12.5px] text-white/85 hover:text-white hover:border-white/30 transition-colors"
              >
                <img src={tool.icon} alt="" className="w-3.5 h-3.5 object-contain" />
                <span>{tool.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Supported Formats */}
        <div className="mb-8">
          <h3 className="text-[15px] font-semibold text-white mb-3">Supported Print &amp; Report Formats</h3>
          <div className="flex flex-wrap gap-2.5">
            {FOOTER_FORMATS.map((fmt) => (
              <a
                key={fmt.label}
                href={fmt.href}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-[#3e3e4d] text-[12.5px] text-white/85 hover:text-white hover:border-white/30 transition-colors"
              >
                <img src="/sites/vyapar/images/invoice.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                <span>{fmt.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[#444] text-center text-[12.5px] text-white/60">
          &copy; {new Date().getFullYear()} Atriowings &middot; A2Z Billing Software.
        </div>
      </div>
    </footer>
  );
}
