"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInViewOnce } from "./useInViewOnce";

export type RevealVariant =
  | "editorial"
  | "up"
  | "down"
  | "left"
  | "right"
  | "scale"
  | "stagger"
  | "layered"
  | "glass";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  durationMs?: number;
  distancePx?: number;
  immediate?: boolean;
  className?: string;
}

function getInitialTransform(variant: RevealVariant, distancePx: number): string {
  switch (variant) {
    case "down":
      return `translate3d(0, -${distancePx}px, 0)`;
    case "left":
      return `translate3d(-${distancePx}px, 0, 0)`;
    case "right":
      return `translate3d(${distancePx}px, 0, 0)`;
    case "scale":
      return "translate3d(0, 10px, 0) scale(0.955)";
    case "glass":
      return `translate3d(0, ${distancePx}px, 0) scale(0.985)`;
    case "up":
    case "editorial":
    case "stagger":
    case "layered":
    default:
      return `translate3d(0, ${distancePx}px, 0)`;
  }
}

/**
 * Reusable scroll-triggered reveal container with distinct directional & choreography variants.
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
    durationMs ??
    (variant === "layered" ? 720 : variant === "glass" || variant === "scale" ? 640 : 560);
  const resolvedDistance =
    distancePx ??
    (variant === "stagger" ? 18 : variant === "layered" ? 28 : variant === "left" || variant === "right" ? 26 : 22);

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: `${resolvedDuration}ms`,
        transitionDelay: `${inView ? delayMs : 0}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translate3d(0, 0, 0) scale(1)" : getInitialTransform(variant, resolvedDistance),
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
