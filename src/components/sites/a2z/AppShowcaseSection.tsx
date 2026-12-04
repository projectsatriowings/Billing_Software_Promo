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
      className="w-full bg-[#371024] text-white py-16 md:py-24 border-y border-[#723351]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#723351]">
          <div className="max-w-[680px] space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              Product Interface
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white leading-[1.15] tracking-[-0.02em]">
              See Atriowings Billing Software in Action
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#E9B1C8]/85 leading-[1.7]">
              Explore real screens from the counter POS, grocery &amp; textile catalogues, wholesale
              billing, GST printouts, and owner sales analytics.
            </p>
          </div>

          <div className="text-[13px] font-bold text-[#E9B1C8] tabular-nums shrink-0">
            0{activeIdx + 1} / 0{total}
          </div>
        </div>

        {/* Clean Segmented Underline Bar */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-[#723351]/80 mb-10">
          {SCREENSHOT_SHOWCASE.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative py-3.5 text-[13.5px] sm:text-[14px] font-semibold transition-colors cursor-pointer ${
                  isSelected ? "text-white" : "text-[#E9B1C8]/70 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {isSelected && (
                  <span
                    className="absolute left-0 right-0 -bottom-px h-[2.5px] bg-[#E9B1C8] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Showcase Stage (No Double-Nested Card) */}
        <div
          key={active.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-in fade-in duration-300"
        >
          {/* Left: Large Product Window */}
          <div className="lg:col-span-8">
            <div className="rounded-xl overflow-hidden border border-[#723351] bg-[#1F0714] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#2A0B1B] border-b border-[#723351]/70 text-white/80">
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

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group relative block w-full bg-white cursor-zoom-in focus:outline-none"
                aria-label={`View full size ${active.title}`}
              >
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                />
              </button>
            </div>
          </div>

          {/* Right: Editorial Narrative & Controls */}
          <div className="lg:col-span-4 space-y-5">
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              {active.badge}
            </span>

            <h3 className="text-[23px] sm:text-[26px] font-extrabold text-white leading-snug">
              {active.title}
            </h3>

            <p className="text-[14.5px] sm:text-[15px] text-[#E9B1C8]/85 leading-[1.7]">
              {active.desc}
            </p>

            <ul className="space-y-2.5 pt-1">
              {active.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] font-medium text-white/95"
                >
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-[#E9B1C8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#723351]">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Inspect Full Screen</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screen"
                  className="p-2.5 rounded-xl border border-[#723351] text-[#E9B1C8] hover:border-[#E9B1C8] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screen"
                  className="p-2.5 rounded-xl border border-[#723351] text-[#E9B1C8] hover:border-[#E9B1C8] hover:text-white transition-colors cursor-pointer"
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
          className="fixed inset-0 z-50 bg-[#1B0611]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div
            className="relative max-w-[1140px] w-full bg-white rounded-2xl overflow-hidden border border-[#CC8BA6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#371024] text-white">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E9B1C8] block">
                  {active.badge}
                </span>
                <h3 className="text-[15px] sm:text-[17px] font-bold truncate">{active.title}</h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screen"
                  className="p-2 rounded-lg bg-[#551F3A] hover:bg-[#723351] text-white cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screen"
                  className="p-2 rounded-lg bg-[#551F3A] hover:bg-[#723351] text-white cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close full screen preview"
                  className="p-2 rounded-lg bg-[#723351] hover:bg-[#904C6B] text-white cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="bg-[#FDF8FA] p-2 sm:p-4 max-h-[82vh] overflow-auto">
              <img
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-auto block rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
