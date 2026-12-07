"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Receipt,
  RefreshCw,
  Ruler,
  Scissors,
  Shirt,
} from "lucide-react";
import { TextileFlowMotionSvg } from "./TextileFlowMotionSvg";
import { GlassSurface } from "../motion/GlassSurface";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ParallaxLayer } from "../motion/ParallaxLayer";
import { ScrollReveal } from "../motion/ScrollReveal";

/**
 * Verified from TMS_Billing_Software/client/src/components/tailoring/TailoringModal.tsx
 */
const TAILORING_SERVICES = [
  "Full Stitching",
  "Kurti / Salwar",
  "Blouse Stitching",
  "Alteration & Fitting",
  "Saree Fall & Pico",
] as const;

const TEXTILE_SCREENSHOTS = [
  {
    title: "Size, SKU & Barcode Variant Matrix",
    src: "/images/a2z/real/product-variants.jpeg",
    alt: "Atriowings Billing Software Textile Product Catalogue with expandable Size, SKU, and Barcode variant matrix",
  },
  {
    title: "Wholesale B2B Billing & Bulk Pricing",
    src: "/images/a2z/real/wholesale-billing.jpeg",
    alt: "Atriowings Billing Software Wholesale Billing screen with B2B customer invoicing",
  },
  {
    title: "Inventory Hub & Valuation Control",
    src: "/images/a2z/real/inventory-hub.jpeg",
    alt: "Atriowings Billing Software Inventory Hub tracking stock across branches",
  },
  {
    title: "GST Tax Invoice Print & PDF",
    src: "/images/a2z/real/tax-invoice-preview.jpeg",
    alt: "Atriowings Billing Software Tax Invoice preview with HSN/SAC and CGST/SGST breakdown",
  },
] as const;

interface TextileSolutionExperienceProps {
  onOpenDownload: () => void;
}

export function TextileSolutionExperience({
  onOpenDownload,
}: TextileSolutionExperienceProps) {
  return (
    <>
      {/* 1. Textile Industry Hero */}
      <section className="w-full bg-gradient-to-b from-[#F9EEF3]/75 via-white to-white pt-8 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8 text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Textile &amp; Apparel</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]" style={{ animationDelay: "0ms" }}>
                Industry Solutions &middot; Textile &amp; Garments
              </span>
              <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.02em]" style={{ animationDelay: "80ms" }}>
                Atriowings Billing Software for Textile &amp; Garment Businesses
              </h1>
              <p className="animate-hero-up text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]" style={{ animationDelay: "160ms" }}>
                Built around real textile workflows: size and colour variants, size-ratio purchase
                inwarding, fabric inward in metres with shrinkage %, job-work tracking, customer
                tailoring measurements, and retail plus B2B wholesale billing.
              </p>

              <div className="animate-hero-up flex flex-wrap items-center gap-3 pt-2" style={{ animationDelay: "240ms" }}>
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] cursor-pointer"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/api/download?edition=textile"
                  download="Atriowings-Textile-Setup.exe"
                  className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[15px] hover:bg-[#F9EEF3] transition-colors"
                >
                  Download Now
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <ParallaxLayer speed={14} className="w-full flex justify-center lg:justify-end">
                <img
                  src="/images/a2z/real/textile-hero.png?v=3"
                  alt="Atriowings Billing Software for Textile Showrooms and Garment Stores"
                  className="animate-hero-mask w-full max-w-[560px] lg:max-w-full lg:scale-105 xl:scale-[1.12] lg:origin-right h-auto block object-contain drop-shadow-[0_18px_32px_rgba(55,16,36,0.18)]"
                />
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Animated Textile Product Journey */}
      <section className="w-full bg-white py-12 md:py-16 border-t border-[#E9B1C8]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="max-w-[740px] space-y-2">
            <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024] leading-tight">
              From Fabric Rolls &amp; Size Ratios to Tailoring and Final Billing
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#551F3A]/85">
              Track every metre, size variant, job-work batch, and customer exchange in one
              textile-ready flow.
            </p>
          </div>
          <TextileFlowMotionSvg />
        </div>
      </section>

      {/* 3. Size & Colour Variant Management */}
      <section className="w-full bg-[#F9EEF3]/50 py-14 md:py-20 border-y border-[#E9B1C8]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              <Shirt className="w-4 h-4" />
              <span>Textile Product Management</span>
            </div>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Size, Colour, Material &amp; Design Variant Matrix
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Manage both simple items and full apparel variant styles, with dedicated retail and
              wholesale product configurations and instant variant picking at checkout.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#CC8BA6]/60 border-y border-[#CC8BA6]/60">
            {[
              {
                title: "Size & Colour Variant Picker",
                desc: "Filter and pick variants by Size (S, M, L, XL, etc.) and Colour right inside POS billing with per-variant SKU and price visibility.",
              },
              {
                title: "Material, Fabric, Design & Pattern Attributes",
                desc: "Store fabric composition, design, and pattern metadata alongside HSN codes and tax rates.",
              },
              {
                title: "Retail & Wholesale Product Types",
                desc: "Maintain retail counter prices and wholesale B2B buyer rates cleanly across your garment catalogue.",
              },
            ].map((row) => (
              <div key={row.title} className="py-5 space-y-1">
                <h3 className="text-[17px] font-bold text-[#371024]">{row.title}</h3>
                <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">{row.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. Fabric & Size-Ratio Inward + Textile Stock & Product Handling */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:divide-x lg:divide-[#E9B1C8]">
          <div className="space-y-4 lg:pr-10">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              <Ruler className="w-4 h-4" />
              <span>Purchasing &amp; Fabric Inward</span>
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024]">
              Size-Ratio Inward, Fabric Metres &amp; Job Work
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Eliminate manual spreadsheet splits when inwarding assorted garment bundles or raw
              fabric rolls.
            </p>
            <ul className="space-y-2.5 pt-1 text-[14px] text-[#371024]">
              {[
                "Size-ratio inwarding distributes total pieces across sizes (S, M, L, XL) automatically",
                "Fabric inward in metres with cost per metre and wastage / shrinkage % net calculation",
                "Job-work creation issuing fabric metres to workers with expected pieces and per-piece cost",
                "Thermal barcode hangtag printing for inwarded garment sizes",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:pl-10">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              <Layers className="w-4 h-4" />
              <span>Textile Stock &amp; Unit Handling</span>
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024]">
              Metre &amp; Yard Decimal Quantities + Variant Stock
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Handle both piece-based readymade garments and cut-length suiting, shirting, and
              dress materials accurately.
            </p>
            <ul className="space-y-2.5 pt-1 text-[14px] text-[#371024]">
              {[
                "Metre and yard decimal quantity entry (e.g. 2.25m, 1.50m) with milli-precision stock",
                "Barcode and SKU product lookup for fast showroom counter billing",
                "Multi-branch stock transfers and physical count adjustments",
                "Damaged stock isolation so defective pieces never distort sellable counts",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Tailoring, Stitching & Measurements — Dark Editorial Band */}
      <section className="w-full bg-[#371024] text-white py-16 md:py-20 border-y border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              <Scissors className="w-4 h-4" />
              <span>Tailoring &amp; Stitching</span>
            </div>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-white leading-tight">
              Customer Body Measurements &amp; Stitching Orders
            </h2>
            <p className="text-[15px] text-[#E9B1C8]/85 leading-relaxed">
              Save customer measurement profiles once, look them up automatically by 10-digit
              mobile number, and manage stitching orders, due dates, advances, and balances in one
              screen.
            </p>
            <div className="pt-2">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#E9B1C8] mb-2.5">
                Supported Tailoring Service Types
              </div>
              <div className="flex flex-wrap gap-2">
                {TAILORING_SERVICES.map((svc) => (
                  <span
                    key={svc}
                    className="px-3 py-1.5 rounded-lg bg-[#551F3A] border border-[#723351] text-[13px] font-semibold text-white"
                  >
                    {svc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 divide-y divide-[#723351] border-y border-[#723351]">
            <div className="py-5 space-y-1">
              <h3 className="text-[17px] font-bold text-white">7-Point Measurement Profile</h3>
              <p className="text-[14px] text-[#E9B1C8]/85">
                Record Chest, Waist, Shoulder, Sleeve, Length, Neck, Hip, and fitting notes linked
                to the customer&rsquo;s mobile number for repeat visits.
              </p>
            </div>
            <div className="py-5 space-y-1">
              <h3 className="text-[17px] font-bold text-white">Due Dates, Advance &amp; Balance</h3>
              <p className="text-[14px] text-[#E9B1C8]/85">
                Track promised delivery due dates, advance collected at booking, and remaining
                balance due upon garment delivery.
              </p>
            </div>
            <div className="py-5 space-y-1">
              <h3 className="text-[17px] font-bold text-white">Active Order Status &amp; Notes</h3>
              <p className="text-[14px] text-[#E9B1C8]/85">
                Filter active tailoring orders by status, add custom alteration notes, and update
                completion state directly from the counter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7 & 8. Retail & Wholesale Billing + Returns & Size/Colour Exchange */}
      <section className="w-full bg-[#F9EEF3]/45 py-14 md:py-20 border-b border-[#E9B1C8]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              <Receipt className="w-4 h-4" />
              <span>Retail &amp; Wholesale Billing</span>
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024]">
              Showroom POS &amp; Dedicated B2B Wholesale Invoicing
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Serve walk-in showroom shoppers and wholesale trade buyers from one unified platform
              without mixing pricing or party ledgers.
            </p>
            <ul className="space-y-2.5 pt-1 text-[14px] text-[#371024]">
              {[
                "Variant-aware POS selection with barcode & SKU lookup",
                "Dedicated Wholesale Customer directory for B2B buyer selection",
                "Wholesale GST invoice generation with branch catalog & stock check",
                "58mm/80mm thermal receipts, A4 retail bills, and Wholesale A4 PDFs",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              <RefreshCw className="w-4 h-4" />
              <span>Returns &amp; Variant Exchange</span>
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024]">
              Size &amp; Colour Exchange Workflow
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Handle garment size or colour swaps quickly at the counter while preserving invoice
              immutability and exact stock counts.
            </p>
            <ul className="space-y-2.5 pt-1 text-[14px] text-[#371024]">
              {[
                "Select replacement size or colour directly inside Variant Picker exchange mode",
                "Calculates price difference automatically when exchanging across variants",
                "Adjusts returned and issued variant stock quantities atomically",
                "Links Credit Notes to original invoices for clean GST 9B audit trails",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Product Interface Visual Proof */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="max-w-[700px] space-y-2">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Verified Product Screens
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
              Inside Atriowings Textile &amp; Wholesale Billing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TEXTILE_SCREENSHOTS.map((shot, idx) => (
              <ScrollReveal key={shot.title} variant="stagger" delayMs={idx * 70} className="space-y-2.5">
                <ImageMaskReveal direction={idx % 2 === 0 ? "up" : "inset"} delayMs={idx * 70}>
                  <div className="rounded-xl overflow-hidden border border-[#E9B1C8] shadow-[0_14px_36px_-12px_rgba(55,16,36,0.16)] bg-white">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="w-full h-auto block object-cover object-top"
                    />
                  </div>
                </ImageMaskReveal>
                <p className="text-[14px] font-bold text-[#371024]">{shot.title}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA */}
      <section className="w-full bg-[#371024] text-white py-14 border-t border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="glass">
            <GlassSurface variant="dark" neonEdge sweep className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-[680px]">
                <h2 className="text-[24px] sm:text-[28px] font-extrabold">
                  See Atriowings Billing Software for Your Textile Showroom
                </h2>
                <p className="text-[14.5px] text-[#E9B1C8]/90">
                  Schedule a live walkthrough of variant billing, size-ratio inward, tailoring orders,
                  and wholesale invoicing, or explore{" "}
                  <Link href="/solutions/supermarket" className="underline font-semibold text-white">
                    Retail, Grocery &amp; Supermarket Solutions
                  </Link>
                  .
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white text-[15px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  Request a Demo
                </button>
                <a
                  href="/api/download?edition=textile"
                  download="Atriowings-Textile-Setup.exe"
                  className="px-6 py-3.5 rounded-xl border border-[#E9B1C8]/50 hover:bg-[#551F3A] text-white text-[15px] font-semibold whitespace-nowrap transition-colors"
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
