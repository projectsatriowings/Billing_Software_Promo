"use client";

import { useState } from "react";
import { WORKFLOW_STEPS, type FeatureCategory } from "./data";
import { FeatureEcosystemVisual } from "./FeatureEcosystemVisual";
import { ScrollReveal } from "./motion/ScrollReveal";

const WORKFLOW_NODE_ANIMATIONS = [
  "animate-workflow-node-1",
  "animate-workflow-node-2",
  "animate-workflow-node-3",
  "animate-workflow-node-4",
] as const;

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
          <ScrollReveal variant="editorial" className="max-w-[700px] mb-12 lg:mb-16 space-y-3">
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
          </ScrollReveal>

          {/* Desktop & Tablet Connected Horizontal Timeline */}
          <div className="relative hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {/* Base Horizontal Connector + Flowing SVG Progress Beam (Desktop 4-col) */}
            <div
              className="hidden lg:block absolute top-[14px] left-[20px] right-[calc(25%-44px)] h-3 pointer-events-none"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 1000 12"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id="workflowBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E9B1C8" />
                    <stop offset="55%" stopColor="#904C6B" />
                    <stop offset="100%" stopColor="#E9B1C8" />
                  </linearGradient>
                </defs>
                {/* Muted Base Connector */}
                <line
                  x1="0"
                  y1="6"
                  x2="1000"
                  y2="6"
                  stroke="#AE6987"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
                {/* Soft Glow Underlay */}
                <line
                  x1="0"
                  y1="6"
                  x2="1000"
                  y2="6"
                  stroke="#E9B1C8"
                  strokeOpacity="0.55"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="1000"
                  className="animate-workflow-beam motion-reduce:hidden"
                />
                {/* Primary Gradient Beam */}
                <line
                  x1="0"
                  y1="6"
                  x2="1000"
                  y2="6"
                  stroke="url(#workflowBeamGrad)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="1000"
                  className="animate-workflow-beam motion-reduce:hidden"
                />
              </svg>

              {/* Tiny Luminous Leading Point */}
              <span className="animate-workflow-lead motion-reduce:hidden absolute top-1/2 w-2.5 h-2.5 rounded-full bg-white ring-2 ring-[#E9B1C8] shadow-[0_0_10px_2px_rgba(233,177,200,0.95)]" />
            </div>

            {WORKFLOW_STEPS.map((step, idx) => (
              <ScrollReveal key={step.num} variant="stagger" delayMs={idx * 75} className="relative flex flex-col">
                <div className="flex items-center gap-3 mb-5 relative z-10">
                  <span
                    className={`w-10 h-10 rounded-full bg-[#371024] text-white text-[13px] font-extrabold flex items-center justify-center shrink-0 ring-4 ring-[#F9EEF3] transition-colors ${WORKFLOW_NODE_ANIMATIONS[idx] ?? ""}`}
                  >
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
              </ScrollReveal>
            ))}
          </div>

          {/* Mobile Connected Vertical Timeline */}
          <div className="sm:hidden relative pl-7 border-l-2 border-[#CC8BA6]/45 space-y-8 ml-3">
            <span
              className="animate-workflow-vertical motion-reduce:hidden absolute -left-[2px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#E9B1C8] via-[#904C6B] to-[#E9B1C8]"
              aria-hidden="true"
            />
            {WORKFLOW_STEPS.map((step, idx) => (
              <div key={step.num} className="relative">
                <span
                  className={`absolute -left-[41px] top-0 w-7 h-7 rounded-full bg-[#371024] text-white text-[11px] font-extrabold flex items-center justify-center ring-4 ring-[#F9EEF3] ${WORKFLOW_NODE_ANIMATIONS[idx] ?? ""}`}
                >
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
            <ScrollReveal variant="editorial" className="max-w-[540px] space-y-3">
              <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
                Connected Billing Ecosystem
              </span>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                Everything Included in Atriowings Billing Software
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
                Filter by module area to explore the verified capabilities built into the platform.
              </p>
            </ScrollReveal>

            {/* Category Filter Controls — Single-Line Underline Tabs */}
            <div
              role="group"
              aria-label="Filter features by category"
              className="flex items-center gap-5 border-b border-[#E9B1C8]/80 overflow-x-auto shrink-0"
            >
              {CATEGORY_FILTERS.map((f) => {
                const active = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategoryChange(f.id)}
                    className={`relative pb-2.5 text-[13.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#904C6B] rounded-sm ${
                      active
                        ? "font-bold text-[#371024] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#904C6B] after:rounded-full"
                        : "font-medium text-[#723351]/75 hover:text-[#371024]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Central Animated Ecosystem + Floating Connected Modules */}
          <FeatureEcosystemVisual
            activeCategory={category}
            selectedFeatureTitle={selectedFeatureTitle}
            onSelectFeature={setSelectedFeatureTitle}
          />
        </div>
      </section>
    </>
  );
}
