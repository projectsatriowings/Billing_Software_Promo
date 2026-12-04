"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { SCREENSHOT_SHOWCASE } from "./data";
import { HorizontalProductShowcase } from "./HorizontalProductShowcase";

export function AppShowcaseSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const total = SCREENSHOT_SHOWCASE.length;
  const active = lightboxIdx !== null ? SCREENSHOT_SHOWCASE[lightboxIdx] : null;

  const goPrev = () =>
    setLightboxIdx((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
  const goNext = () =>
    setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % total));

  useEffect(() => {
    if (lightboxIdx === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIdx(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % total));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIdx, total]);

  return (
    <section
      id="screenshots"
      className="w-full bg-[#371024] text-white border-y border-[#723351]"
    >
      <HorizontalProductShowcase
        onInspectScreen={(idx) => setLightboxIdx(idx)}
        isLightboxOpen={lightboxIdx !== null}
      />

      {/* Lightbox Modal (retains full description & 3 highlights for every screen) */}
      {active && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1B0611]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div
            className="relative max-w-[1140px] w-full bg-white rounded-2xl overflow-hidden border border-[#CC8BA6] shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#371024] text-white shrink-0">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E9B1C8] block">
                  {String(lightboxIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} &middot;{" "}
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
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close full screen preview"
                  className="p-2 rounded-lg bg-[#723351] hover:bg-[#904C6B] text-white cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#FDF8FA] p-3 sm:p-5 overflow-y-auto space-y-4">
              <img
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-auto block rounded-lg border border-[#E9B1C8]/70 shadow-sm bg-white"
              />

              <div className="bg-white border border-[#E9B1C8]/80 rounded-xl p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start text-[#371024]">
                <p className="lg:col-span-6 text-[14px] text-[#551F3A]/90 leading-relaxed">
                  {active.desc}
                </p>
                <ul className="lg:col-span-6 space-y-1.5">
                  {active.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-[13px] font-medium text-[#371024]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
