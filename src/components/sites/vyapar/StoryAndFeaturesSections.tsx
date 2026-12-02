"use client";

import { useState } from "react";
import { Play, X, ChevronDown, ChevronUp } from "lucide-react";
import {
  LOCAL_STATS,
  JOURNEY_STEPS,
  TESTIMONIALS,
  FEATURES,
} from "./data";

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
            Billing brings POS billing, inventory tracking, customer khata, and GST reporting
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
                <img
                  src={step.icon}
                  alt={step.title}
                  width={52}
                  height={52}
                  className="w-13 h-13 object-contain mb-4"
                />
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
              Run on Web, Windows Desktop &amp; Android
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
              Access A2Z Billing from your counter PC using the Windows Desktop app, any modern web
              browser, or the Android app — all connected to your central PostgreSQL database.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="px-5 py-3.5 rounded-xl bg-[#E9B1C8]/25 border border-[#CC8BA6]">
                <div className="text-[20px] font-extrabold text-[#723351]">Windows &amp; Web</div>
                <div className="text-[13px] font-medium text-[#551F3A]">Central Live Database</div>
              </div>
              <div className="px-5 py-3.5 rounded-xl bg-[#E9B1C8]/15 border border-[#E9B1C8]">
                <div className="text-[20px] font-extrabold text-[#371024]">Android &amp; Scanner</div>
                <div className="text-[13px] font-medium text-[#551F3A]">Mobile App &amp; Camera Bridge</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Multi-Device-feature-of-Vyapar-1024x605.webp"
              alt="A2Z Billing across Web, Windows Desktop, and Android"
              className="w-full max-w-[540px] h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [activeStory, setActiveStory] = useState<(typeof TESTIMONIALS)[number] | null>(null);

  return (
    <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-10 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
            Verified Workflows
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            How A2Z Billing Works Across Your Store
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
            Explore how counter POS checkout and back-office inventory, khata, and GST workflows
            stay connected in real time.
          </p>
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 gap-4 max-w-[540px] mx-auto mb-10">
          <div className="bg-white border border-[#E9B1C8] rounded-xl p-4 text-center shadow-xs">
            <div className="text-[24px] font-extrabold text-[#904C6B]">Atomic Stock</div>
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#723351] mt-1">
              Auto Updates on Sale &amp; Return
            </div>
          </div>
          <div className="bg-white border border-[#E9B1C8] rounded-xl p-4 text-center shadow-xs">
            <div className="text-[24px] font-extrabold text-[#904C6B]">IN-GST-1.0</div>
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#723351] mt-1">
              CGST, SGST &amp; IGST Engine
            </div>
          </div>
        </div>

        {/* Workflow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#E9B1C8] rounded-2xl overflow-hidden shadow-[0_4px_18px_rgba(55,16,36,0.05)] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveStory(t)}
                className="relative group w-full aspect-video overflow-hidden bg-[#371024] cursor-pointer"
              >
                <img
                  src={t.thumbnail}
                  alt={t.buttonText}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#371024]/30 group-hover:bg-[#371024]/45 transition-colors flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#904C6B] text-white flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </span>
                </div>
              </button>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-[15.5px] text-[#371024] font-medium leading-relaxed">
                  {t.quote}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-[#E9B1C8]/40">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-contain border border-[#CC8BA6] p-1 bg-[#E9B1C8]/15"
                    />
                    <div>
                      <div className="text-[14.5px] font-bold text-[#371024]">{t.name}</div>
                      <div className="text-[12.5px] text-[#723351]">{t.role}</div>
                    </div>
                  </div>
                  <a
                    href={t.storyLink}
                    className="text-[13px] font-semibold text-[#904C6B] hover:text-[#723351] hover:underline"
                  >
                    Explore &rsaquo;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Workflow Preview Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-[100] bg-[#371024]/65 flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-[560px] w-full p-6 relative shadow-2xl space-y-4 border border-[#CC8BA6]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveStory(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#904C6B] hover:bg-[#E9B1C8]/25 hover:text-[#371024] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-[20px] font-bold text-[#371024]">{activeStory.name}</h3>
            <img
              src={activeStory.thumbnail}
              alt={activeStory.name}
              className="w-full rounded-xl object-cover aspect-video"
            />
            <p className="text-[15px] text-[#551F3A] leading-relaxed">
              {activeStory.quote}
            </p>
            <a
              href={activeStory.storyLink}
              onClick={() => setActiveStory(null)}
              className="inline-block px-5 py-2.5 rounded-xl bg-[#904C6B] text-white text-[14px] font-semibold hover:bg-[#723351]"
            >
              View Related Features
            </a>
          </div>
        </div>
      )}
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
              <img
                src={feat.icon}
                alt={feat.title}
                width={48}
                height={48}
                className="w-12 h-12 object-contain mb-4"
              />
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
