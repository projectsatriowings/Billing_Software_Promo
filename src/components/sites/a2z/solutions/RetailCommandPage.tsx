"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CommandCentreSvg } from "./CommandCentreSvg";
import { RetailCatalogueMotionSvg } from "./RetailCatalogueMotionSvg";
import { DigitalLedgerSvg } from "./DigitalLedgerSvg";
import { RetailOperationsFlowSvg } from "./RetailOperationsFlowSvg";
import { CashierShiftTimelineSvg } from "./CashierShiftTimelineSvg";
import { GlassSurface } from "../motion/GlassSurface";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ParallaxLayer } from "../motion/ParallaxLayer";
import { ScrollReveal } from "../motion/ScrollReveal";

interface IndustryPageProps {
  onOpenDownload: () => void;
}

export function RetailCommandPage({ onOpenDownload }: IndustryPageProps) {
  return (
    <>
      {/* HERO — Matches Textile Industry Hero Visual Direction (Light Blush/White Split) */}
      <section className="w-full bg-gradient-to-b from-[#F9EEF3]/75 via-white to-white pt-8 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8 text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Retail Businesses</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]" style={{ animationDelay: "0ms" }}>
                Industry Solutions &middot; Retail Businesses
              </span>
              <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.02em]" style={{ animationDelay: "80ms" }}>
                Atriowings Billing Software for Retail Businesses
              </h1>
              <p className="animate-hero-up text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]" style={{ animationDelay: "160ms" }}>
                Run fast counter billing with barcode scanning, split Cash/UPI/Card tenders, live
                product and category stock control, customer credit and supplier ledgers, cashier
                shift closing, and GSTR-1/2B/3B reporting.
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
                  href="/api/download?edition=retail"
                  download="Atriowings-Retail-Setup.exe"
                  className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[15px] hover:bg-[#F9EEF3] transition-colors"
                >
                  Download Now
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <ParallaxLayer speed={14} className="w-full flex justify-center lg:justify-end">
                <img
                  src="/images/a2z/real/retail-hero.png?v=3"
                  alt="Atriowings Billing Software for Retail Businesses"
                  className="animate-hero-mask w-full max-w-[560px] lg:max-w-full lg:scale-105 xl:scale-[1.12] lg:origin-right h-auto block object-contain drop-shadow-[0_18px_32px_rgba(55,16,36,0.18)]"
                />
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01 — BILLING AT THE COUNTER (Asymmetric Large POS Screenshot + Checkout SVG) */}
      <section className="w-full bg-white py-14 md:py-20 border-t border-[#E9B1C8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <ImageMaskReveal direction="up">
                <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/80 shadow-[0_22px_55px_-16px_rgba(55,16,36,0.2)] bg-white">
                  <img
                    src="/images/a2z/real/pos-terminal.jpeg"
                    alt="Atriowings Retail POS Counter Terminal"
                    loading="lazy"
                    className="w-full h-auto block object-cover object-top"
                  />
                </div>
              </ImageMaskReveal>
            </div>

            <ScrollReveal variant="right" className="lg:col-span-5 space-y-4">
              <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
                01 &middot; Retail Checkout Experience
              </span>
              <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                Billing at the Counter Without Queue Delays
              </h2>
              <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
                Cashiers scan items with a barcode scanner or quick product lookup, adjust cart
                quantities and item or bill discounts, settle across Cash, UPI, Card, or split
                tenders, and print 58mm/80mm thermal receipts or A4/A5 GST invoices.
              </p>
              <ul className="space-y-2.5 pt-1 text-[14px] text-[#371024]">
                {[
                  "Barcode scanning & fast SKU/name product lookup",
                  "Cart quantity controls, hold bills & item/bill discounts",
                  "Cash, dynamic UPI QR, Card & split payment settlement",
                  "58mm/80mm thermal receipts & A4/A5 GST invoice printing",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          <CommandCentreSvg />
        </div>
      </section>

      {/* SECTION 02 — PRODUCT & INVENTORY MANAGEMENT (Reversed Editorial + Catalogue SVG) */}
      <section className="w-full bg-[#F9EEF3]/45 py-14 md:py-20 border-y border-[#E9B1C8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal variant="left" className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
                02 &middot; Product Catalogue in Motion
              </span>
              <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                Organised Products, Barcodes &amp; Live Stock Balances
              </h2>
              <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
                Structure your store catalogue by categories and tax rates, generate barcode labels
                with MRP and selling prices, record stock adjustments for physical counts, and spot
                low-stock items early before shelves run dry.
              </p>
            </div>

            <RetailCatalogueMotionSvg />
          </ScrollReveal>

          <div className="lg:col-span-6 space-y-4">
            <ImageMaskReveal direction="inset">
              <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/80 bg-white shadow-[0_18px_45px_-14px_rgba(55,16,36,0.16)]">
                <img
                  src="/images/a2z/real/inventory-hub.jpeg"
                  alt="Atriowings Inventory Hub showing live stock balances and low-stock insights"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
            <div className="grid grid-cols-2 gap-4 text-[13px] text-[#551F3A] pt-1">
              <div className="border-l-2 border-[#904C6B] pl-3">
                <strong className="block text-[#371024]">Catalogue &amp; Pricing</strong>
                <span>Categories, HSN codes, selling price &amp; barcode generation.</span>
              </div>
              <div className="border-l-2 border-[#904C6B] pl-3">
                <strong className="block text-[#371024]">Stock Control</strong>
                <span>Live balances, physical adjustments &amp; low-stock alerts.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — CUSTOMER & SUPPLIER MANAGEMENT (Ledger-Inspired, No Cards) */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="max-w-[740px] space-y-3">
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              03 &middot; Connected Business Ledger
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Customer Credit Ledgers &amp; Supplier Balance Tracking
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Keep complete customer and supplier accounts alongside counter billing so repeat
              buyers, credit dues, and vendor payables stay transparent.
            </p>
          </div>

          <DigitalLedgerSvg />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#E9B1C8]">
            {[
              {
                title: "Customer Records & Purchase History",
                desc: "Save customer phone numbers and details once to view past bills, loyalty wallet balances, and repeat purchases at checkout.",
              },
              {
                title: "Customer Credit Ledger",
                desc: "Track credit sales, partial payments, and pending customer balances without maintaining separate paper notebooks.",
              },
              {
                title: "Supplier Management & Balances",
                desc: "Maintain vendor profiles, link incoming purchase invoices, and view outstanding supplier payables clearly.",
              },
              {
                title: "Payment Tracking & Reconciliation",
                desc: "Record customer collections and supplier payment vouchers with clean timestamps across Cash, UPI, and Bank.",
              },
            ].map((row) => (
              <div key={row.title} className="py-5 border-b border-[#E9B1C8]/80 space-y-1">
                <h3 className="text-[16.5px] font-bold text-[#371024]">{row.title}</h3>
                <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">{row.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — PURCHASES, RETURNS & STOCK MOVEMENT (Horizontal Connected Workflow) */}
      <section className="w-full bg-[#FDF8FA] py-14 md:py-20 border-y border-[#E9B1C8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="max-w-[740px] space-y-3">
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              04 &middot; Retail Operations Workflow
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Purchases, Stock Transfers &amp; Counter Returns in One Flow
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Every inward supplier bill, inter-branch transfer, counter sale, and customer return
              updates inventory and accounting records together.
            </p>
          </div>

          <RetailOperationsFlowSvg />

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#CC8BA6]/65 border-t border-[#CC8BA6]/65 pt-2">
            <div className="py-6 md:pr-8 space-y-1.5">
              <h3 className="text-[17px] font-bold text-[#371024]">Purchase Invoices &amp; Stock Inward</h3>
              <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
                Enter supplier purchase bills cleanly to increment branch stock, update cost rates,
                and record inward GST input tax.
              </p>
            </div>
            <div className="py-6 md:px-8 space-y-1.5">
              <h3 className="text-[17px] font-bold text-[#371024]">Returns &amp; Counter Exchanges</h3>
              <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
                Keep issued invoices immutable while processing partial returns via linked Credit
                Notes or instant item exchanges at the counter.
              </p>
            </div>
            <div className="py-6 md:pl-8 space-y-1.5">
              <h3 className="text-[17px] font-bold text-[#371024]">Inter-Branch Stock Transfers</h3>
              <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
                Create stock transfer requests between godowns and retail branches with dispatch
                and receipt confirmation tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — CASHIER OPERATIONS & DAY CLOSING (Shift Timeline Composition) */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-[680px] space-y-2.5">
              <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
                05 &middot; Counter Operations
              </span>
              <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
                Cashier Shifts, Cash Drawer Records &amp; Day Closing
              </h2>
            </div>
            <p className="text-[14px] text-[#551F3A]/85 max-w-[420px]">
              Eliminate end-of-day drawer mismatches by tracking every shift from opening float
              to verified cash closing.
            </p>
          </div>

          <CashierShiftTimelineSvg />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 text-[14px] text-[#551F3A]/90">
            <div className="border-t-2 border-[#371024] pt-4 space-y-1">
              <h3 className="font-bold text-[#371024]">Shift Opening &amp; Role Locks</h3>
              <p className="leading-relaxed">
                Cashiers open shifts with a recorded starting float under role-based permissions.
              </p>
            </div>
            <div className="border-t-2 border-[#904C6B] pt-4 space-y-1">
              <h3 className="font-bold text-[#371024]">Cash Drawer In / Out Logs</h3>
              <p className="leading-relaxed">
                Log petty cash expenses, cash refunds, and drawer additions throughout the shift.
              </p>
            </div>
            <div className="border-t-2 border-[#CC8BA6] pt-4 space-y-1">
              <h3 className="font-bold text-[#371024]">Shift Reports &amp; Day Closing</h3>
              <p className="leading-relaxed">
                Compare expected vs. counted drawer cash and review Cash, UPI, and Card summaries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — SALES ANALYSIS & GST (Large Reporting / Dashboard-Led Composition) */}
      <section className="w-full bg-[#F9EEF3]/55 py-14 md:py-20 border-t border-[#E9B1C8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="max-w-[740px] space-y-3">
            <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              06 &middot; Business Visibility
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Sales Analysis &amp; Built-In GST Return Preparation
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Give store owners clear visibility into hourly sales trends, profit margins, payment
              mode splits, and monthly GST compliance—without manual spreadsheet exports.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ScrollReveal variant="left" className="space-y-3">
              <ImageMaskReveal direction="up">
                <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/80 bg-white shadow-sm">
                  <img
                    src="/images/a2z/real/sales-dashboard.jpeg"
                    alt="Atriowings Retail Sales Analysis Dashboard"
                    loading="lazy"
                    className="w-full h-auto block object-cover object-top"
                  />
                </div>
              </ImageMaskReveal>
              <h3 className="text-[18px] font-bold text-[#371024]">
                Sales Analysis &amp; Business Reporting
              </h3>
              <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
                Review hourly sales curves, bill counts, profit margins, and payment breakdowns
                across Cash, UPI, and Card counters.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="right" delayMs={80} className="space-y-3">
              <ImageMaskReveal direction="inset" delayMs={80}>
                <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/80 bg-white shadow-sm">
                  <img
                    src="/images/a2z/real/gst-overview.jpeg"
                    alt="Atriowings GST Overview, GSTR-1, ITC/2B and GSTR-3B Reporting"
                    loading="lazy"
                    className="w-full h-auto block object-cover object-top"
                  />
                </div>
              </ImageMaskReveal>
              <h3 className="text-[18px] font-bold text-[#371024]">
                GST Overview, GSTR-1, ITC / 2B &amp; GSTR-3B
              </h3>
              <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
                Prepare GSTR-1 outward sales registers, reconcile purchase Input Tax Credit against
                GSTR-2B, and review GSTR-3B summaries directly from your billing data.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="w-full bg-[#371024] text-white py-14 border-t border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="glass">
            <GlassSurface variant="dark" neonEdge sweep className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-[680px]">
                <h2 className="text-[24px] sm:text-[28px] font-extrabold">
                  Ready to Streamline Your Retail Billing &amp; Inventory?
                </h2>
                <p className="text-[14.5px] text-[#E9B1C8]/90">
                  Book a guided demo for your retail counters or compare{" "}
                  <Link href="/pricing" className="underline font-semibold text-white">
                    Plans &amp; Pricing
                  </Link>
                  .
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white font-semibold text-[15px] cursor-pointer"
                >
                  Request a Demo
                </button>
                <a
                  href="/api/download?edition=retail"
                  download="Atriowings-Retail-Setup.exe"
                  className="px-6 py-3.5 rounded-xl border border-[#E9B1C8]/50 hover:bg-[#551F3A] text-white font-semibold text-[15px] transition-colors"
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
