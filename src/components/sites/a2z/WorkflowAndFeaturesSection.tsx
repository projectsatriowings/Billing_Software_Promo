"use client";

import { useState } from "react";
import { WORKFLOW_STEPS, type FeatureCategory } from "./data";
import { FeatureEcosystemVisual } from "./FeatureEcosystemVisual";
import { FeatureDirectory } from "./FeatureDirectory";

const CATEGORY_FILTERS: { id: FeatureCategory; label: string }[] = [
  { id: "all", label: "All Features" },
  { id: "billing", label: "Billing & Payments" },
  { id: "inventory", label: "Inventory & Textile" },
  { id: "gst", label: "GST, Shifts & Access" },
];

export function WorkflowAndFeaturesSection() {
  const [category, setCategory] = useState<FeatureCategory>("all");
  const [selectedFeatureTitle, setSelectedFeatureTitle] = useState<string | null>(null);

  const handleCategoryChange = (nextCategory: FeatureCategory) => {
    setCategory(nextCategory);
    setSelectedFeatureTitle(null);
  };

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

      {/* Complete Feature Suite — Animated Product Ecosystem + Editorial Feature Directory */}
      <section id="features" className="w-full bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div className="max-w-[680px] space-y-3">
              <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
                Connected Billing Ecosystem
              </span>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                Everything Included in Atriowings Billing Software
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
                Filter by module area to explore the verified capabilities built into the platform.
              </p>
            </div>

            {/* Category Filter Controls */}
            <div
              role="group"
              aria-label="Filter features by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORY_FILTERS.map((f) => {
                const active = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategoryChange(f.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[13.5px] font-semibold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#904C6B] ${
                      active
                        ? "bg-[#371024] border-[#371024] text-white"
                        : "bg-[#F9EEF3]/70 border-[#E9B1C8] text-[#551F3A] hover:border-[#904C6B] hover:text-[#371024]"
                    }`}
                  >
                    {active && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E9B1C8]" aria-hidden="true" />
                    )}
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Central Animated POS Showcase + Floating Connected Ecosystem */}
          <FeatureEcosystemVisual
            activeCategory={category}
            selectedFeatureTitle={selectedFeatureTitle}
            onSelectFeature={setSelectedFeatureTitle}
          />

          {/* Complete 15-Feature Editorial Directory */}
          <FeatureDirectory
            activeCategory={category}
            selectedFeatureTitle={selectedFeatureTitle}
            onSelectFeature={setSelectedFeatureTitle}
          />
        </div>
      </section>
    </>
  );
}
