"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  BILLING_SOLUTIONS,
  SETUP_STEPS,
  IMPACT_STATS,
  SMART_GROWTH_TABS,
  INDIAN_LANGUAGES,
  PUBLICATIONS,
} from "./data";

export function BillingSolutionSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = BILLING_SOLUTIONS[activeIdx];

  return (
    <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[760px] mx-auto mb-12 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Complete Billing Solution for Better Business Management
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
            Everything you expect from the best billing software, integrated into one seamless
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
                  <img
                    src={item.icon}
                    alt=""
                    width={44}
                    height={44}
                    className="w-11 h-11 object-contain shrink-0"
                  />
                  <div className="space-y-1">
                    <h3 className="text-[16px] font-bold text-[#371024]">{item.title}</h3>
                    <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{item.desc}</p>
                    {active && (
                      <a
                        href={item.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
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
            Start Billing in Minutes
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            How to Set Up Vyapar Billing Software Quickly?
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
            Start billing with 4 simple steps using our user-friendly, simple and fast billing
            software for small businesses.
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
              Watch how Vyapar helps businesses to create GST and Non-GST bills easily as per their
              requirement in minutes.
            </p>
          </div>
          <div className="max-w-[900px] mx-auto rounded-3xl overflow-hidden border border-[#E9B1C8] shadow-[0_10px_30px_rgba(55,16,36,0.07)] bg-white">
            <img
              src="/sites/vyapar/images/GST-and-non-gst-bill-creation-guide-on-Vyapar.webp"
              alt="GST and Non-GST bill creation guide on Vyapar"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[780px] mx-auto mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
              High-Tech Innovation
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              How is Vyapar GST Billing Software Making a Difference?
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
              See how upgrading from manual processes to our digital billing software in India
              accelerates operational efficiency across businesses of all sizes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#E9B1C8]/20 border border-[#CC8BA6] rounded-2xl p-7 text-center flex flex-col items-center space-y-3"
              >
                <img
                  src={stat.icon}
                  alt={stat.label}
                  width={56}
                  height={56}
                  className="w-14 h-14 object-contain"
                />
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
    <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[760px] mx-auto mb-8 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Smart GST Billing Software for Growing Businesses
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
              9+ Language Support
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Multi-Language Support Across India
            </h2>
            <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">
              Whether you are in a Metro city (Delhi, Mumbai, Bengaluru, Hyderabad, Chennai), a
              small town, or a rural area, our free billing software customer support is available
              in your native language. Download the app and get a free product demo from the support
              team in a language you speak.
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
              Priority Support &middot; 9+ Languages. Empowering millions of MSMEs to digitize
              their operations without language barriers.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Multi-Language-Support-Across-India-1-1024x716.webp"
              alt="Multi-Language Support Across India"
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
          Vyapar Covered in Top Publications
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="animate-vyh-marquee flex items-center gap-12 px-6">
          {[...PUBLICATIONS, ...PUBLICATIONS].map((pub, idx) => (
            <div
              key={`${pub.name}-${idx}`}
              className="shrink-0 bg-white border border-[#e8e8e8] rounded-xl px-6 py-4 flex items-center justify-center shadow-xs"
            >
              <img
                src={pub.logo}
                alt={pub.name}
                className="h-9 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
