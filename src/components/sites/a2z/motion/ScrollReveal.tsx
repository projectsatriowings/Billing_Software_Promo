"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInViewOnce } from "./useInViewOnce";

export type RevealVariant = "editorial" | "stagger" | "layered" | "glass";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  durationMs?: number;
  distancePx?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Reusable scroll-triggered reveal container with distinct choreography styles.
 * Uses GPU-composited transform & opacity only and disables motion when reduced-motion is set.
 */
export function ScrollReveal({
  children,
  variant = "editorial",
  delayMs = 0,
  durationMs,
  distancePx,
  immediate = false,
  className,
}: ScrollRevealProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>({ immediate });

  const resolvedDuration =
    durationMs ?? (variant === "layered" ? 720 : variant === "glass" ? 640 : 560);
  const resolvedDistance =
    distancePx ?? (variant === "stagger" ? 18 : variant === "layered" ? 28 : 22);

  const initialTransform =
    variant === "glass"
      ? `translate3d(0, ${resolvedDistance}px, 0) scale(0.985)`
      : `translate3d(0, ${resolvedDistance}px, 0)`;

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: `${resolvedDuration}ms`,
        transitionDelay: `${inView ? delayMs : 0}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translate3d(0, 0, 0) scale(1)" : initialTransform,
      }}
      className={cn(
        "motion-reduce:!opacity-100 motion-reduce:!transform-none motion-reduce:!transition-none",
        className
      )}
    >
      {children}
    </div>
  );
}
