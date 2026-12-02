"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { TRUST_STRIP_ITEMS } from "./data";

interface HeroSectionProps {
  onOpenDownload: (initialPhone?: string) => void;
}

export function HeroSection({ onOpenDownload }: HeroSectionProps) {
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  function handleHeroSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length > 0 && cleaned.length < 10) {
      setPhoneError("Please enter a valid 10-digit mobile number");
      return;
    }
    setPhoneError("");
    onOpenDownload(cleaned);
  }

  return (
    <>
      <section
        id="top"
        className="w-full bg-gradient-to-b from-[#fff8f8] via-white to-white pt-8 pb-10 md:pt-12 md:pb-14"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5f5] border border-[#ffd6dc] text-[#ed1a3b] text-[13px] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#ed1a3b]" />
                <span>Trusted by 1.5 Cr+ Indian Businesses</span>
              </div>

              <h1 className="text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold text-[#111111] leading-[1.18] tracking-[-0.02em]">
                Best GST Billing Software for Small Businesses in India
              </h1>

              <p className="text-[15.5px] sm:text-[16.5px] text-[#555555] leading-[1.65] max-w-[540px] mx-auto lg:mx-0">
                Easy GST billing, manage tax compliance, track payments, control inventory, and
                simplify accounting with Vyapar billing software for small businesses. Start your
                free trial today.
              </p>

              {/* Phone + Download Form */}
              <form
                onSubmit={handleHeroSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-[500px] mx-auto lg:mx-0 pt-1"
              >
                <div className="flex items-center flex-1 bg-white border border-[#d1d5db] rounded-xl overflow-hidden focus-within:border-[#ed1a3b] focus-within:ring-2 focus-within:ring-[#ed1a3b]/20 shadow-xs">
                  <span className="px-3.5 py-3 bg-[#f9fafb] text-[#111827] text-[14px] font-semibold border-r border-[#e5e7eb] shrink-0">
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, ""));
                      if (phoneError) setPhoneError("");
                    }}
                    placeholder="Enter your phone number"
                    className="w-full px-3.5 py-3 text-[14.5px] text-[#111111] outline-none bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-[#ed1a3b] hover:bg-[#c41530] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(237,26,59,0.28)] transition-all whitespace-nowrap cursor-pointer"
                >
                  Download Vyapar Now
                </button>
              </form>
              {phoneError && (
                <p className="text-[12.5px] text-[#ed1a3b] font-medium">{phoneError}</p>
              )}

              {/* Ratings Row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f9fafb] border border-[#e8e8e8]">
                  <img
                    src="/sites/vyapar/images/gplay_store-2.webp"
                    alt="Google Play"
                    className="h-5 w-auto object-contain"
                  />
                  <div className="flex items-center gap-1 text-[13px] font-bold text-[#111111]">
                    <span>4.7</span>
                    <Star className="w-3.5 h-3.5 fill-[#f5a623] text-[#f5a623]" />
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f9fafb] border border-[#e8e8e8]">
                  <img
                    src="/sites/vyapar/images/vyh-ic-source-forge.webp"
                    alt="SourceForge"
                    className="h-5 w-auto object-contain"
                  />
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f9fafb] border border-[#e8e8e8]">
                  <img
                    src="/sites/vyapar/images/vyh-ic-g2.webp"
                    alt="G2 Rating"
                    className="h-5 w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <img
                src="/sites/vyapar/images/hero-image-home-page.webp"
                alt="Vyapar GST Billing Software Dashboard"
                className="w-full max-w-[560px] h-auto object-contain rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="w-full bg-[#fff5f5] border-y border-[#ffe0e5] py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center">
            {TRUST_STRIP_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center gap-3 justify-center md:justify-start">
                <img
                  src={item.icon}
                  alt=""
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain shrink-0"
                />
                <span className="text-[13px] sm:text-[14px] font-semibold text-[#111827] leading-snug">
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
