"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { KEY_HIGHLIGHTS, OVERVIEW_TABS } from "./data";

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
    <section id="overview" className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-10 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
            About Atriowings Billing Software
          </span>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#371024] leading-tight">
            One Platform for Billing, Inventory, Variants &amp; GST
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            Built for retail shops, supermarkets, and textile &amp; apparel stores,
            Atriowings Billing Software connects counter POS, back-office stock, supplier inwarding, and GST
            reporting in a single live PostgreSQL system.
          </p>
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-2 max-w-[600px] mx-auto gap-4 mb-12">
          {KEY_HIGHLIGHTS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#F9EEF3]/60 border border-[#E9B1C8] rounded-2xl p-5 text-center hover:-translate-y-1 hover:border-[#904C6B] hover:bg-[#F9EEF3] hover:shadow-[0_10px_24px_-6px_rgba(144,76,107,0.18)] transition-all duration-300 ease-out"
            >
              <div className="text-[22px] sm:text-[26px] font-extrabold text-[#904C6B] leading-tight">
                {stat.value}
              </div>
              <div className="text-[13px] sm:text-[14px] font-semibold text-[#551F3A] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Capability Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {OVERVIEW_TABS.map((tab, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${active
                    ? "bg-[#904C6B] text-white shadow-[0_4px_14px_rgba(114,51,81,0.28)]"
                    : "bg-white text-[#551F3A] border border-[#CC8BA6] hover:border-[#904C6B] hover:bg-[#F9EEF3]/60"
                  }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        <div
          key={current.id}
          className="bg-[#F9EEF3]/40 border border-[#E9B1C8] rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300"
        >
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/40 px-3 py-1 rounded-full">
              {current.badge}
            </span>
            <h3 className="text-[23px] sm:text-[27px] font-bold text-[#371024] leading-snug">
              {current.title}
            </h3>
            <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">{current.desc}</p>
            <ul className="space-y-2.5 pt-1">
              {current.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-[14px] text-[#371024] font-medium">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Compact Spec Grid */}
            <div
              className={`grid grid-cols-1 gap-2.5 pt-2 ${current.previewRows.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                }`}
            >
              {current.previewRows.map((row) => (
                <div
                  key={row.label}
                  className="bg-white/90 border border-[#E9B1C8]/80 rounded-xl px-3.5 py-2.5"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-[#904C6B]">
                    {row.label}
                  </div>
                  <div className="text-[13px] font-bold text-[#371024] mt-0.5">{row.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Product Screenshot */}
          <div className="lg:col-span-6">
            <div className="group rounded-2xl overflow-hidden shadow-[0_16px_40px_-10px_rgba(55,16,36,0.2)] hover:-translate-y-1 hover:shadow-[0_22px_48px_-10px_rgba(144,76,107,0.28)] transition-all duration-300 ease-out">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
