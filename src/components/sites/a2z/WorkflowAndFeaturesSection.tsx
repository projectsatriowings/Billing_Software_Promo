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
      {/* Daily Store Workflow — Connected Timeline (No Cards) */}
      <section
        id="workflow"
        className="w-full bg-[#F9EEF3]/65 py-16 md:py-24 border-y border-[#E9B1C8]/70"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[700px] mb-12 lg:mb-16 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Daily Operations
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              From Shift Opening to Day Closing
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
              Every counter action flows cleanly into your stock ledger, customer balances, and GST
              reports.
            </p>
          </div>

          {/* Desktop & Tablet Connected Horizontal Timeline */}
          <div className="relative hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {/* Horizontal connecting line on desktop */}
            <div
              className="hidden lg:block absolute top-5 left-5 right-5 h-px bg-[#CC8BA6]/80"
              aria-hidden="true"
            />
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.num} className="relative flex flex-col">
                <div className="flex items-center gap-3 mb-5 relative z-10">
                  <span className="w-10 h-10 rounded-full bg-[#371024] text-white text-[13px] font-extrabold flex items-center justify-center shrink-0 ring-4 ring-[#F9EEF3]">
                    {step.num}
                  </span>
                  <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B] bg-[#F9EEF3] pr-2">
                    {step.phase}
                  </span>
                </div>
                <h3 className="text-[18px] font-bold text-[#371024] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#551F3A]/85 leading-[1.65]">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Mobile Connected Vertical Timeline */}
          <div className="sm:hidden relative pl-7 border-l-2 border-[#CC8BA6]/80 space-y-8 ml-3">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.num} className="relative">
                <span className="absolute -left-[41px] top-0 w-7 h-7 rounded-full bg-[#371024] text-white text-[11px] font-extrabold flex items-center justify-center ring-4 ring-[#F9EEF3]">
                  {step.num}
                </span>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#904C6B] mb-1">
                  {step.phase}
                </span>
                <h3 className="text-[17px] font-bold text-[#371024] mb-1.5 leading-snug">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#551F3A]/85 leading-[1.65]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Feature Suite — Editorial Directory Rows (No Cards) */}
      <section id="features" className="w-full bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E9B1C8]/80">
            <div className="max-w-[680px] space-y-3">
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                Everything Included in Atriowings Billing Software
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
                Filter by module area to explore the verified capabilities built into the platform.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_FILTERS.map((f) => {
                const active = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCategory(f.id)}
                    className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#371024] text-white"
                        : "bg-[#F9EEF3]/70 text-[#551F3A] hover:bg-[#E9B1C8]/35 hover:text-[#371024]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two-Column Editorial Directory Rows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {visibleFeatures.map((feat) => (
              <div
                key={feat.title}
                className="group flex items-start gap-4 py-6 border-b border-[#E9B1C8]/75 transition-colors"
              >
                <div className="pt-0.5 text-[#904C6B] shrink-0 transition-transform duration-200 group-hover:scale-110">
                  <ThemedIcon name={feat.icon} className="w-5.5 h-5.5" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-[16.5px] font-bold text-[#371024] group-hover:text-[#723351] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-[14px] text-[#551F3A]/80 leading-[1.65]">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
