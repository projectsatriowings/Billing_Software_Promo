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
            Nationwide Coverage
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Supporting Local Small &amp; Medium Businesses Across Every Corner of India
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            From neighbourhood shop owners to growing manufacturers, Vyapar GST billing software is
            built for every Indian small business. Local language support, cloud &amp; offline-first
            reliability, and solutions designed around how SME owners actually do business.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Billing-Software-in-India-1.webp"
              alt="Billing Software in India"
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
    <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Your Business Journey, Simpler &amp; Safer
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            Vyapar billing software for your business supports you from the moment you open your
            shop until you close for the day.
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
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              The Real Multi-Device Experience
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
              Vyapar&rsquo;s cloud sync gives you the freedom to manage and monitor your business
              from both mobile and desktop billing software, while you are at a supplier&rsquo;s
              warehouse or even on a holiday.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="px-5 py-3.5 rounded-xl bg-[#E9B1C8]/25 border border-[#CC8BA6]">
                <div className="text-[20px] font-extrabold text-[#723351]">99.9% Uptime</div>
                <div className="text-[13px] font-medium text-[#551F3A]">Reliable</div>
              </div>
              <div className="px-5 py-3.5 rounded-xl bg-[#E9B1C8]/15 border border-[#E9B1C8]">
                <div className="text-[20px] font-extrabold text-[#371024]">Instant Cloud Sync</div>
                <div className="text-[13px] font-medium text-[#551F3A]">Mobile &amp; Desktop</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Multi-Device-feature-of-Vyapar-1024x605.webp"
              alt="Multi-Device feature of Vyapar"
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
            Built for India
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Why Businesses Choose Vyapar Billing Software?
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
            Watch how Indian small business owners simplify GST billing, save time, and grow their
            profits.
          </p>
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 gap-4 max-w-[540px] mx-auto mb-10">
          <div className="bg-white border border-[#E9B1C8] rounded-xl p-4 text-center shadow-xs">
            <div className="text-[26px] font-extrabold text-[#904C6B]">80% Time Saved</div>
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#723351] mt-1">
              Manual Work Reduced
            </div>
          </div>
          <div className="bg-white border border-[#E9B1C8] rounded-xl p-4 text-center shadow-xs">
            <div className="text-[26px] font-extrabold text-[#904C6B]">100% Accuracy</div>
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#723351] mt-1">
              GST Calculations
            </div>
          </div>
        </div>

        {/* Story Cards */}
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
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-[#E9B1C8]/40">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#CC8BA6]"
                    />
                    <div>
                      <div className="text-[14.5px] font-bold text-[#371024]">{t.name}</div>
                      <div className="text-[12.5px] text-[#723351]">{t.role}</div>
                    </div>
                  </div>
                  <a
                    href={t.storyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-semibold text-[#904C6B] hover:text-[#723351] hover:underline"
                  >
                    Read story &rsaquo;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Story Preview Modal */}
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
              aria-label="Close story"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#904C6B] hover:bg-[#E9B1C8]/25 hover:text-[#371024] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-[20px] font-bold text-[#371024]">{activeStory.buttonText}</h3>
            <img
              src={activeStory.thumbnail}
              alt={activeStory.name}
              className="w-full rounded-xl object-cover aspect-video"
            />
            <p className="text-[15px] text-[#551F3A] leading-relaxed">
              &ldquo;{activeStory.quote}&rdquo; &mdash; <strong>{activeStory.name}</strong> (
              {activeStory.role})
            </p>
            <a
              href={activeStory.storyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#904C6B] text-white text-[14px] font-semibold hover:bg-[#723351]"
            >
              Read Full Story on Vyapar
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
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[780px] mx-auto mb-12">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
            Why Vyapar is the Best Billing Software for Small Businesses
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
