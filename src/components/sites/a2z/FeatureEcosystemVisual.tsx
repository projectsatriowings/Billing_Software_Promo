"use client";

import { useEffect, useRef, useState } from "react";
import { FEATURES, type FeatureCategory, type FeatureItem } from "./data";
import { ThemedIcon } from "./ThemedIcon";

type NodeVariant = "pill" | "orb" | "status";

interface NodeSlot {
  /** Percentage coordinates (0-100) within the desktop SVG viewBox (1000 x 620) */
  xPct: number;
  yPct: number;
  /** CSS alignment anchor so labels grow outward from the center */
  anchor: "left" | "right" | "center";
  variant: NodeVariant;
  floatClass: "animate-eco-float-a" | "animate-eco-float-b" | "";
  delayMs: number;
}

/**
 * Spatial slots for the 15 verified FEATURES items around the central POS terminal.
 * Uses FEATURES array order as the single source of truth without duplicating feature copy.
 */
const ECOSYSTEM_SLOTS: NodeSlot[] = [
  // Billing & Payments (0-4)
  { xPct: 16, yPct: 10, anchor: "center", variant: "status", floatClass: "animate-eco-float-a", delayMs: 0 },
  { xPct: 11, yPct: 28, anchor: "left", variant: "pill", floatClass: "animate-eco-float-b", delayMs: 300 },
  { xPct: 10, yPct: 50, anchor: "left", variant: "orb", floatClass: "animate-eco-float-a", delayMs: 600 },
  { xPct: 12, yPct: 72, anchor: "left", variant: "status", floatClass: "animate-eco-float-b", delayMs: 200 },
  { xPct: 20, yPct: 90, anchor: "center", variant: "pill", floatClass: "", delayMs: 0 },

  // Inventory & Textile (5-9)
  { xPct: 50, yPct: 7, anchor: "center", variant: "orb", floatClass: "animate-eco-float-b", delayMs: 400 },
  { xPct: 84, yPct: 10, anchor: "center", variant: "status", floatClass: "animate-eco-float-a", delayMs: 150 },
  { xPct: 89, yPct: 28, anchor: "right", variant: "pill", floatClass: "animate-eco-float-b", delayMs: 500 },
  { xPct: 90, yPct: 50, anchor: "right", variant: "orb", floatClass: "animate-eco-float-a", delayMs: 250 },
  { xPct: 88, yPct: 72, anchor: "right", variant: "pill", floatClass: "", delayMs: 0 },

  // GST, Shifts & Access (10-14)
  { xPct: 80, yPct: 90, anchor: "center", variant: "status", floatClass: "animate-eco-float-b", delayMs: 350 },
  { xPct: 61, yPct: 92, anchor: "center", variant: "pill", floatClass: "animate-eco-float-a", delayMs: 100 },
  { xPct: 39, yPct: 92, anchor: "center", variant: "orb", floatClass: "animate-eco-float-b", delayMs: 450 },
  { xPct: 23, yPct: 39, anchor: "left", variant: "orb", floatClass: "", delayMs: 0 },
  { xPct: 77, yPct: 39, anchor: "right", variant: "status", floatClass: "animate-eco-float-a", delayMs: 550 },
];

interface FeatureEcosystemVisualProps {
  activeCategory: FeatureCategory;
  selectedFeatureTitle: string | null;
  onSelectFeature: (title: string | null) => void;
}

export function FeatureEcosystemVisual({
  activeCategory,
  selectedFeatureTitle,
  onSelectFeature,
}: FeatureEcosystemVisualProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeTitle = hoveredTitle ?? selectedFeatureTitle;

  const isFeatureInCategory = (feat: FeatureItem) =>
    activeCategory === "all" || feat.category === activeCategory;

  // Compact subset for Tablet (6) and Mobile (5) so central POS stays clear and readable
  const compactFeatures =
    activeCategory === "all"
      ? [FEATURES[0], FEATURES[2], FEATURES[5], FEATURES[6], FEATURES[10], FEATURES[11]]
      : FEATURES.filter((f) => f.category === activeCategory);

  return (
    <div
      ref={stageRef}
      className={`relative w-full ${!isInView ? "eco-paused" : ""}`}
    >
      {/* DESKTOP (lg+): Interactive Orbital & Connected Ecosystem */}
      <div className="group/ecosystem hidden lg:block relative w-full h-[600px] xl:h-[640px] rounded-3xl bg-gradient-to-b from-[#FDF8FA] via-[#F9EEF3]/55 to-[#FDF8FA] border border-[#E9B1C8]/80">
        {/* Clipped background SVG layer so active node popovers can expand cleanly above */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Subtle SVG Orbit Rings & 15 Connector Paths */}
        <svg
          viewBox="0 0 1000 620"
          preserveAspectRatio="none"
          className="w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ecoCenterGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E9B1C8" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#CC8BA6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="500" cy="310" r="245" fill="url(#ecoCenterGlow)" />

          {/* Delicate Orbit Rings */}
          <ellipse
            cx="500"
            cy="310"
            rx="340"
            ry="235"
            fill="none"
            stroke="#CC8BA6"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="animate-eco-orbit"
          />
          <ellipse
            cx="500"
            cy="310"
            rx="245"
            ry="170"
            fill="none"
            stroke="#E9B1C8"
            strokeOpacity="0.5"
            strokeWidth="1"
          />

          {/* Connector Lines from Central POS (500, 310) to each Node */}
          {FEATURES.map((feat, idx) => {
            const slot = ECOSYSTEM_SLOTS[idx];
            if (!slot) return null;
            const tx = (slot.xPct / 100) * 1000;
            const ty = (slot.yPct / 100) * 620;
            const cx = 500 + (tx - 500) * 0.48;
            const cy = 310 + (ty - 310) * 0.18;

            const inCat = isFeatureInCategory(feat);
            const isHighlighted = activeTitle === feat.title;

            return (
              <g key={feat.title}>
                <path
                  d={`M 500 310 Q ${cx} ${cy} ${tx} ${ty}`}
                  fill="none"
                  stroke={isHighlighted ? "#723351" : "#CC8BA6"}
                  strokeWidth={isHighlighted ? 2.2 : inCat ? 1.25 : 0.9}
                  strokeOpacity={isHighlighted ? 0.95 : inCat ? 0.55 : 0.16}
                  className="transition-all duration-300"
                />
                {(isHighlighted || (inCat && idx % 2 === 0)) && (
                  <path
                    d={`M 500 310 Q ${cx} ${cy} ${tx} ${ty}`}
                    fill="none"
                    stroke={isHighlighted ? "#371024" : "#904C6B"}
                    strokeWidth={isHighlighted ? 2.2 : 1.5}
                    strokeOpacity={isHighlighted ? 0.9 : 0.6}
                    strokeDasharray="4 20"
                    className="animate-eco-signal"
                  />
                )}
              </g>
            );
          })}
        </svg>
        </div>

        {/* Central Product Visual — Transparent 3D Ecosystem Illustration */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[520px] xl:w-[600px] pointer-events-none">
          <div
            className="absolute -inset-6 rounded-full bg-[#E9B1C8]/40 blur-3xl animate-eco-glow"
            aria-hidden="true"
          />
          <img
            src="/images/a2z/billing-ecosystem-center.png"
            alt="Atriowings Billing Software connected multi-industry billing ecosystem"
            className="relative w-full h-auto block object-contain scale-[1.06] drop-shadow-[0_22px_40px_rgba(55,16,36,0.22)] transition-transform duration-500 ease-out group-hover/ecosystem:scale-[1.12]"
          />
        </div>

        {/* 15 Floating Connected Feature Nodes */}
        {FEATURES.map((feat, idx) => {
          const slot = ECOSYSTEM_SLOTS[idx];
          if (!slot) return null;

          const inCat = isFeatureInCategory(feat);
          const isSelected = selectedFeatureTitle === feat.title;
          const isHovered = hoveredTitle === feat.title;
          const isActive = isSelected || isHovered;

          const translateClass =
            slot.anchor === "center"
              ? "-translate-x-1/2 -translate-y-1/2"
              : slot.anchor === "left"
              ? "-translate-x-1/4 -translate-y-1/2"
              : "-translate-x-3/4 -translate-y-1/2";

          const verticalPopover =
            slot.yPct >= 65 ? "bottom-full mb-2.5" : "top-full mt-2.5";
          const horizontalPopover =
            slot.xPct <= 25
              ? "left-0"
              : slot.xPct >= 75
              ? "right-0"
              : "left-1/2 -translate-x-1/2";

          return (
            <div
              key={feat.title}
              style={{ left: `${slot.xPct}%`, top: `${slot.yPct}%` }}
              className={`absolute ${isActive ? "z-50" : "z-30"} ${translateClass} transition-opacity duration-300 ${
                inCat ? "opacity-100" : "opacity-30 hover:opacity-95 focus-within:opacity-100"
              }`}
            >
              <div
                style={slot.delayMs ? { animationDelay: `${slot.delayMs}ms` } : undefined}
                className={`relative ${isActive ? "" : slot.floatClass}`}
              >
                {slot.variant === "orb" ? (
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredTitle(feat.title)}
                    onMouseLeave={() => setHoveredTitle(null)}
                    onFocus={() => setHoveredTitle(feat.title)}
                    onBlur={() => setHoveredTitle(null)}
                    onClick={() =>
                      onSelectFeature(isSelected ? null : feat.title)
                    }
                    aria-pressed={isSelected}
                    aria-label={feat.title}
                    className={`group flex items-center gap-2 rounded-full pr-3 pl-1.5 py-1 border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#904C6B] ${
                      isActive
                        ? "bg-[#371024] border-[#371024] text-white shadow-[0_12px_28px_rgba(55,16,36,0.3)]"
                        : "bg-white/95 border-[#CC8BA6]/80 text-[#371024] shadow-[0_6px_18px_rgba(55,16,36,0.08)] hover:border-[#904C6B]"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#904C6B] text-white"
                          : "bg-[#F9EEF3] text-[#904C6B] group-hover:bg-[#904C6B] group-hover:text-white"
                      }`}
                    >
                      <ThemedIcon name={feat.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span
                      className={`text-[11.5px] font-semibold whitespace-nowrap ${
                        isActive ? "" : "max-w-[165px] truncate"
                      }`}
                    >
                      {feat.title}
                    </span>
                  </button>
                ) : slot.variant === "status" ? (
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredTitle(feat.title)}
                    onMouseLeave={() => setHoveredTitle(null)}
                    onFocus={() => setHoveredTitle(feat.title)}
                    onBlur={() => setHoveredTitle(null)}
                    onClick={() =>
                      onSelectFeature(isSelected ? null : feat.title)
                    }
                    aria-pressed={isSelected}
                    aria-label={feat.title}
                    className={`group flex items-center gap-2 rounded-lg px-2.5 py-1.5 border backdrop-blur-xs transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#904C6B] ${
                      isActive
                        ? "bg-[#723351] border-[#371024] text-white shadow-[0_12px_28px_rgba(55,16,36,0.3)]"
                        : "bg-white/92 border-[#E9B1C8] text-[#371024] shadow-[0_4px_14px_rgba(55,16,36,0.07)] hover:border-[#904C6B]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isActive ? "bg-[#E9B1C8]" : "bg-[#904C6B]"
                      }`}
                      aria-hidden="true"
                    />
                    <ThemedIcon
                      name={feat.icon}
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? "text-[#E9B1C8]" : "text-[#904C6B]"
                      }`}
                    />
                    <span
                      className={`text-[11.5px] font-semibold whitespace-nowrap ${
                        isActive ? "" : "max-w-[170px] truncate"
                      }`}
                    >
                      {feat.title}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredTitle(feat.title)}
                    onMouseLeave={() => setHoveredTitle(null)}
                    onFocus={() => setHoveredTitle(feat.title)}
                    onBlur={() => setHoveredTitle(null)}
                    onClick={() =>
                      onSelectFeature(isSelected ? null : feat.title)
                    }
                    aria-pressed={isSelected}
                    aria-label={feat.title}
                    className={`group flex items-center gap-2 rounded-full px-3 py-1.5 border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#904C6B] ${
                      isActive
                        ? "bg-[#904C6B] border-[#723351] text-white shadow-[0_12px_28px_rgba(114,51,81,0.3)]"
                        : "bg-white/95 border-[#CC8BA6]/75 text-[#551F3A] shadow-[0_4px_14px_rgba(55,16,36,0.06)] hover:border-[#904C6B] hover:text-[#371024]"
                    }`}
                  >
                    <ThemedIcon
                      name={feat.icon}
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? "text-white" : "text-[#904C6B]"
                      }`}
                    />
                    <span
                      className={`text-[11.5px] font-semibold whitespace-nowrap ${
                        isActive ? "" : "max-w-[175px] truncate"
                      }`}
                    >
                      {feat.title}
                    </span>
                  </button>
                )}

                {/* Expanded Hover / Focus / Selected Content Popover */}
                {isActive && (
                  <div
                    role="tooltip"
                    className={`absolute ${verticalPopover} ${horizontalPopover} z-50 w-[280px] bg-white border border-[#CC8BA6] rounded-xl p-3.5 shadow-[0_18px_40px_-10px_rgba(55,16,36,0.32)] text-left pointer-events-none`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <ThemedIcon name={feat.icon} className="w-4 h-4 text-[#904C6B] shrink-0" />
                      <div className="text-[13px] font-bold text-[#371024] leading-snug">
                        {feat.title}
                      </div>
                    </div>
                    <p className="text-[12px] text-[#551F3A]/90 leading-relaxed">{feat.desc}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* TABLET & MOBILE (< lg): Central Ecosystem + Connected Compact Module Nodes */}
      <div className="group/ecosystem lg:hidden rounded-2xl bg-gradient-to-b from-[#FDF8FA] via-[#F9EEF3]/55 to-[#FDF8FA] border border-[#E9B1C8]/80 p-4 sm:p-6 space-y-6 overflow-hidden">
        <div className="max-w-[640px] mx-auto relative">
          <img
            src="/images/a2z/billing-ecosystem-center.png"
            alt="Atriowings Billing Software connected multi-industry billing ecosystem"
            className="w-full h-auto block object-contain scale-[1.05] drop-shadow-[0_16px_32px_rgba(55,16,36,0.18)] transition-transform duration-500 ease-out group-hover/ecosystem:scale-110"
          />
        </div>

        {/* Connected Vertical/Grid Module Strip */}
        <div className="relative pl-5 sm:pl-0 border-l-2 sm:border-l-0 border-[#CC8BA6]/70 sm:grid sm:grid-cols-2 md:grid-cols-3 gap-2.5 space-y-2.5 sm:space-y-0">
          {compactFeatures.map((feat) => {
            const isSelected = selectedFeatureTitle === feat.title;
            return (
              <button
                key={feat.title}
                type="button"
                onClick={() => onSelectFeature(isSelected ? null : feat.title)}
                aria-pressed={isSelected}
                className={`relative w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#371024] border-[#371024] text-white"
                    : "bg-white border-[#E9B1C8] text-[#371024] hover:border-[#904C6B]"
                }`}
              >
                <span
                  className="sm:hidden absolute -left-[25px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#904C6B] ring-2 ring-[#FDF8FA]"
                  aria-hidden="true"
                />
                <ThemedIcon
                  name={feat.icon}
                  className={`w-4 h-4 shrink-0 ${isSelected ? "text-[#E9B1C8]" : "text-[#904C6B]"}`}
                />
                <div className="min-w-0">
                  <span className="block text-[12.5px] font-semibold leading-snug">{feat.title}</span>
                  {isSelected && (
                    <span className="block text-[11.5px] text-[#E9B1C8]/95 leading-relaxed mt-1">
                      {feat.desc}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
