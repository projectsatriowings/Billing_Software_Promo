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
      {/* Platforms — Horizontal Editorial Comparison (No Cards) */}
      <section id="platforms" className="w-full bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[700px] mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Multi-Platform Access
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              Run Across Web, Windows Desktop &amp; Mobile
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
              Every counter, branch, and device stays connected in real time so your stock counts,
              invoices, and customer balances are always up to date.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E9B1C8]/80 border-y border-[#E9B1C8]/80">
            {PLATFORMS.map((p, idx) => (
              <div
                key={p.title}
                className={`group py-8 lg:py-10 flex flex-col ${
                  idx === 0
                    ? "lg:pr-8"
                    : idx === PLATFORMS.length - 1
                    ? "lg:pl-8"
                    : "lg:px-8"
                }`}
              >
                <div className="overflow-hidden rounded-xl border border-[#E9B1C8]/75 aspect-[16/10] bg-[#FDF8FA] flex items-center justify-center mb-6">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    className={
                      p.isPortrait
                        ? "h-full w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        : "w-full h-full object-cover object-top block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    }
                  />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <ThemedIcon name={p.icon} className="w-5 h-5 text-[#904C6B] shrink-0" />
                  <div>
                    <h3 className="text-[18px] font-bold text-[#371024] leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#904C6B]">{p.subtitle}</p>
                  </div>
                </div>
                <p className="text-[14px] text-[#551F3A]/85 leading-[1.65]">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Sync & Demo Strip */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <Database className="w-5 h-5 text-[#904C6B] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <div>
                <p className="text-[15px] font-bold text-[#371024]">
                  All Your Counters &amp; Branches in Sync
                </p>
                <p className="text-[13.5px] text-[#551F3A]/80">
                  Automatic daily backups keep your bills, stock, and GST records safe across every branch.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenDownload}
              className="px-5 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Request a Demo
            </button>
          </div>
        </div>
      </section>

      {/* Industries — Editorial Split Rows (No Cards) */}
      <section
        id="industries"
        className="w-full bg-[#F9EEF3]/55 py-16 md:py-24 border-t border-[#E9B1C8]/70"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[740px] mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Who Uses Atriowings Billing Software
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              Tailored for Grocery, Retail, Textile &amp; Wholesale
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
              Flexible role-based screens let single-counter shops keep billing simple while
              supermarkets, textile showrooms, and wholesalers unlock full variant, offer, and B2B
              credit workflows.
            </p>
          </div>

          <div className="divide-y divide-[#CC8BA6]/55 border-y border-[#CC8BA6]/55">
            {BUSINESS_TYPES.map((biz, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              return (
                <Link
                  key={biz.title}
                  href={`/solutions/${biz.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-7 md:py-8 hover:bg-white/70 transition-colors px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
                >
                  <div className="md:col-span-5 flex items-center gap-4">
                    <span className="text-[13px] font-bold text-[#904C6B] tabular-nums w-6 shrink-0">
                      {num}
                    </span>
                    <ThemedIcon
                      name={biz.icon}
                      className="w-5.5 h-5.5 text-[#723351] shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <h3 className="text-[20px] font-bold text-[#371024] group-hover:text-[#723351] transition-colors">
                      {biz.title}
                    </h3>
                  </div>

                  <p className="md:col-span-5 text-[14.5px] text-[#551F3A]/85 leading-[1.65]">
                    {biz.desc}
                  </p>

                  <div className="md:col-span-2 flex md:justify-end">
                    <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#904C6B] group-hover:text-[#371024] transition-colors whitespace-nowrap">
                      <span>Explore solution</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqSection({ onOpenDownload }: PlatformsIndustriesAndFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Open Editorial FAQ List (No Cards) */}
      <section id="faq" className="w-full bg-white py-16 md:py-24 border-t border-[#E9B1C8]/70">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Got Questions?
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              Frequently Asked Questions
            </h2>
            <p className="text-[15.5px] text-[#551F3A]/85 leading-[1.7]">
              Clear answers about Atriowings Billing Software&rsquo;s features, supported platforms, GST reports, and
              deployment.
            </p>
          </div>

          <div className="divide-y divide-[#E9B1C8] border-y border-[#E9B1C8]">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div key={faq.q} className="group">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`text-[12.5px] font-bold tabular-nums shrink-0 ${
                          isOpen ? "text-[#904C6B]" : "text-[#AE6987]"
                        }`}
                      >
                        {num}
                      </span>
                      <h3
                        className={`text-[16px] sm:text-[17px] font-semibold transition-colors ${
                          isOpen
                            ? "text-[#723351]"
                            : "text-[#371024] group-hover:text-[#723351]"
                        }`}
                      >
                        {faq.q}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#904C6B] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-5 pl-0 sm:pl-9 text-[14.5px] text-[#551F3A]/85 leading-[1.7] max-w-[780px]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Width Dark Editorial CTA Band */}
      <section className="w-full bg-[#371024] text-white py-14 md:py-16 border-t border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[680px]">
            <h3 className="text-[24px] sm:text-[28px] font-extrabold leading-tight">
              Ready to Streamline Your Store Billing?
            </h3>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
              Request a guided walkthrough of Atriowings Billing Software for your grocery, retail,
              textile, or wholesale counters.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDownload}
            className="px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white text-[15px] font-semibold transition-colors whitespace-nowrap cursor-pointer shrink-0"
          >
            Request a Demo
          </button>
        </div>
      </section>
    </>
  );
}

export function A2ZFooter() {
  return (
    <footer id="footer" className="w-full bg-[#371024] text-white border-t border-[#723351] print:hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 mb-8 border-b border-[#723351]">
          <div className="flex flex-wrap items-center gap-4">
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
                Atriowings Billing Software
              </span>
            </div>
            <p className="text-[13.5px] text-[#E9B1C8]/85 max-w-[360px] leading-snug">
              GST Billing, POS, Inventory &amp; Wholesale Software for Retail and Textile Businesses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-semibold text-[#E9B1C8] divide-x divide-[#723351]">
            <span className="pr-4">Web Browser</span>
            <span className="pr-4">Windows Desktop</span>
            <span>Mobile App</span>
          </div>
        </div>

        {/* Clean Open Footer Columns (No Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3">
              <h3 className="text-[14px] font-bold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#E9B1C8]/85">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-3">
            <h3 className="text-[14px] font-bold uppercase tracking-wider text-white">
              Publisher &amp; Support
            </h3>
            <div className="space-y-3 text-[13.5px] text-[#E9B1C8]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-1" aria-hidden="true" />
                <span className="leading-relaxed">
                  No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil Nadu
                  600 080.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" aria-hidden="true" />
                <a href="tel:+918825948859" className="hover:text-white transition-colors">
                  +91 88259 48859
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="mailto:billing@atriowings.in"
                  className="hover:text-white transition-colors"
                >
                  billing@atriowings.in
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#723351] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-[#CC8BA6]">
          <span>&copy; {new Date().getFullYear()} Atriowings Billing Software. All rights reserved.</span>
          <span>Web &middot; Windows Desktop &middot; Android</span>
        </div>
      </div>
    </footer>
  );
}
