"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Lock, Maximize2, Sparkles, X } from "lucide-react";
import { SCREENSHOT_SHOWCASE } from "./data";

export function AppShowcaseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const active = SCREENSHOT_SHOWCASE[activeIdx];

  useEffect(() => {
    if (!lightboxOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev + 1) % SCREENSHOT_SHOWCASE.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev - 1 + SCREENSHOT_SHOWCASE.length) % SCREENSHOT_SHOWCASE.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="screenshots" className="w-full bg-[#F9EEF3]/55 py-14 md:py-20 border-t border-[#E9B1C8]/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-10 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
            Product Interface
          </span>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#371024] leading-tight">
            See A2Z Billing in Action
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            Explore the counter POS, textile variant matrix, GST print layouts, and GSTR analytics
            dashboards built for speed at every billing desk.
          </p>
        </div>

        {/* Screen Selector Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {SCREENSHOT_SHOWCASE.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                  isSelected
                    ? "bg-[#904C6B] text-white shadow-[0_6px_16px_rgba(114,51,81,0.25)]"
                    : "bg-white text-[#551F3A] border border-[#CC8BA6] hover:border-[#904C6B] hover:bg-[#FDF8FA]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Featured Studio Frame + Details */}
        <div
          key={active.id}
          className="bg-white border border-[#E9B1C8] rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_18px_44px_-12px_rgba(55,16,36,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center animate-in fade-in duration-300"
        >
          {/* Studio Gradient Stage + Floating App Window */}
          <div className="lg:col-span-8">
            <div className="group relative rounded-2xl p-3 sm:p-4 lg:p-5 bg-gradient-to-br from-[#280919] via-[#551F3A] to-[#904C6B] shadow-[0_22px_48px_-14px_rgba(55,16,36,0.4)] overflow-hidden">
              {/* Ambient Glow Orbs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[#E9B1C8]/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-14 w-52 h-52 rounded-full bg-[#AE6987]/30 blur-3xl"
              />

              {/* Elevated Browser Window */}
              <div className="relative rounded-xl overflow-hidden bg-white shadow-[0_18px_42px_-10px_rgba(15,3,9,0.55)] ring-1 ring-white/25 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#1E0712] text-white border-b border-white/10">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/10 border border-white/10 rounded-full px-3 py-0.5 max-w-[240px] sm:max-w-xs truncate">
                    <Lock className="w-3 h-3 text-[#E9B1C8] shrink-0" />
                    <span className="text-[11px] font-medium text-[#F9EEF3] truncate">
                      {active.urlLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-white/95 hover:text-white bg-white/12 hover:bg-[#904C6B] px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0"
                    aria-label={`Enlarge ${active.label} screenshot`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Enlarge</span>
                  </button>
                </div>

                {/* Edge-to-Edge Screenshot Surface */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="block w-full relative overflow-hidden bg-white cursor-zoom-in focus:outline-none"
                  aria-label={`View full size ${active.title}`}
                >
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </button>
              </div>

              {/* Floating Frosted Module Pill */}
              <div className="hidden sm:inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11.5px] font-semibold text-white">
                <Sparkles className="w-3.5 h-3.5 text-[#E9B1C8]" />
                <span>{active.badge}</span>
              </div>
            </div>
          </div>

          {/* Caption & Highlights */}
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
              {active.badge}
            </span>
            <h3 className="text-[21px] sm:text-[24px] font-extrabold text-[#371024] leading-snug">
              {active.title}
            </h3>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">{active.desc}</p>
            <ul className="space-y-2.5 pt-1">
              {active.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] font-medium text-[#371024]"
                >
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] text-[13.5px] font-semibold hover:border-[#904C6B] hover:bg-[#F9EEF3] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#904C6B]" />
                <span>Inspect Full Screen</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Thumbnail Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-6">
          {SCREENSHOT_SHOWCASE.map((item, idx) => {
            const isSelected = idx === activeIdx;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group text-left rounded-2xl overflow-hidden border transition-all duration-300 ease-out cursor-pointer ${
                  isSelected
                    ? "border-[#904C6B] ring-2 ring-[#904C6B]/20 bg-white shadow-[0_12px_26px_-6px_rgba(144,76,107,0.26)] -translate-y-1"
                    : "border-[#E9B1C8] bg-white/85 hover:bg-white hover:border-[#904C6B] hover:-translate-y-1 hover:shadow-[0_10px_22px_-6px_rgba(144,76,107,0.18)]"
                }`}
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-[#F9EEF3] to-[#E9B1C8]/40 p-1.5 border-b border-[#E9B1C8]/60">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full aspect-video object-cover object-top rounded-lg shadow-xs transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md backdrop-blur-xs transition-colors ${
                      isSelected
                        ? "bg-[#904C6B] text-white"
                        : "bg-[#371024]/75 text-white group-hover:bg-[#904C6B]"
                    }`}
                  >
                    {num}
                  </span>
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span
                    className={`text-[12.5px] font-bold truncate ${
                      isSelected ? "text-[#904C6B]" : "text-[#371024] group-hover:text-[#723351]"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                      isSelected ? "bg-[#904C6B]" : "bg-[#E9B1C8] group-hover:bg-[#904C6B]"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1B0611]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div
            className="relative max-w-[1120px] w-full bg-white rounded-2xl overflow-hidden border border-[#CC8BA6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#371024] text-white">
              <div>
                <p className="text-[14px] sm:text-[15px] font-bold">{active.title}</p>
                <p className="text-[11.5px] text-[#E9B1C8]">{active.urlLabel}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx(
                      (prev) => (prev - 1 + SCREENSHOT_SHOWCASE.length) % SCREENSHOT_SHOWCASE.length
                    )
                  }
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Previous screen"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev + 1) % SCREENSHOT_SHOWCASE.length)
                  }
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Next screen"
                >
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
            <div className="bg-[#FBF5F8]">
              <img
                src={active.image}
                alt={active.imageAlt}
                className="w-full max-h-[78vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
