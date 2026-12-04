"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { SCREENSHOT_SHOWCASE } from "./data";

export function AppShowcaseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const active = SCREENSHOT_SHOWCASE[activeIdx];
  const total = SCREENSHOT_SHOWCASE.length;

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  useEffect(() => {
    if (!lightboxOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev + 1) % total);
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev - 1 + total) % total);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, total]);

  return (
    <section
      id="screenshots"
      className="w-full bg-gradient-to-b from-[#F9EEF3]/70 via-[#F9EEF3]/35 to-white py-14 md:py-20 border-t border-[#E9B1C8]/60"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-8 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
            Product Interface
          </span>
          <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#371024] leading-tight">
            See Atriowings Billing Software in Action
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#551F3A]/85 leading-relaxed">
            Explore real screens from the counter POS, grocery &amp; textile catalogues, wholesale
            billing, GST printouts, and owner sales analytics.
          </p>
        </div>

        {/* Single Clean Segmented Tab Bar */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap justify-center gap-1.5 bg-white border border-[#E9B1C8] p-1.5 rounded-2xl shadow-[0_4px_16px_rgba(55,16,36,0.05)]">
            {SCREENSHOT_SHOWCASE.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-4 py-2 rounded-xl text-[13px] sm:text-[13.5px] font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#904C6B] text-white shadow-[0_4px_12px_rgba(114,51,81,0.28)]"
                      : "text-[#551F3A] hover:bg-[#F9EEF3] hover:text-[#371024]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Stage */}
        <div
          key={active.id}
          className="bg-white border border-[#E9B1C8] rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_18px_45px_-14px_rgba(55,16,36,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center"
        >
          {/* Left: Framed App Window */}
          <div className="lg:col-span-7">
            <div className="bg-[#371024] rounded-2xl p-2 sm:p-2.5 shadow-[0_18px_40px_-10px_rgba(55,16,36,0.32)]">
              {/* Mini Window Chrome */}
              <div className="flex items-center justify-between px-2.5 pb-2 pt-0.5 text-white/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E9B1C8]/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E9B1C8]/65" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CC8BA6]" />
                </div>
                <span className="text-[11px] font-medium text-[#E9B1C8] truncate max-w-[220px] sm:max-w-none">
                  {active.urlLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="p-1 rounded-md hover:bg-white/10 text-[#E9B1C8] hover:text-white transition-colors cursor-pointer"
                  aria-label="Open full screen preview"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Screenshot */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group relative block w-full rounded-xl overflow-hidden bg-white cursor-zoom-in focus:outline-none"
                aria-label={`View full size ${active.title}`}
              >
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              </button>
            </div>
          </div>

          {/* Right: Narrative & Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-block text-[11.5px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
                {active.badge}
              </span>
              <span className="text-[12px] font-bold text-[#904C6B] tabular-nums">
                0{activeIdx + 1} / 0{total}
              </span>
            </div>

            <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024] leading-snug">
              {active.title}
            </h3>

            <p className="text-[14.5px] sm:text-[15px] text-[#551F3A]/85 leading-relaxed">
              {active.desc}
            </p>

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

            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9B1C8]/50">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Inspect Full Screen</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screen"
                  className="p-2.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screen"
                  className="p-2.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] hover:border-[#904C6B] hover:bg-[#F9EEF3] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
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
                  onClick={goPrev}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Previous screen"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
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
