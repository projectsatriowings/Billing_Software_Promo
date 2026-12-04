"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type GlassVariant = "light" | "dark";

interface GlassSurfaceProps {
  children: ReactNode;
  variant?: GlassVariant;
  neonEdge?: boolean;
  sweep?: boolean;
  className?: string;
}

/**
 * Selective Atriowings glassmorphism surface.
 * Uses translucent white/blush for light sections and deep plum (#371024/#551F3A) for dark sections.
 */
export function GlassSurface({
  children,
  variant = "light",
  neonEdge = false,
  sweep = false,
  className,
}: GlassSurfaceProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl",
        variant === "light" ? "glass-light text-[#371024]" : "glass-dark text-white",
        neonEdge && (variant === "light" ? "neon-edge-rose" : "neon-edge-dark"),
        sweep && "glass-sweep",
        className
      )}
    >
      {children}
    </div>
  );
}
