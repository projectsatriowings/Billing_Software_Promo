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
        className="w-full overflow-hidden bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-8 pb-10 md:pt-12 md:pb-14"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9B1C8]/35 border border-[#CC8BA6] text-[#723351] text-[13px] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#904C6B]" />
                <span>Retail, Supermarket &amp; Textile POS</span>
              </div>

              <h1 className="text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold text-[#371024] leading-[1.18] tracking-[-0.02em]">
                GST Billing &amp; POS
                <br className="hidden sm:inline" /> for Your Business
              </h1>

              <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.65] max-w-[540px] mx-auto lg:mx-0">
                Manage GST and non-GST invoicing, barcode POS, size and colour variants, customer
                receivables, UPI/card payments, and GSTR reports with Atriowings Billing Software.
              </p>

              {/* CTA Button */}
              <div className="flex justify-center lg:justify-start pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDownload()}
                  className="px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.28)] transition-all whitespace-nowrap cursor-pointer"
                >
                  Request App &amp; Demo
                </button>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <img
                src="/sites/vyapar/images/hero-billing-transparent.png"
                alt="Atriowings Billing Software POS and Inventory Software Overview"
                className="w-full max-w-[480px] sm:max-w-[580px] md:max-w-[640px] lg:max-w-full lg:scale-105 xl:scale-110 lg:origin-right xl:translate-x-6 h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="w-full bg-[#E9B1C8]/25 border-y border-[#CC8BA6]/50 py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-center">
            {TRUST_STRIP_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center gap-3 justify-start sm:justify-center lg:justify-start">
                <span className="w-9 h-9 rounded-full bg-[#904C6B] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <ThemedIcon name={item.icon} className="w-4.5 h-4.5" />
                </span>
                <span className="text-[13px] sm:text-[14px] font-semibold text-[#551F3A] leading-snug">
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
