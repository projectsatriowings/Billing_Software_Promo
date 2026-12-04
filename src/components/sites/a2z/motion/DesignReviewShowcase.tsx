"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw, Smartphone, Sparkles } from "lucide-react";
import { GlassSurface } from "./GlassSurface";
import { ImageMaskReveal } from "./ImageMaskReveal";
import { ParallaxLayer } from "./ParallaxLayer";
import { RestrainedNeonWorkflowSvg } from "./RestrainedNeonWorkflowSvg";
import { ScrollReveal } from "./ScrollReveal";

const PALETTE_SWATCHES = [
  { hex: "#E9B1C8", name: "Blush Highlight" },
  { hex: "#CC8BA6", name: "Rose Accent" },
  { hex: "#AE6987", name: "Mauve Mid" },
  { hex: "#904C6B", name: "Berry Primary" },
  { hex: "#723351", name: "Plum Hover" },
  { hex: "#551F3A", name: "Wine Surface" },
  { hex: "#371024", name: "Espresso Plum" },
];

export function DesignReviewShowcase() {
  const [maskReplayKey, setMaskReplayKey] = useState(0);
  const [heroReplayKey, setHeroReplayKey] = useState(0);

  return (
    <div className="w-full bg-white text-[#371024]">
      {/* Review Header & Brand Palette Verification */}
      <section className="w-full bg-gradient-to-b from-[#F9EEF3] via-white to-white pt-8 pb-12 border-b border-[#E9B1C8]/75">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-[13px] text-[#723351] flex items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Visual &amp; Motion Design Review</span>
          </div>

          <div className="max-w-[820px] space-y-3">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              <Sparkles className="w-4 h-4" />
              <span>Mandatory Pre-Rollout Design Review</span>
            </span>
            <h1 className="text-[30px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.025em]">
              Atriowings Visual &amp; Motion System Previews
            </h1>
            <p className="text-[15.5px] text-[#551F3A]/85 leading-[1.7]">
              Six representative previews validating light &amp; dark glassmorphism, restrained
              brand-derived neon workflow lighting, directional image-mask screenshot reveals,
              layered hero motion, and mobile responsiveness before site-wide rollout.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {PALETTE_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#E9B1C8] bg-white text-[12px]"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-[#371024]/15 shrink-0"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <span className="font-bold text-[#371024]">{swatch.hex}</span>
                <span className="text-[#723351]">{swatch.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview 01 — Light Glassmorphism Section */}
      <section className="relative w-full overflow-hidden py-16 md:py-20 bg-gradient-to-br from-[#F9EEF3] via-white to-[#E9B1C8]/35 border-b border-[#E9B1C8]/75">
        <div
          className="pointer-events-none absolute -top-24 right-10 w-[340px] h-[340px] rounded-full bg-[#E9B1C8]/45 blur-3xl"
          aria-hidden="true"
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6 relative z-10">
          <div className="space-y-1">
            <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              Preview 01 &middot; Light Glassmorphism
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024]">
              Frosted Editorial Highlight Panel
            </h2>
          </div>

          <ScrollReveal variant="glass">
            <GlassSurface variant="light" neonEdge sweep className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#904C6B]">
                    Counter &amp; GST Clarity
                  </span>
                  <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024] leading-snug">
                    Translucent surface depth without sacrificing contrast
                  </h3>
                  <p className="text-[14.5px] text-[#551F3A]/90 leading-[1.7]">
                    Uses translucent white-to-blush gradient (`backdrop-blur: 14px`), hairline
                    `#E9B1C8` edge, and a slow diagonal light sweep for selected capability
                    callouts.
                  </p>
                </div>
                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/80 border border-[#E9B1C8]/75 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#904C6B]">
                      Print Output
                    </div>
                    <div className="text-[18px] font-extrabold text-[#371024] mt-1">
                      58mm / 80mm / A4
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/80 border border-[#E9B1C8]/75 p-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#904C6B]">
                      Tax Engine
                    </div>
                    <div className="text-[18px] font-extrabold text-[#371024] mt-1">
                      CGST &middot; SGST &middot; IGST
                    </div>
                  </div>
                </div>
              </div>
            </GlassSurface>
          </ScrollReveal>
        </div>
      </section>

      {/* Preview 02 — Dark Glassmorphism Section */}
      <section className="relative w-full overflow-hidden py-16 md:py-20 bg-[#371024] text-white border-b border-[#723351]">
        <div
          className="pointer-events-none absolute -bottom-24 left-12 w-[360px] h-[360px] rounded-full bg-[#904C6B]/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6 relative z-10">
          <div className="space-y-1">
            <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              Preview 02 &middot; Dark Glassmorphism
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-extrabold text-white">
              Deep Plum Glass Panel for Product Telemetry
            </h2>
          </div>

          <ScrollReveal variant="glass">
            <GlassSurface variant="dark" neonEdge className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#E9B1C8]/20">
                {[
                  {
                    label: "Live Store Sync",
                    title: "Central PostgreSQL Ledger",
                    desc: "Counter bills, inventory adjustments, and inter-branch transfers stay synchronized.",
                  },
                  {
                    label: "Shift Accountability",
                    title: "Cash, UPI & Card Tally",
                    desc: "Open registers cleanly, record drawer movements, and close shifts with variance logs.",
                  },
                  {
                    label: "CA-Ready GST",
                    title: "GSTR-1, 2B & 3B Exports",
                    desc: "Invoice-level HSN/SAC summaries and credit/debit notes ready for monthly filing.",
                  },
                ].map((item, idx) => (
                  <div
                    key={item.title}
                    className={
                      idx === 0
                        ? "pb-5 md:pb-0 md:pr-6"
                        : idx === 2
                        ? "pt-5 md:pt-0 md:pl-6"
                        : "py-5 md:py-0 md:px-6"
                    }
                  >
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#E9B1C8]">
                      {item.label}
                    </span>
                    <h3 className="text-[18px] font-bold text-white mt-2">{item.title}</h3>
                    <p className="text-[14px] text-[#E9B1C8]/85 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </GlassSurface>
          </ScrollReveal>
        </div>
      </section>

      {/* Preview 03 — Restrained Neon Workflow Animation */}
      <section className="w-full py-16 md:py-20 bg-white border-b border-[#E9B1C8]/75">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="space-y-1">
            <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              Preview 03 &middot; Restrained Neon Workflow
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024]">
              Luminous Rose Data Flow Along Plum Path
            </h2>
          </div>

          <RestrainedNeonWorkflowSvg />
        </div>
      </section>

      {/* Preview 04 — Product Screenshot with Image-Mask Reveal */}
      <section className="w-full py-16 md:py-20 bg-[#F9EEF3]/45 border-b border-[#E9B1C8]/75">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
                Preview 04 &middot; Image-Mask Reveal
              </span>
              <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024]">
                Directional Clip-Path Screenshot Entrance
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setMaskReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[13px] font-semibold text-[#551F3A] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Mask Reveal</span>
            </button>
          </div>

          <div className="relative">
            <ImageMaskReveal key={maskReplayKey} direction="up">
              <div className="rounded-2xl overflow-hidden border border-[#E9B1C8] shadow-[0_24px_60px_-16px_rgba(55,16,36,0.22)] bg-white">
                <img
                  src="/images/a2z/real/pos-terminal.jpeg"
                  alt="Atriowings Billing Software POS Terminal Preview"
                  className="w-full h-auto block"
                />
              </div>
            </ImageMaskReveal>

            {/* Non-obstructive glass corner callout */}
            <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-5 lg:right-5">
              <GlassSurface variant="light" neonEdge className="px-4 py-2.5 inline-flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#904C6B] shrink-0" />
                <span className="text-[12.5px] font-semibold text-[#371024]">
                  Real POS Terminal UI &middot; Zero Distortion
                </span>
              </GlassSurface>
            </div>
          </div>
        </div>
      </section>

      {/* Preview 05 — Hero Section with Layered Motion */}
      <section className="relative w-full overflow-hidden py-16 md:py-20 bg-gradient-to-b from-[#F9EEF3]/80 via-white to-white border-b border-[#E9B1C8]/75">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
                Preview 05 &middot; Layered Hero Choreography
              </span>
              <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024]">
                Staggered Editorial Copy + Parallax Visual + Glass Callout
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setHeroReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[13px] font-semibold text-[#551F3A] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Hero Entrance</span>
            </button>
          </div>

          <div
            key={heroReplayKey}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-2xl border border-[#E9B1C8]/80 bg-gradient-to-br from-[#F9EEF3]/70 via-white to-white p-6 sm:p-10"
          >
            <div className="lg:col-span-5 space-y-4">
              <ScrollReveal variant="editorial" delayMs={0}>
                <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#723351]">
                  <span className="w-2 h-2 rounded-full bg-[#904C6B]" />
                  <span>Layered Entrance</span>
                </span>
              </ScrollReveal>
              <ScrollReveal variant="editorial" delayMs={90}>
                <h3 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.12]">
                  Fast Billing, Stock &amp; GST Built for Your Store
                </h3>
              </ScrollReveal>
              <ScrollReveal variant="editorial" delayMs={180}>
                <p className="text-[15px] text-[#551F3A]/85 leading-[1.7]">
                  Background glow arrives first, editorial copy staggers cleanly, and the hero
                  product visual glides with subtle desktop parallax.
                </p>
              </ScrollReveal>
              <ScrollReveal variant="stagger" delayMs={260}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    className="neon-cta-hover inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] cursor-pointer"
                  >
                    <span>Request a Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 relative">
              <ParallaxLayer speed={14}>
                <ImageMaskReveal direction="inset" delayMs={160}>
                  <img
                    src="/images/a2z/hero-billing-transparent.png"
                    alt="Atriowings Layered Hero Product Visual"
                    className="w-full h-auto block object-contain"
                  />
                </ImageMaskReveal>
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* Preview 06 — Mobile Version of the Effects (375px Device Frame) */}
      <section className="w-full py-16 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Preview 06 &middot; Mobile Choreography (375px)</span>
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024]">
              Simplified Blur, Zero Heavy Parallax, Full Readability
            </h2>
          </div>

          <div className="mx-auto w-full max-w-[375px] rounded-[28px] border-[3px] border-[#371024] bg-white shadow-[0_24px_60px_-16px_rgba(55,16,36,0.28)] overflow-hidden">
            <div className="bg-[#371024] text-white px-4 py-2.5 flex items-center justify-between text-[11px] font-semibold">
              <span>Mobile Preview &middot; 375px</span>
              <span className="text-[#E9B1C8]">60fps Safe</span>
            </div>
            <div className="p-4 space-y-4 bg-gradient-to-b from-[#F9EEF3]/70 to-white">
              <div className="rounded-xl bg-white/95 border border-[#E9B1C8] p-4 space-y-2 shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#904C6B]">
                  Mobile Light Glass
                </span>
                <h3 className="text-[17px] font-extrabold text-[#371024] leading-snug">
                  Immediate readability on small screens
                </h3>
                <p className="text-[12.5px] text-[#551F3A]/85 leading-relaxed">
                  Backdrop blur steps down to 8px, opacity rises to 92%, and vertical parallax is
                  disabled automatically below 768px.
                </p>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#E9B1C8]">
                <img
                  src="/images/a2z/real/inventory-hub.jpeg"
                  alt="Mobile Inventory Screen Preview"
                  className="w-full h-auto block"
                />
              </div>

              <div className="rounded-xl bg-[#371024] text-white p-4 space-y-1.5 border border-[#723351]">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E9B1C8]">
                  Compact Neon Flow
                </span>
                <p className="text-[12.5px] text-[#E9B1C8]/90 leading-relaxed">
                  01 Scan &rarr; 02 Stock &rarr; 03 GST &rarr; 04 Shift Close
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
