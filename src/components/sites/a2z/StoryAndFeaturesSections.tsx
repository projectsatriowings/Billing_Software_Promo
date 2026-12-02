"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  LOCAL_STATS,
  JOURNEY_STEPS,
  FEATURES,
} from "./data";
import { ThemedIcon } from "./ThemedIcon";

export function LocalIndiaSection() {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[780px] mx-auto mb-10 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
            Built for Indian Businesses
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Designed for Retail Shops, Supermarkets, Textile Stores &amp; Wholesalers
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            From single-counter retail stores to multi-branch textile and wholesale businesses, A2Z
            Billing brings POS billing, inventory tracking, customer receivables, and GST reporting
            together in one system.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Billing-Software-in-India-1.webp"
              alt="A2Z Billing Software for Indian Businesses"
              className="w-full max-w-[480px] h-auto object-contain rounded-2xl"
            />
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
            {LOCAL_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-[0_4px_18px_rgba(55,16,36,0.05)] hover:border-[#904C6B] transition-colors"
              >
                <div className="text-[26px] sm:text-[30px] font-extrabold text-[#904C6B] leading-tight">
                  {stat.value}
                </div>
                <div className="text-[14px] sm:text-[15px] font-semibold text-[#551F3A] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function JourneySection() {
  return (
    <section id="journey" className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Your Daily Store Operations, Organized End to End
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            A2Z Billing supports your team from shift opening at the counter to daily cash closing
            and GST reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {JOURNEY_STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#E9B1C8] rounded-2xl p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(55,16,36,0.04)] hover:border-[#904C6B] hover:shadow-[0_6px_22px_rgba(144,76,107,0.14)] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[12px] font-bold text-[#723351] bg-[#E9B1C8]/35 px-2.5 py-1 rounded-md">
                    {step.num}
                  </span>
                  <span className="text-[11px] font-semibold text-[#AE6987] tracking-wide uppercase">
                    {step.time}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center mb-4">
                  <ThemedIcon name={step.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-[18px] font-bold text-[#371024] mb-2">{step.title}</h3>
                <p className="text-[14px] text-[#551F3A]/80 leading-relaxed">{step.desc}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E9B1C8]/40 text-[13px] font-semibold text-[#904C6B]">
                {step.tag} &rsaquo;
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MultiDeviceSection() {
  return (
    <section id="platforms" className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Run on Web, Windows Desktop &amp; Mobile
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
              Access A2Z Billing from your counter PC using the Windows Desktop app, any modern web
              browser, or the Mobile App — all connected to your central PostgreSQL database.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="px-5 py-3.5 rounded-xl bg-[#E9B1C8]/25 border border-[#CC8BA6]">
                <div className="text-[20px] font-extrabold text-[#723351]">Windows &amp; Web</div>
                <div className="text-[13px] font-medium text-[#551F3A]">Central Live Database</div>
              </div>
              <div className="px-5 py-3.5 rounded-xl bg-[#E9B1C8]/15 border border-[#E9B1C8]">
                <div className="text-[20px] font-extrabold text-[#371024]">Mobile &amp; Scanner</div>
                <div className="text-[13px] font-medium text-[#551F3A]">Mobile App &amp; Camera Bridge</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Multi-Device-feature-of-Vyapar-1024x605.webp"
              alt="A2Z Billing across Web, Windows Desktop, and Mobile App"
              className="w-full max-w-[540px] h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  const [expanded, setExpanded] = useState(false);
  const visibleFeatures = expanded ? FEATURES : FEATURES.slice(0, 6);

  return (
    <section id="features" className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[780px] mx-auto mb-12">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Core Features of A2Z Billing Software
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleFeatures.map((feat) => (
            <div
              key={feat.title}
              className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-[0_2px_10px_rgba(55,16,36,0.03)] hover:border-[#904C6B] hover:shadow-[0_6px_18px_rgba(144,76,107,0.12)] transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center mb-4">
                <ThemedIcon name={feat.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-[17px] font-bold text-[#371024] mb-2">{feat.title}</h3>
              <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#904C6B] text-[#723351] font-semibold text-[14.5px] hover:bg-[#E9B1C8]/25 transition-colors cursor-pointer"
          >
            <span>{expanded ? "View Less" : "View More"}</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
