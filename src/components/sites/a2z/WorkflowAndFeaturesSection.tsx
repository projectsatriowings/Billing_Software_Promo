"use client";

import { useState } from "react";
import { FEATURES, WORKFLOW_STEPS, type FeatureCategory } from "./data";
import { ThemedIcon } from "./ThemedIcon";

const CATEGORY_FILTERS: { id: FeatureCategory; label: string }[] = [
  { id: "all", label: "All Features" },
  { id: "billing", label: "Billing & Payments" },
  { id: "inventory", label: "Inventory & Textile" },
  { id: "gst", label: "GST, Shifts & Access" },
];

export function WorkflowAndFeaturesSection() {
  const [category, setCategory] = useState<FeatureCategory>("all");

  const visibleFeatures =
    category === "all" ? FEATURES : FEATURES.filter((f) => f.category === category);

  return (
    <>
      {/* Daily Store Workflow */}
      <section id="workflow" className="w-full bg-[#E9B1C8]/15 py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[720px] mx-auto mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3.5 py-1 rounded-full">
              Daily Operations
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              From Shift Opening to Day Closing
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
              Every counter action flows cleanly into your stock ledger, customer balances, and GST
              reports.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-[#E9B1C8] rounded-2xl p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(55,16,36,0.04)] hover:border-[#904C6B] hover:shadow-[0_6px_22px_rgba(144,76,107,0.12)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[12px] font-bold text-[#723351] bg-[#E9B1C8]/35 px-2.5 py-1 rounded-md">
                      {step.num}
                    </span>
                    <span className="text-[11px] font-semibold text-[#904C6B] tracking-wide uppercase">
                      {step.phase}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center mb-4">
                    <ThemedIcon name={step.icon} className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-[17px] font-bold text-[#371024] mb-2">{step.title}</h3>
                  <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Feature Suite */}
      <section id="features" className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[740px] mx-auto mb-8 space-y-3">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Everything Included in A2Z Billing
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85">
              Filter by module area to explore the verified capabilities built into the platform.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {CATEGORY_FILTERS.map((f) => {
              const active = category === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategory(f.id)}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#904C6B] text-white shadow-[0_4px_14px_rgba(114,51,81,0.22)]"
                      : "bg-[#F9EEF3]/70 text-[#551F3A] border border-[#E9B1C8] hover:border-[#904C6B]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFeatures.map((feat) => (
              <div
                key={feat.title}
                className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-[0_2px_10px_rgba(55,16,36,0.03)] hover:border-[#904C6B] hover:shadow-[0_6px_18px_rgba(144,76,107,0.1)] transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center mb-4">
                  <ThemedIcon name={feat.icon} className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-[16.5px] font-bold text-[#371024] mb-2">{feat.title}</h3>
                <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
