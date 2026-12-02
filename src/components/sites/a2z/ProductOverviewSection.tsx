"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { KEY_HIGHLIGHTS, OVERVIEW_TABS } from "./data";

export function ProductOverviewSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = OVERVIEW_TABS[activeIdx];

  return (
    <section id="overview" className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-10 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
            About A2Z Billing
          </span>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#371024] leading-tight">
            One Platform for Billing, Inventory, Variants &amp; GST
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            Built for retail shops, supermarkets, textile &amp; apparel stores, and wholesalers,
            A2Z Billing connects counter POS, back-office stock, supplier inwarding, and GST
            reporting in a single live PostgreSQL system.
          </p>
        </div>

        {/* 4 Key Highlights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {KEY_HIGHLIGHTS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#F9EEF3]/60 border border-[#E9B1C8] rounded-2xl p-5 text-center hover:border-[#904C6B] transition-colors"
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
                className={`px-4 sm:px-5 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#904C6B] text-white shadow-[0_4px_14px_rgba(114,51,81,0.28)]"
                    : "bg-white text-[#551F3A] border border-[#CC8BA6] hover:border-[#904C6B]"
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        <div className="bg-[#F9EEF3]/40 border border-[#E9B1C8] rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
          </div>

          {/* Clean Structured Product Spec Card */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#CC8BA6]/70 rounded-2xl p-5 sm:p-6 shadow-[0_8px_28px_rgba(55,16,36,0.07)] space-y-4">
              <div className="flex items-center justify-between border-b border-[#E9B1C8]/60 pb-3.5">
                <span className="text-[15px] font-bold text-[#371024]">{current.previewTitle}</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#904C6B]" />
              </div>
              <div className="divide-y divide-[#E9B1C8]/40">
                {current.previewRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <span className="text-[13px] font-medium text-[#723351]">{row.label}</span>
                    <span className="text-[13.5px] font-bold text-[#371024]">{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#F9EEF3] border border-[#E9B1C8] rounded-xl px-4 py-2.5 text-[12.5px] font-semibold text-[#723351]">
                {current.previewHighlight}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
