"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { PROMO_BANNERS } from "./data";

const FIRST_POPUP_DELAY_MS = 10_000; // 10 seconds after opening
const SECOND_POPUP_DELAY_MS = 60_000; // 1 minute after the first popup

interface PromoBannerModalProps {
  isDownloadModalOpen: boolean;
  onRequestDemo: () => void;
}

export function PromoBannerModal({
  isDownloadModalOpen,
  onRequestDemo,
}: PromoBannerModalProps) {
  const [visibleIndex, setVisibleIndex] = useState<number | null>(null);
  const queuedIndexRef = useRef<number | null>(null);
  const downloadOpenRef = useRef(isDownloadModalOpen);

  useEffect(() => {
    downloadOpenRef.current = isDownloadModalOpen;
    if (!isDownloadModalOpen && queuedIndexRef.current !== null) {
      const next = queuedIndexRef.current;
      queuedIndexRef.current = null;
      const flushTimer = setTimeout(() => {
        setVisibleIndex(next);
      }, 250);
      return () => clearTimeout(flushTimer);
    }
  }, [isDownloadModalOpen]);

  useEffect(() => {
    const showOrQueue = (index: number) => {
      if (index >= PROMO_BANNERS.length) return;
      if (downloadOpenRef.current) {
        queuedIndexRef.current = index;
      } else {
        setVisibleIndex(index);
      }
    };

    const firstTimer = setTimeout(() => {
      showOrQueue(0);
    }, FIRST_POPUP_DELAY_MS);

    const secondTimer = setTimeout(() => {
      showOrQueue(1);
    }, FIRST_POPUP_DELAY_MS + SECOND_POPUP_DELAY_MS);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(secondTimer);
    };
  }, []);

  useEffect(() => {
    if (visibleIndex === null) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setVisibleIndex(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visibleIndex]);

  if (visibleIndex === null) return null;

  const banner = PROMO_BANNERS[visibleIndex];
  if (!banner) return null;

  function handleRequestDemo() {
    setVisibleIndex(null);
    onRequestDemo();
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1B0611]/70 backdrop-blur-xs p-3 sm:p-6"
      onClick={() => setVisibleIndex(null)}
      role="dialog"
      aria-modal="true"
      aria-label={banner.title}
    >
      <div
        key={banner.id}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[400px] sm:max-w-[560px] md:max-w-[680px] max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white border border-[#E9B1C8] shadow-[0_28px_64px_-12px_rgba(27,6,17,0.55)] animate-in fade-in zoom-in-95 duration-300"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setVisibleIndex(null)}
          aria-label="Close promotional banner"
          className="absolute right-3 top-3 z-10 w-9 h-9 rounded-full bg-[#371024]/85 hover:bg-[#371024] text-white border border-white/25 flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105 cursor-pointer"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {/* Clickable 16:9 Promo Image */}
        <button
          type="button"
          onClick={handleRequestDemo}
          aria-label={`${banner.title} — ${banner.ctaLabel}`}
          className="group block w-full overflow-hidden bg-[#2B0B1B] cursor-pointer focus:outline-none"
        >
          <img
            src={banner.image}
            alt={banner.imageAlt}
            className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </button>

        {/* Bottom Action Bar */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#FDF8FA] to-[#F9EEF3] border-t border-[#E9B1C8]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="space-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#723351] bg-[#E9B1C8]/40 px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3 text-[#904C6B]" />
              <span>{banner.badge}</span>
            </span>
            <h3 className="text-[16px] sm:text-[18px] font-extrabold text-[#371024] leading-snug">
              {banner.title}
            </h3>
            <p className="text-[12.5px] sm:text-[13px] text-[#551F3A]/85 leading-snug">
              {banner.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRequestDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14px] shadow-[0_6px_16px_rgba(114,51,81,0.28)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>{banner.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
