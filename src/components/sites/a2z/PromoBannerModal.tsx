"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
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
        className="relative w-full max-w-[400px] sm:max-w-[560px] md:max-w-[680px] max-h-[92dvh] overflow-hidden rounded-2xl sm:rounded-3xl shadow-[0_28px_64px_-12px_rgba(27,6,17,0.55)] animate-in fade-in zoom-in-95 duration-300"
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

        {/* Image Only (Click anywhere to Request Demo) */}
        <button
          type="button"
          onClick={handleRequestDemo}
          aria-label={`${banner.title} — ${banner.ctaLabel}`}
          className="group relative block w-full overflow-hidden cursor-pointer focus:outline-none"
        >
          <img
            src={banner.image}
            alt={banner.imageAlt}
            className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
          <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#904C6B] group-hover:bg-[#723351] text-white font-semibold text-[13px] sm:text-[14px] shadow-[0_8px_20px_rgba(27,6,17,0.35)] transition-all duration-200">
            <span>{banner.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>
    </div>
  );
}
