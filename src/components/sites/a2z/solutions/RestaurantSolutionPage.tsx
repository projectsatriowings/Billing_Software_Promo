"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  QrCode,
  ReceiptText,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { RestaurantFlowMotionSvg } from "./RestaurantFlowMotionSvg";
import { GlassSurface } from "../motion/GlassSurface";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ParallaxLayer } from "../motion/ParallaxLayer";
import { ScrollReveal } from "../motion/ScrollReveal";

const PLACE_FORMATS = [
  "Restaurant",
  "Cafe",
  "Bakery & Sweets",
  "Fast Food / Quick Service",
  "Bar & Lounge",
  "Cloud Kitchen",
  "Food Court Stall",
] as const;

const RESTAURANT_SCREENS = [
  {
    title: "Live Kitchen Display System (KDS) & KOT",
    desc: "Route tickets by station (Chaat & Snacks, Tandoor & Breads, Biryani & Mains, Drinks & Sweets), track New → Cooking → Ready → Served, and flip Sold-out dish switches instantly.",
    src: "/images/a2z/real/restaurant-kds.jpg",
    alt: "Atriowings Restaurant Kitchen Display System showing station tabs, live orders, KOT print button, and menu availability switches",
  },
  {
    title: "Table Management & Secret QR Stand Cards",
    desc: "Generate unique tamper-proof QR codes per table, rotate secret codes anytime, preview A6 stand cards, tent cards, or stickers, and run smoothly over local shop Wi-Fi or public URLs.",
    src: "/images/a2z/real/restaurant-tables-qr.jpg",
    alt: "Atriowings Restaurant Tables and QR Codes screen showing secret table codes and printable A6 stand card preview",
  },
  {
    title: "Token-Based Takeaway & Parcel Billing",
    desc: "Bill parcel counters with automatic token numbers, optional customer phone/name, kitchen prep notes, CGST/SGST calculation, and instant UPI, Card, or Cash settlement.",
    src: "/images/a2z/real/restaurant-takeaway.jpg",
    alt: "Atriowings Restaurant Takeaway billing screen with token numbering, cart, GST 5% breakdown, and UPI/Card/Cash buttons",
  },
  {
    title: "Menu Catalogue & Dish Availability",
    desc: "Organise dishes by category with photos, Veg/Non-veg tags, prep countdown minutes, spice levels, and one-tap Sold Out toggles synced straight to guest phones.",
    src: "/images/a2z/real/restaurant-menu.jpg",
    alt: "Atriowings Restaurant Menu management screen with Veg/Non-veg filters, dish cards, and inline edit dish drawer",
  },
] as const;

interface IndustryPageProps {
  onOpenDownload: () => void;
}

export function RestaurantSolutionPage({ onOpenDownload }: IndustryPageProps) {
  return (
    <>
      {/* 1. Restaurant Hero — Light Blush/White Split with Transparent Restaurant POS Visual */}
      <section className="w-full overflow-hidden bg-gradient-to-b from-[#F9EEF3]/75 via-white to-white pt-8 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8 text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Restaurant &amp; Cafe</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span
                className="animate-hero-up inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]"
                style={{ animationDelay: "0ms" }}
              >
                <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Industry Solutions &middot; Restaurant &amp; Cafe</span>
              </span>
              <h1
                className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.02em]"
                style={{ animationDelay: "80ms" }}
              >
                Atriowings Billing Software for Restaurants, Cafes &amp; Cloud Kitchens
              </h1>
              <p
                className="animate-hero-up text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]"
                style={{ animationDelay: "160ms" }}
              >
                Connect table QR ordering, live Kitchen Display (KDS) &amp; KOT printing, token-based
                takeaway billing, GST thermal receipts, and UPI/Card settlement in one fast system.
              </p>

              <div
                className="animate-hero-up flex flex-wrap items-center gap-3 pt-2"
                style={{ animationDelay: "240ms" }}
              >
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] cursor-pointer"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/api/download?edition=restaurant"
                  download="Atriowings-Restaurant-Setup.exe"
                  className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[15px] hover:bg-[#F9EEF3] transition-colors"
                >
                  Download Now
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {PLACE_FORMATS.map((fmt) => (
                  <span
                    key={fmt}
                    className="text-[11.5px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-3 py-1 rounded-full"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <ParallaxLayer speed={14} className="w-full flex justify-center lg:justify-end">
                <img
                  src="/images/a2z/real/restaurant-hero.png?v=1"
                  alt="Atriowings Restaurant Billing Software with Table QR Ordering, Kitchen KDS, KOT and Takeaway"
                  className="animate-hero-mask w-full max-w-[560px] lg:max-w-full lg:scale-105 xl:scale-[1.12] lg:origin-right lg:translate-x-4 xl:translate-x-8 h-auto block object-contain drop-shadow-[0_18px_32px_rgba(55,16,36,0.18)]"
                />
              </ParallaxLayer>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Animated Restaurant Workflow */}
      <section className="w-full bg-white py-12 md:py-16 border-t border-[#E9B1C8]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <ScrollReveal variant="editorial" className="max-w-[740px] space-y-2">
            <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024] leading-tight">
              From Table QR &amp; Counter Takeaway to Kitchen Prep and Final Bill
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#551F3A]/85">
              Every dine-in order and takeaway token routes straight to the right kitchen station
              and updates guest status live.
            </p>
          </ScrollReveal>
          <RestaurantFlowMotionSvg />
        </div>
      </section>

      {/* 3. Guest QR Dine-In Ordering (Mobile Proof) + Kitchen Highlights */}
      <section className="w-full bg-[#F9EEF3]/55 py-14 md:py-20 border-y border-[#E9B1C8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal variant="left" className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>Zero-App Guest QR Ordering</span>
            </span>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#371024] leading-tight">
              Guests Scan at the Table, Order &amp; Track Dishes Live
            </h2>
            <p className="text-[15px] text-[#551F3A]/85 leading-[1.7]">
              Print a unique QR card for each table. Guests browse your curved photo menu, filter
              Veg dishes, check spice levels and prep times, place orders from their phone browser,
              play offline waiting games, or tap Call Waiter / View Bill anytime.
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#371024]">
              {[
                "Works over public URL or local shop Wi-Fi without requiring guests to install an app",
                "Secret per-table codes prevent fake orders from outside the restaurant",
                "Live status syncs from New → Cooking → Ready → Served across guest phones and counter",
                "Instant Sold Out toggles in the Kitchen hide unavailable dishes from the menu immediately",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <div className="lg:col-span-5 flex justify-center">
            <ImageMaskReveal direction="up">
              <div className="w-full max-w-[300px] rounded-3xl overflow-hidden border-2 border-[#CC8BA6] shadow-[0_24px_60px_-14px_rgba(55,16,36,0.24)] bg-white">
                <img
                  src="/images/a2z/real/restaurant-guest-mobile.jpg"
                  alt="Atriowings Guest Mobile QR Menu showing Table 1 Dine-in curved categories and Veg filter"
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
            </ImageMaskReveal>
          </div>
        </div>
      </section>

      {/* 4. Thermal Bill Preview, Branding & Shop Settings */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <ImageMaskReveal direction="left">
              <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/80 shadow-[0_20px_50px_-14px_rgba(55,16,36,0.18)] bg-white">
                <img
                  src="/images/a2z/real/restaurant-settings.jpg"
                  alt="Atriowings Restaurant Shop Settings and Live Thermal Bill Preview with CGST and SGST"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
          </div>
          <ScrollReveal variant="right" className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
              <ReceiptText className="w-4 h-4" aria-hidden="true" />
              <span>Thermal Bills, GST &amp; Branding</span>
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] leading-tight">
              Custom Branded Thermal Bills, UPI QR &amp; Daily Sales Reports
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Preview your printed receipt live with restaurant logo, GSTIN, Table or Takeaway Token
              number, and exact CGST/SGST splits. Match the counter, kitchen, and guest screens to
              your brand colours and export daily dish-wise &amp; payment-mode CSV reports.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 text-[13px] text-[#551F3A]">
              <div className="border-l-2 border-[#904C6B] pl-3">
                <strong className="flex items-center gap-1.5 text-[#371024]">
                  <ChefHat className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Multi-Station KDS</span>
                </strong>
                <span>Chaat, Tandoor, Mains &amp; Drinks queues</span>
              </div>
              <div className="border-l-2 border-[#904C6B] pl-3">
                <strong className="flex items-center gap-1.5 text-[#371024]">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Token Takeaway</span>
                </strong>
                <span>Fast parcel billing &amp; UPI QR collect</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Four Real Restaurant Screens */}
      <section className="w-full bg-[#FDF8FA] py-14 md:py-20 border-t border-[#E9B1C8]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <ScrollReveal variant="editorial" className="max-w-[700px] space-y-2">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Verified Product Screens
            </span>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
              Inside Atriowings Restaurant &amp; Kitchen Billing
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RESTAURANT_SCREENS.map((shot, idx) => (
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
                <h3 className="text-[16px] font-bold text-[#371024]">{shot.title}</h3>
                <p className="text-[13.5px] text-[#551F3A]/85 leading-relaxed">{shot.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dark Glass CTA */}
      <section className="w-full bg-[#371024] text-white py-14 border-t border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="glass">
            <GlassSurface variant="dark" neonEdge sweep className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-[680px]">
                <h2 className="text-[24px] sm:text-[28px] font-extrabold">
                  Run Your Dining Room, Kitchen &amp; Takeaway in Sync
                </h2>
                <p className="text-[14.5px] text-[#E9B1C8]/90">
                  Download the Windows Desktop installer or book a live demo for your restaurant,
                  cafe, or cloud kitchen.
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
                  href="/api/download?edition=restaurant"
                  download="Atriowings-Restaurant-Setup.exe"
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
