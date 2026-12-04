"use client";

import { useEffect, useRef, useState } from "react";

export interface UseInViewOnceOptions {
  /** Fraction of element required to trigger reveal (default: 0.1) */
  threshold?: number;
  /** Root margin so reveals trigger cleanly as elements approach viewport */
  rootMargin?: string;
  /** Force visible immediately (e.g. above-the-fold hero) */
  immediate?: boolean;
}

type ObserverCallback = () => void;

interface SharedObserverEntry {
  observer: IntersectionObserver;
  callbacks: Map<Element, ObserverCallback>;
}

const sharedObservers = new Map<string, SharedObserverEntry>();

function observeElementOnce(
  el: Element,
  threshold: number,
  rootMargin: string,
  onEnter: ObserverCallback
): () => void {
  const key = `${threshold}|${rootMargin}`;
  let entry = sharedObservers.get(key);

  if (!entry) {
    const callbacks = new Map<Element, ObserverCallback>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          if (item.isIntersecting) {
            const cb = callbacks.get(item.target);
            if (cb) {
              cb();
              callbacks.delete(item.target);
              observer.unobserve(item.target);
            }
          }
        }
        if (callbacks.size === 0) {
          observer.disconnect();
          sharedObservers.delete(key);
        }
      },
      { threshold, rootMargin }
    );
    entry = { observer, callbacks };
    sharedObservers.set(key, entry);
  }

  entry.callbacks.set(el, onEnter);
  entry.observer.observe(el);

  return () => {
    const current = sharedObservers.get(key);
    if (!current) return;
    current.callbacks.delete(el);
    current.observer.unobserve(el);
    if (current.callbacks.size === 0) {
      current.observer.disconnect();
      sharedObservers.delete(key);
    }
  };
}

/**
 * Shared one-time viewport observer hook.
 * Initial state matches SSR (`immediate`) to prevent hydration mismatches,
 * then respects `prefers-reduced-motion: reduce` and viewport intersection on mount.
 */
export function useInViewOnce<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.1,
  rootMargin = "0px 0px -36px 0px",
  immediate = false,
}: UseInViewOnceOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState<boolean>(immediate);

  useEffect(() => {
    if (inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const el = ref.current;
    if (prefersReduced || !el || typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(timer);
    }

    return observeElementOnce(el, threshold, rootMargin, () => {
      setInView(true);
    });
  }, [inView, threshold, rootMargin]);

  return { ref, inView };
}
