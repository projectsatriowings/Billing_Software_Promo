"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  BILLING_SOLUTIONS,
  SETUP_STEPS,
  IMPACT_STATS,
  SMART_GROWTH_TABS,
  INDIAN_LANGUAGES,
  TECH_BADGES,
} from "./data";
import { ThemedIcon } from "./ThemedIcon";

export function BillingSolutionSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = BILLING_SOLUTIONS[activeIdx];

  return (
    <section id="solutions" className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[760px] mx-auto mb-12 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Complete Billing Solution for Better Business Management
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
            Manage invoicing, inventory, wholesale orders, and GST compliance from one unified
            platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Tab Selector */}
          <div className="lg:col-span-5 space-y-3">
            {BILLING_SOLUTIONS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer ${
                    active
                      ? "bg-white border-[#904C6B] shadow-[0_6px_20px_rgba(144,76,107,0.14)]"
                      : "bg-white/80 border-[#E9B1C8] hover:border-[#AE6987]"
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center shrink-0">
                    <ThemedIcon name={item.icon} className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[16px] font-bold text-[#371024]">{item.title}</h3>
                    <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{item.desc}</p>
                    {active && (
                      <a
                        href={item.ctaHref}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#904C6B] pt-1 hover:text-[#723351] hover:underline"
                      >
                        <span>{item.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Preview Image */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="bg-white rounded-3xl border border-[#E9B1C8] p-4 sm:p-6 shadow-[0_8px_30px_rgba(55,16,36,0.07)] max-w-[560px] w-full">
              <img
                src={current.previewImg}
                alt={current.title}
                className="w-full h-auto rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SetupSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
            Quick Onboarding
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            How to Set Up A2Z Billing Software Quickly
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
            Start billing in 4 structured steps—from configuring your store and importing items to
            printing receipts and tracking reports.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-3.5">
            {SETUP_STEPS.map((s, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl border-[1.5px] transition-all cursor-pointer ${
                    isActive
                      ? "bg-white border-[#904C6B] shadow-[0_4px_14px_rgba(144,76,107,0.16)]"
                      : "bg-white border-[#E9B1C8] shadow-[0_2px_10px_rgba(55,16,36,0.04)] hover:border-[#904C6B]"
                  }`}
                >
                  <span className="w-9 h-9 rounded-lg bg-[#904C6B] text-white font-extrabold text-[15px] flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-[15.5px] font-bold text-[#371024]">{s.title}</h3>
                    <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{s.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <img
              src={SETUP_STEPS[activeStep].image}
              alt={SETUP_STEPS[activeStep].title}
              className="w-full max-w-[500px] h-auto rounded-[32px] border border-[#E9B1C8] shadow-[0_10px_30px_rgba(55,16,36,0.07)] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function GuideAndImpactSection() {
  return (
    <>
      <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Create GST and Non-GST Bills for Your Business
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
              Switch GST mode per store configuration and generate accurate CGST, SGST, IGST, or
              non-GST bills across thermal and A4/A5 formats.
            </p>
          </div>
          <div className="max-w-[900px] mx-auto rounded-3xl overflow-hidden border border-[#E9B1C8] shadow-[0_10px_30px_rgba(55,16,36,0.07)] bg-white">
            <img
              src="/sites/vyapar/images/GST-and-non-gst-bill-creation-guide-on-Vyapar.webp"
              alt="GST and Non-GST bill creation workflow in A2Z Billing"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[780px] mx-auto mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
              Engineered for Accuracy
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              How A2Z Billing Simplifies Daily Operations
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
              Replace manual spreadsheets and paper bill books with integer-exact tax math,
              immutable invoice records, and central branch visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#E9B1C8]/20 border border-[#CC8BA6] rounded-2xl p-7 text-center flex flex-col items-center space-y-3"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#904C6B] text-white flex items-center justify-center shadow-xs">
                  <ThemedIcon name={stat.icon} className="w-7 h-7" />
                </div>
                <div className="text-[30px] sm:text-[34px] font-extrabold text-[#723351] leading-tight">
                  {stat.value}
                </div>
                <div className="text-[15px] font-semibold text-[#371024]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function SmartGrowthSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = SMART_GROWTH_TABS[activeTab];

  return (
    <section id="growth" className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[760px] mx-auto mb-8 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Built for Modern Retail, Textile &amp; Wholesale Operations
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {SMART_GROWTH_TABS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-2.5 rounded-full text-[14px] font-semibold transition-all cursor-pointer ${
                idx === activeTab
                  ? "bg-[#904C6B] text-white shadow-[0_4px_14px_rgba(114,51,81,0.28)]"
                  : "bg-white text-[#551F3A] border border-[#CC8BA6] hover:border-[#904C6B]"
              }`}
            >
              {t.tabLabel}
            </button>
          ))}
        </div>

        {/* Active Tab Content */}
        <div className="bg-white border border-[#E9B1C8] rounded-3xl p-6 sm:p-10 shadow-[0_6px_24px_rgba(55,16,36,0.05)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block text-[12px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
              {current.tabLabel}
            </span>
            <h3 className="text-[24px] sm:text-[28px] font-bold text-[#371024] leading-snug">
              {current.title}
            </h3>
            <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">{current.desc}</p>
          </div>
          <div className="lg:col-span-7 flex justify-center">
            <img
              src={current.showcaseImg}
              alt={current.title}
              className="w-full max-w-[560px] h-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function MultiLanguageSection() {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
              3-Language Bill &amp; Share Support
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Multi-Language Invoices &amp; WhatsApp Bills
            </h2>
            <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">
              Generate printed receipts and click-to-chat WhatsApp bill summaries in English, Tamil,
              or Hindi so your customers can read their invoices clearly in their preferred
              language.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {INDIAN_LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-2 rounded-xl bg-[#E9B1C8]/15 border border-[#CC8BA6]/60 text-[14px] font-semibold text-[#551F3A]"
                >
                  {lang}
                </span>
              ))}
            </div>
            <p className="text-[13px] font-medium text-[#904C6B] pt-1">
              Supported across 58mm/80mm thermal receipts, A4/A5 bills, and WhatsApp bill sharing.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Multi-Language-Support-Across-India-1-1024x716.webp"
              alt="Multi-language invoice and WhatsApp bill support in English, Tamil, and Hindi"
              className="w-full max-w-[540px] h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function PublicationsSection() {
  return (
    <section className="w-full bg-[#E9B1C8]/15 py-12 md:py-16 border-y border-[#CC8BA6]/50 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 mb-8 text-center">
        <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024]">
          Built With Proven Technologies &amp; Integrations
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="animate-vyh-marquee flex items-center gap-6 px-6">
          {[...TECH_BADGES, ...TECH_BADGES].map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="shrink-0 bg-white border border-[#E9B1C8] rounded-xl px-6 py-4 flex items-center justify-center shadow-xs"
            >
              <span className="text-[14.5px] font-bold text-[#371024] whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
