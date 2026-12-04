"use client";

import { TRUST_STRIP_ITEMS } from "./data";
import { ThemedIcon } from "./ThemedIcon";

interface HeroSectionProps {
  onOpenDownload: (initialPhone?: string) => void;
}

export function HeroSection({ onOpenDownload }: HeroSectionProps) {
  return (
    <>
      <section
        id="top"
        className="w-full overflow-hidden bg-gradient-to-b from-[#F9EEF3]/75 via-white to-white pt-10 pb-12 md:pt-14 md:pb-16 lg:pt-16 lg:pb-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-widest text-[#723351]">
                <span className="w-2 h-2 rounded-full bg-[#904C6B]" aria-hidden="true" />
                <span>Grocery, Retail &amp; Textile POS</span>
              </div>

              <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.025em]">
                Fast Billing, Stock &amp; GST
                <br className="hidden sm:inline" /> Built for Your Store
              </h1>

              <p className="text-[15.5px] sm:text-[17px] text-[#551F3A]/85 leading-[1.7] max-w-[540px] mx-auto lg:mx-0">
                Clear checkout queues faster, keep stock accurate across sizes and branches, accept
                Cash, UPI, or Card, and stay ready for GST filing—all in one easy-to-use system.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDownload()}
                  className="px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_8px_22px_rgba(114,51,81,0.24)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  Request a Demo
                </button>
                <a
                  href="#screenshots"
                  className="px-5 py-3.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] font-semibold text-[15px] transition-colors whitespace-nowrap"
                >
                  Explore Live Screens
                </a>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <img
                src="/images/a2z/hero-billing-transparent.png"
                alt="Atriowings Billing Software POS and Inventory Software Overview"
                className="w-full max-w-[480px] sm:max-w-[580px] md:max-w-[640px] lg:max-w-full lg:scale-105 xl:scale-110 lg:origin-right xl:translate-x-6 h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Horizontal Trust Bar (No Cards) */}
      <section className="w-full bg-white border-y border-[#E9B1C8]/80 py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-4 lg:gap-y-0 lg:divide-x lg:divide-[#E9B1C8]/80">
            {TRUST_STRIP_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                className={`flex items-center gap-3 ${
                  idx === 0 ? "lg:pr-6" : idx === TRUST_STRIP_ITEMS.length - 1 ? "lg:pl-6" : "lg:px-6"
                }`}
              >
                <ThemedIcon
                  name={item.icon}
                  className="w-4.5 h-4.5 text-[#904C6B] shrink-0"
                />
                <span className="text-[13.5px] font-semibold text-[#371024] leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
