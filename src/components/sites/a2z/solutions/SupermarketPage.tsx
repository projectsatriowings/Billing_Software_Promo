"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SupermarketShelfSvg } from "./SupermarketShelfSvg";
import { GlassSurface } from "../motion/GlassSurface";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ParallaxLayer } from "../motion/ParallaxLayer";
import { ScrollReveal } from "../motion/ScrollReveal";

interface IndustryPageProps {
  onOpenDownload: () => void;
}

export function SupermarketPage({ onOpenDownload }: IndustryPageProps) {
  return (
    <>
      {/* 1. Editorial Shelf & Hero Composition (Stacked Wide Header + Supermarket Hero + Living Shelf SVG) */}
      <section className="w-full bg-gradient-to-b from-[#F9EEF3]/80 via-white to-white pt-8 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">Home</Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Grocery &amp; Supermarket</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]" style={{ animationDelay: "0ms" }}>
                The Living Supermarket
              </span>
              <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.1] tracking-[-0.025em]" style={{ animationDelay: "80ms" }}>
                Atriowings Billing Software for Grocery &amp; Supermarkets
              </h1>
              <p className="animate-hero-up text-[15.5px] sm:text-[17px] text-[#551F3A]/85 leading-[1.7] max-w-[580px]" style={{ animationDelay: "160ms" }}>
                Manage products, stock, barcode scanning, and high-speed counter checkout across
                busy aisles and multi-lane supermarkets.
              </p>
              <div className="animate-hero-up flex flex-wrap items-center gap-3 pt-1" style={{ animationDelay: "240ms" }}>
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] cursor-pointer"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/api/download?edition=supermarket"
                  download="Atriowings-Retail-Setup.exe"
                  className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[15px] hover:bg-[#F9EEF3] transition-colors"
                >
                  Download Now
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <ParallaxLayer speed={14} className="w-full flex justify-center lg:justify-end">
                <img
                  src="/images/a2z/real/supermarket-hero.png?v=3"
                  alt="Atriowings Billing Software for Grocery and Supermarkets"
                  className="animate-hero-mask w-full max-w-[560px] lg:max-w-full lg:scale-105 xl:scale-112 lg:origin-right h-auto block object-contain drop-shadow-[0_18px_32px_rgba(55,16,36,0.18)]"
                />
              </ParallaxLayer>
            </div>
          </div>

          <SupermarketShelfSvg />
        </div>
      </section>

      {/* 2. Promotions & BOGO Spotlight */}
      <section className="w-full bg-[#371024] text-white py-14 md:py-20 border-y border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <ImageMaskReveal direction="left">
              <div className="rounded-xl overflow-hidden border border-[#723351]">
                <img
                  src="/images/a2z/real/supermarket-offers.jpeg"
                  alt="Supermarket Discounts, BOGO and Promotion Campaigns"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
          </div>
          <ScrollReveal variant="glass" className="lg:col-span-5">
            <GlassSurface variant="dark" neonEdge className="p-6 sm:p-7 space-y-4">
              <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#E9B1C8]">
                Discounts &amp; Offers
              </span>
              <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-tight">
                Automated Promotions, Coupons &amp; BOGO Rules
              </h2>
              <p className="text-[14.5px] text-[#E9B1C8]/90 leading-relaxed">
                Schedule percentage discounts, Buy-2-Get-1-Free offers, and promotional coupons across
                store lanes with Active, Scheduled, and Expired campaign tracking.
              </p>
            </GlassSurface>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Barcode Billing & Product Catalogue Split */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <ScrollReveal variant="left" className="lg:col-span-5 space-y-4">
            <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              Product Catalogue &amp; Barcode Billing
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Organised Grocery Aisles &amp; Instant Barcode Lookup
            </h2>
            <ul className="space-y-2.5 text-[14px] text-[#371024]">
              {[
                "Multi-level category hierarchy across Grocery, Snacks, Personal Care & Beverages",
                "HSN codes, GST rates, MRP & selling price control per SKU",
                "Custom thermal barcode label printing and USB/camera scanning",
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
                  src="/images/a2z/real/supermarket-catalogue.jpeg"
                  alt="Atriowings Supermarket Product Catalogue"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </section>

      {/* 4. Multi-Branch Stock, Supplier Purchases & GST Reporting */}
      <section className="w-full bg-[#F9EEF3]/55 py-14 md:py-20 border-y border-[#E9B1C8]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#CC8BA6]/60">
          <ScrollReveal variant="stagger" delayMs={0} className="py-6 md:pr-8 space-y-2">
            <h3 className="text-[18px] font-bold text-[#371024]">Stock Management &amp; Transfers</h3>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Manage inter-branch stock transfer requests, dispatch confirmations, physical stock
              adjustments, and vendor replenishment insights.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="stagger" delayMs={80} className="py-6 md:px-8 space-y-2">
            <h3 className="text-[18px] font-bold text-[#371024]">Supplier Purchases &amp; Payables</h3>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Record vendor purchase invoices, update inward stock automatically, and reconcile
              supplier balances and payment vouchers.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="stagger" delayMs={160} className="py-6 md:pl-8 space-y-2">
            <h3 className="text-[18px] font-bold text-[#371024]">GST &amp; Sales Reporting</h3>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Monitor hourly sales analysis, profit margins, GSTR-1 sales registers, ITC/2B
              reconciliation, and monthly GSTR-3B summaries.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Other Retail Formats Strip & CTA */}
      <section className="w-full bg-white py-12 border-b border-[#E9B1C8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="glass">
            <GlassSurface variant="light" neonEdge className="p-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <h2 className="text-[22px] font-extrabold text-[#371024]">
                  Ready to Speed Up Your Supermarket Lanes?
                </h2>
                <p className="text-[14px] text-[#551F3A]/85">
                  Also explore{" "}
                  <Link href="/solutions/departmental" className="underline font-semibold text-[#723351]">Departmental Store</Link>,{" "}
                  <Link href="/solutions/minimart" className="underline font-semibold text-[#723351]">Mini Mart</Link>, or{" "}
                  <Link href="/solutions/clothing" className="underline font-semibold text-[#723351]">Textile &amp; Apparel</Link>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] cursor-pointer"
                >
                  Request a Demo
                </button>
                <a
                  href="/api/download?edition=supermarket"
                  download="Atriowings-Retail-Setup.exe"
                  className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[14.5px] hover:bg-[#F9EEF3] transition-colors"
                >
                  Download Now
                </a>
              </div>
            </GlassSurface>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
