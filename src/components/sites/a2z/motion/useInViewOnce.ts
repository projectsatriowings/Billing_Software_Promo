"use client";

import { useEffect, useRef, useState } from "react";

export interface UseInViewOnceOptions {
  /** Fraction of element required to trigger reveal (default: 0.12) */
  threshold?: number;
  /** Root margin so reveals trigger cleanly as elements approach viewport */
  rootMargin?: string;
  /** Force visible immediately (e.g. above-the-fold hero) */
  immediate?: boolean;
}

/**
 * Shared one-time viewport observer hook.
 * Respects `prefers-reduced-motion: reduce` and disconnects after first reveal.
 */
export function useInViewOnce<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.12,
  rootMargin = "0px 0px -48px 0px",
  immediate = false,
}: UseInViewOnceOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState<boolean>(() => {
    if (immediate) return true;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, threshold, rootMargin]);

  return { ref, inView };
}
