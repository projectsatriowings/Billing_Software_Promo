"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { QuickCheckoutSvg } from "./QuickCheckoutSvg";
import { GlassSurface } from "../motion/GlassSurface";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ScrollReveal } from "../motion/ScrollReveal";

interface IndustryPageProps {
  onOpenDownload: () => void;
}

export function MiniMartPage({ onOpenDownload }: IndustryPageProps) {
  return (
    <>
      {/* 1. Bold High-Contrast Dark Speed Hero + Rapid Checkout Animation */}
      <section className="w-full bg-[#371024] text-white pt-8 pb-16 md:pb-20 border-b border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-[13px] text-[#E9B1C8]/85 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#E9B1C8]">Home</Link>
            <span>&rsaquo;</span>
            <span>Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-white">Mini Mart &amp; Convenience Store</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]" style={{ animationDelay: "0ms" }}>
                The Quick Checkout Experience
              </span>
              <h1 className="animate-hero-up text-[32px] sm:text-[44px] font-extrabold leading-[1.1] tracking-[-0.025em]" style={{ animationDelay: "80ms" }}>
                Rapid Barcode Checkout for Mini Marts &amp; Convenience Stores
              </h1>
              <p className="animate-hero-up text-[15.5px] sm:text-[17px] text-[#E9B1C8]/90 leading-[1.7] max-w-[620px]" style={{ animationDelay: "160ms" }}>
                Built for fast-moving convenience counters: instant barcode lookup, dynamic UPI QR
                payments, printed thermal receipts, and clean cashier shift closing.
              </p>
            </div>
            <div className="animate-hero-up lg:col-span-4 flex flex-wrap lg:justify-end gap-3" style={{ animationDelay: "220ms" }}>
              <button
                type="button"
                onClick={onOpenDownload}
                className="neon-cta-hover inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white font-semibold text-[15px] cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/api/download?edition=retail"
                download="Atriowings-Retail-Setup.exe"
                className="px-6 py-3.5 rounded-xl border border-[#E9B1C8]/50 hover:bg-[#551F3A] text-white font-semibold text-[15px] transition-colors"
              >
                Download Now
              </a>
            </div>
          </div>

          <GlassSurface variant="dark" neonEdge className="p-3 sm:p-4">
            <QuickCheckoutSvg />
          </GlassSurface>
        </div>
      </section>

      {/* 2. Counter POS & Cashier Shift Operations */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-4">
            <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              Speed &amp; Shift Control
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Scan, Collect UPI QR &amp; Close Shifts Accurately
            </h2>
            <ul className="space-y-3 text-[14px] text-[#371024]">
              {[
                "Rapid barcode lookup across snacks, beverages & daily essentials",
                "Dynamic UPI QR, Cash & Card split settlement",
                "Instant 58mm & 80mm thermal receipt printing",
                "Cashier shift opening floats, drawer counts & day-closing reconciliation",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <div className="lg:col-span-7">
            <ImageMaskReveal direction="right">
              <div className="rounded-xl overflow-hidden border border-[#E9B1C8]">
                <img
                  src="/images/a2z/real/sales-dashboard.jpeg"
                  alt="Atriowings Convenience Store Sales & Payment Mode Overview"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </section>

      {/* 3. CTA */}
      <section className="w-full bg-[#F9EEF3]/70 py-12 border-t border-[#E9B1C8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="glass">
            <GlassSurface variant="light" neonEdge className="p-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="text-[22px] font-extrabold text-[#371024]">
                  Upgrade Your Convenience Counter Today
                </h2>
                <p className="text-[14px] text-[#551F3A]/85">
                  Request a live walkthrough of barcode checkout, UPI QR, and shift closing.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenDownload}
                className="neon-cta-hover px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] cursor-pointer shrink-0"
              >
                Request a Demo
              </button>
            </GlassSurface>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
