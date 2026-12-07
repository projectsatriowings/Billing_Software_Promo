"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DepartmentalLayersSvg } from "./DepartmentalLayersSvg";
import { GlassSurface } from "../motion/GlassSurface";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ScrollReveal } from "../motion/ScrollReveal";

interface IndustryPageProps {
  onOpenDownload: () => void;
}

export function DepartmentalStorePage({ onOpenDownload }: IndustryPageProps) {
  return (
    <>
      {/* 1. Wide Stacked Header + Multi-Category Universe Animation */}
      <section className="w-full bg-white pt-8 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">Home</Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Departmental Store</span>
          </div>

          <div className="max-w-[820px] space-y-4">
            <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]" style={{ animationDelay: "0ms" }}>
              The Multi-Category Universe
            </span>
            <h1 className="animate-hero-up text-[32px] sm:text-[44px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.025em]" style={{ animationDelay: "80ms" }}>
              Unified Inventory &amp; Billing Across Every Store Department
            </h1>
            <p className="animate-hero-up text-[15.5px] sm:text-[17px] text-[#551F3A]/85 leading-[1.7]" style={{ animationDelay: "160ms" }}>
              Organise multi-level product categories, shelf inventory, vendor purchases, barcode
              billing, and sales reporting in one connected system.
            </p>
            <div className="animate-hero-up flex flex-wrap gap-3 pt-1" style={{ animationDelay: "240ms" }}>
              <button
                type="button"
                onClick={onOpenDownload}
                className="neon-cta-hover inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/api/download?edition=retail"
                download="Atriowings-Retail-Setup.exe"
                className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[15px] hover:bg-[#F9EEF3]"
              >
                Download Now
              </a>
            </div>
          </div>

          <DepartmentalLayersSvg />
        </div>
      </section>

      {/* 2. Department Layers: Inventory Hub & Category Catalogue */}
      <section className="w-full bg-[#F9EEF3]/55 py-14 md:py-20 border-y border-[#E9B1C8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <ScrollReveal variant="left" className="space-y-4">
            <ImageMaskReveal direction="up">
              <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/80 bg-white">
                <img
                  src="/images/a2z/real/inventory-hub.jpeg"
                  alt="Atriowings Inventory Hub for Departmental Stores"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
            <h2 className="text-[22px] font-bold text-[#371024]">
              Inventory Hub &amp; Low-Stock Shelf Alerts
            </h2>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Track stock valuation across departments, transfer goods between branches or storage,
              and receive low-stock replenishment alerts before shelves run empty.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="right" delayMs={90} className="space-y-4">
            <ImageMaskReveal direction="inset" delayMs={90}>
              <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/80 bg-white">
                <img
                  src="/images/a2z/real/sales-dashboard.jpeg"
                  alt="Atriowings Departmental Sales Analysis Dashboard"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
            <h2 className="text-[22px] font-bold text-[#371024]">
              Department Sales Reporting &amp; Profit Tracking
            </h2>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Review hourly checkout volume, category margins, supplier purchase invoices, and
              GSTR-1/2B/3B reports from one owner view.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. CTA */}
      <section className="w-full bg-[#371024] text-white py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="glass">
            <GlassSurface variant="dark" neonEdge className="p-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="text-[22px] font-extrabold">
                  Run Every Department on One Synced Platform
                </h2>
                <p className="text-[14px] text-[#E9B1C8]/90">
                  See product categories, purchases, and counter billing live in a guided demo.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenDownload}
                className="neon-cta-hover px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white font-semibold text-[14.5px] cursor-pointer shrink-0"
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
