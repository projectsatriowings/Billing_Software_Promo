"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { SCREENSHOT_SHOWCASE, type ScreenshotItem } from "./data";

const AUTO_ADVANCE_MS = 5000;

interface HorizontalProductShowcaseProps {
  onInspectScreen: (index: number) => void;
  isLightboxOpen?: boolean;
}

export function HorizontalProductShowcase({
  onInspectScreen,
  isLightboxOpen = false,
}: HorizontalProductShowcaseProps) {
  const total = SCREENSHOT_SHOWCASE.length;
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSlideRef = useRef<HTMLDivElement | null>(null);
  const lastManualScrollRef = useRef<number>(0);

  const [progress, setProgress] = useState(0);
  const [isPinnedInView, setIsPinnedInView] = useState(false);
  const [stepPx, setStepPx] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Measure horizontal step distance (slide width + flex gap) cleanly across 768px-1440px+
  const measureTrack = useCallback(() => {
    const track = trackRef.current;
    const first = firstSlideRef.current;
    if (!track || !first) return;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || "0") || 0;
    setStepPx(first.offsetWidth + gap);
  }, []);

  useEffect(() => {
    measureTrack();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measureTrack);
      return () => window.removeEventListener("resize", measureTrack);
    }
    const ro = new ResizeObserver(measureTrack);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [measureTrack]);

  // Bidirectional scroll-driven progress:
  // - Scrolling top -> bottom scrubs 01 -> 10 before releasing to next section
  // - Scrolling bottom -> top scrubs 10 -> 01 before releasing to previous section
  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const stickyTop = 64; // header height (top-16)
      const scrollable = runway.offsetHeight - (window.innerHeight - stickyTop);
      if (scrollable <= 0) {
        setProgress(0);
        setIsPinnedInView(false);
        return;
      }
      const raw = (stickyTop - rect.top) / scrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
      setIsPinnedInView(raw >= 0 && raw <= 1);
    };

    const onScroll = () => {
      lastManualScrollRef.current = Date.now();
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const runway = runwayRef.current;
      if (!runway) return;
      const clampedIdx = Math.min(total - 1, Math.max(0, targetIdx));
      const rect = runway.getBoundingClientRect();
      const runwayPageTop = rect.top + window.scrollY;
      const stickyTop = 64;
      const scrollable = runway.offsetHeight - (window.innerHeight - stickyTop);
      if (scrollable <= 0) return;

      const targetY =
        runwayPageTop - stickyTop + (clampedIdx / (total - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [total]
  );

  const activeFloat = progress * (total - 1);
  const activeIdx = Math.min(total - 1, Math.max(0, Math.round(activeFloat)));
  const activeItem: ScreenshotItem = SCREENSHOT_SHOWCASE[activeIdx];
  const translateX = stepPx > 0 ? -(activeFloat * stepPx) : 0;

  // Auto-advance every 5 seconds while pinned in view and not actively scrolling/interacting
  useEffect(() => {
    if (
      prefersReducedMotion ||
      !isPinnedInView ||
      isInteracting ||
      isLightboxOpen ||
      activeIdx >= total - 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      // Wait at least 1.2s after manual scroll before auto-stepping
      if (Date.now() - lastManualScrollRef.current < 1200) return;
      const next = Math.min(total - 1, activeIdx + 1);
      if (next > activeIdx) {
        scrollToSlide(next);
      }
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [
    prefersReducedMotion,
    isPinnedInView,
    isInteracting,
    isLightboxOpen,
    activeIdx,
    total,
    scrollToSlide,
  ]);

  return (
    <>
      {/* DESKTOP & TABLET (md+): Pinned Scroll-Driven Horizontal Journey + 5s Auto-Scroll */}
      {!prefersReducedMotion && (
        <div
          ref={runwayRef}
          className="hidden md:block relative"
          style={{ height: `${total * 62}vh` }}
        >
          <div className="sticky top-16 h-[calc(100vh-4rem)] min-h-[540px] max-h-[820px] flex flex-col justify-between overflow-hidden py-7 lg:py-9">
            {/* Subtle Ambient Glow */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full bg-[#904C6B]/20 blur-3xl"
              aria-hidden="true"
            />

            {/* Minimal Section Header */}
            <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-10">
              <div className="max-w-[680px] space-y-2">
                <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#E9B1C8]">
                  Product Interface
                </span>
                <h2 className="text-[26px] lg:text-[34px] font-extrabold text-white leading-[1.15] tracking-[-0.02em]">
                  See Atriowings Billing Software in Action
                </h2>
                <p className="text-[14px] lg:text-[15px] text-[#E9B1C8]/85 leading-relaxed">
                  Explore real screens from the counter POS, grocery &amp; textile catalogues,
                  wholesale billing, GST printouts, and owner sales analytics.
                </p>
              </div>
            </div>

            {/* Horizontal Scrolling Track */}
            <div className="relative z-10 flex-1 flex items-center min-h-0 my-3">
              <div
                ref={trackRef}
                style={{
                  transform: `translate3d(${translateX}px, 0, 0)`,
                }}
                className="flex items-center gap-[5vw] lg:gap-[5.5vw] pl-[12vw] lg:pl-[16vw] pr-[18vw] will-change-transform"
              >
                {SCREENSHOT_SHOWCASE.map((item, idx) => {
                  const dist = Math.abs(idx - activeFloat);
                  const opacity = Math.max(0.32, 1 - dist * 0.55);
                  const scale = Math.max(0.92, 1 - dist * 0.06);
                  const num = String(idx + 1).padStart(2, "0");

                  return (
                    <div
                      key={item.id}
                      ref={idx === 0 ? firstSlideRef : undefined}
                      style={{
                        opacity,
                        transform: `scale(${scale})`,
                      }}
                      className="w-[76vw] lg:w-[68vw] max-w-[920px] shrink-0 transition-[opacity,transform] duration-150 ease-out"
                    >
                      {/* Clean Software Window Frame */}
                      <div
                        onMouseEnter={() => setIsInteracting(true)}
                        onMouseLeave={() => setIsInteracting(false)}
                        onFocusCapture={() => setIsInteracting(true)}
                        onBlurCapture={() => setIsInteracting(false)}
                        className="rounded-xl overflow-hidden border border-[#723351] bg-[#1F0714] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.5)]"
                      >
                        <div className="flex items-center justify-between px-3.5 py-2 bg-[#2A0B1B] border-b border-[#723351]/70 text-white/80">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E9B1C8]/40" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E9B1C8]/65" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#CC8BA6]" />
                          </div>
                          <span className="text-[11px] font-medium text-[#E9B1C8] truncate max-w-[240px] sm:max-w-none">
                            {item.urlLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => onInspectScreen(idx)}
                            className="p-1 rounded-md hover:bg-white/10 text-[#E9B1C8] hover:text-white transition-colors cursor-pointer"
                            aria-label={`Open full screen preview for ${item.title}`}
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onInspectScreen(idx)}
                          className="group relative block w-full bg-white cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9B1C8]"
                          aria-label={`View full size ${item.title}`}
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            loading={idx <= 1 ? "eager" : "lazy"}
                            className="w-full max-h-[48vh] lg:max-h-[52vh] mx-auto block object-contain"
                          />
                        </button>
                      </div>

                      {/* Minimal Editorial Label Row */}
                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-[12px] font-bold text-[#E9B1C8] tabular-nums shrink-0">
                            {num} / {String(total).padStart(2, "0")}
                          </span>
                          <span className="text-[#723351]" aria-hidden="true">
                            &bull;
                          </span>
                          <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#CC8BA6] shrink-0">
                            {item.badge}
                          </span>
                          <h3 className="text-[15.5px] lg:text-[17px] font-bold text-white truncate">
                            {item.title}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => onInspectScreen(idx)}
                          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#E9B1C8] hover:text-white transition-colors cursor-pointer shrink-0"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Full Screen</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Slim Bottom Progress Bar & Controls */}
            <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-10 space-y-2">
              <div className="flex items-center justify-between gap-4 text-[12.5px]">
                <span className="font-semibold text-white truncate pr-4">
                  {activeItem.title}
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-bold text-[#E9B1C8] tabular-nums">
                    {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeIdx - 1)}
                      disabled={activeIdx === 0}
                      aria-label="Previous screen"
                      className="p-1.5 rounded-lg border border-[#723351] text-[#E9B1C8] hover:border-[#E9B1C8] hover:text-white disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeIdx + 1)}
                      disabled={activeIdx === total - 1}
                      aria-label="Next screen"
                      className="p-1.5 rounded-lg border border-[#723351] text-[#E9B1C8] hover:border-[#E9B1C8] hover:text-white disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="w-full h-[2px] bg-[#723351]/70 rounded-full overflow-hidden">
                <div
                  className="h-full w-full bg-[#E9B1C8] origin-left transition-transform duration-75 ease-out"
                  style={{ transform: `scaleX(${Math.max(0.06, progress)})` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE (< md) & REDUCED-MOTION FALLBACK: Natural Vertical Editorial Sequence */}
      <div className={`${prefersReducedMotion ? "block" : "md:hidden"} py-14`}>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[680px] space-y-3 pb-8 border-b border-[#723351]">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              Product Interface
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-extrabold text-white leading-[1.15] tracking-[-0.02em]">
              See Atriowings Billing Software in Action
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#E9B1C8]/85 leading-[1.7]">
              Explore real screens from the counter POS, grocery &amp; textile catalogues, wholesale
              billing, GST printouts, and owner sales analytics.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {SCREENSHOT_SHOWCASE.map((item, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const pct = (idx + 1) / total;
              return (
                <article key={item.id} className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[12px] font-bold text-[#E9B1C8] tabular-nums shrink-0">
                        {num} / {String(total).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#CC8BA6] truncate">
                        {item.badge}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectScreen(idx)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#E9B1C8] hover:text-white cursor-pointer shrink-0"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                  </div>

                  <h3 className="text-[18px] sm:text-[20px] font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <div className="rounded-xl overflow-hidden border border-[#723351] bg-[#1F0714] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#2A0B1B] border-b border-[#723351]/70">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#E9B1C8]/40" />
                        <span className="w-2 h-2 rounded-full bg-[#E9B1C8]/65" />
                        <span className="w-2 h-2 rounded-full bg-[#CC8BA6]" />
                      </div>
                      <span className="text-[10.5px] font-medium text-[#E9B1C8] truncate max-w-[200px]">
                        {item.urlLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectScreen(idx)}
                      className="block w-full bg-white cursor-zoom-in focus:outline-none"
                      aria-label={`View full size ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading={idx <= 1 ? "eager" : "lazy"}
                        className="w-full h-auto block object-contain"
                      />
                    </button>
                  </div>

                  {/* Compact Progress Line */}
                  <div className="w-full h-[2px] bg-[#723351]/60 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#E9B1C8]"
                      style={{ width: `${Math.round(pct * 100)}%` }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
