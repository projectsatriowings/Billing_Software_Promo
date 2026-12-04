"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInViewOnce } from "./useInViewOnce";

export type MaskDirection = "up" | "left" | "right" | "inset";

interface ImageMaskRevealProps {
  children: ReactNode;
  direction?: MaskDirection;
  delayMs?: number;
  durationMs?: number;
  immediate?: boolean;
  className?: string;
}

const HIDDEN_CLIP: Record<MaskDirection, string> = {
  up: "inset(14% 0% 0% 0% round 12px)",
  left: "inset(0% 16% 0% 0% round 12px)",
  right: "inset(0% 0% 0% 16% round 12px)",
  inset: "inset(6% 6% 6% 6% round 16px)",
};

/**
 * Directional clip-path + subtle scale reveal tailored for real product screenshots.
 * Preserves aspect ratio and keeps full interface legibility once revealed.
 */
export function ImageMaskReveal({
  children,
  direction = "up",
  delayMs = 80,
  durationMs = 760,
  immediate = false,
  className,
}: ImageMaskRevealProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>({
    immediate,
    threshold: 0.14,
  });

  return (
    <div
      ref={ref}
      style={{
        clipPath: inView ? "inset(0% 0% 0% 0% round 12px)" : HIDDEN_CLIP[direction],
        opacity: inView ? 1 : 0,
        transform: inView ? "scale(1)" : "scale(1.035)",
        transitionProperty: "clip-path, opacity, transform",
        transitionDuration: `${durationMs}ms`,
        transitionDelay: `${inView ? delayMs : 0}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn(
        "will-change-[clip-path,transform,opacity] motion-reduce:!opacity-100 motion-reduce:!transform-none motion-reduce:![clip-path:none] motion-reduce:!transition-none",
        className
      )}
    >
      {children}
    </div>
  );
}
