"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { KEY_HIGHLIGHTS, OVERVIEW_TABS } from "./data";
import { ImageMaskReveal } from "./motion/ImageMaskReveal";
import { ScrollReveal } from "./motion/ScrollReveal";

const TAB_AUTO_SCROLL_MS = 5000;

export function ProductOverviewSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = OVERVIEW_TABS[activeIdx];

  useEffect(() => {
    if (OVERVIEW_TABS.length <= 1) return;

    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % OVERVIEW_TABS.length);
    }, TAB_AUTO_SCROLL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIdx]);

  return (
    <section id="overview" className="w-full bg-white py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header + Typography-led Key Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-[#E9B1C8]/80">
          <ScrollReveal variant="editorial" className="lg:col-span-7 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              About Atriowings Billing Software
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              One Platform for Billing, Inventory, Variants &amp; GST
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7] max-w-[660px]">
              Built for retail shops, supermarkets, and textile &amp; apparel stores,
              Atriowings Billing Software connects counter POS, back-office stock, supplier inwarding, and GST
              reporting in a single live PostgreSQL system.
            </p>
          </ScrollReveal>

          {/* Large Typography-Led Figures with Vertical Divider */}
          <ScrollReveal variant="right" delayMs={100} className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end divide-y sm:divide-y-0 sm:divide-x divide-[#E9B1C8]">
            {KEY_HIGHLIGHTS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx === 0 ? "pb-4 sm:pb-0 sm:pr-7" : "pt-4 sm:pt-0 sm:pl-7"
                }`}
              >
                <div className="text-[28px] sm:text-[32px] font-extrabold text-[#904C6B] leading-tight tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[13px] sm:text-[13.5px] font-semibold text-[#371024] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>

        {/* Refined Underline Capability Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-[#E9B1C8]/80 mt-6 mb-10">
          {OVERVIEW_TABS.map((tab, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative py-3.5 text-[14px] sm:text-[14.5px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "text-[#371024]"
                    : "text-[#723351]/75 hover:text-[#371024]"
                }`}
              >
                <span>{tab.tabLabel}</span>
                {active && (
                  <span
                    className="neon-nav-indicator absolute left-0 right-0 -bottom-px h-[2.5px] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Two-Column Editorial Presentation */}
        <div
          key={current.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center animate-in fade-in duration-300"
        >
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              {current.badge}
            </span>
            <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024] leading-snug tracking-tight">
              {current.title}
            </h3>
            <p className="text-[15px] text-[#551F3A]/85 leading-[1.7]">{current.desc}</p>

            <ul className="space-y-2.5 pt-1">
              {current.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-[14px] text-[#371024] font-medium">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Compact Inline Specifications with Dividers */}
            <div
              className={`grid grid-cols-1 gap-y-3 sm:gap-y-0 pt-4 pb-1 border-t border-[#E9B1C8]/80 divide-y sm:divide-y-0 sm:divide-x divide-[#E9B1C8]/80 ${
                current.previewRows.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
              }`}
            >
              {current.previewRows.map((row, rIdx) => (
                <div
                  key={row.label}
                  className={`${
                    rIdx === 0
                      ? "pb-2 sm:pb-0 sm:pr-4"
                      : rIdx === current.previewRows.length - 1
                      ? "pt-2 sm:pt-0 sm:pl-4"
                      : "py-2 sm:py-0 sm:px-4"
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#904C6B]">
                    {row.label}
                  </div>
                  <div className="text-[13px] font-bold text-[#371024] mt-0.5">{row.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Large Screenshot with Image Mask Reveal */}
          <div className="lg:col-span-7">
            <ImageMaskReveal direction="up">
              <div className="group rounded-xl overflow-hidden border border-[#E9B1C8]/80 shadow-[0_24px_60px_-16px_rgba(55,16,36,0.2)] transition-all duration-300 ease-out">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
