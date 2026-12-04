"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: ReactNode;
  /** Subtle vertical offset range in pixels (default: 18) */
  speed?: number;
  className?: string;
}

/**
 * Lightweight rAF-throttled vertical parallax layer.
 * Automatically disabled on mobile (< 768px) and when `prefers-reduced-motion: reduce` is active.
 */
export function ParallaxLayer({
  children,
  speed = 18,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia?.("(min-width: 768px)").matches;
    if (reduced || !isDesktop) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerRatio = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      setOffsetY(Number((-clamped * speed).toFixed(2)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div
      ref={ref}
      style={{
        transform: `translate3d(0, ${offsetY}px, 0)`,
      }}
      className={cn(
        "transition-transform duration-150 ease-out will-change-transform motion-reduce:!transform-none",
        className
      )}
    >
      {children}
    </div>
  );
}
