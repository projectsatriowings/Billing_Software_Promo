"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProduceScaleSvg } from "./ProduceScaleSvg";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ScrollReveal } from "../motion/ScrollReveal";

interface IndustryPageProps {
  onOpenDownload: () => void;
}

export function ProduceMartPage({ onOpenDownload }: IndustryPageProps) {
  return (
    <>
      {/* 1. Light, Airy Organic Asymmetric Hero + Weighing Scale Animation */}
      <section className="w-full bg-white pt-8 pb-16 md:pb-22">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">Home</Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Fruits &amp; Vegetables Mart</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]" style={{ animationDelay: "0ms" }}>
                Fresh Produce in Motion
              </span>
              <h1 className="animate-hero-up text-[32px] sm:text-[44px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.025em]" style={{ animationDelay: "80ms" }}>
                Fast Weight-Based Billing for Fruits &amp; Vegetables Marts
              </h1>
              <p className="animate-hero-up text-[15.5px] sm:text-[17px] text-[#551F3A]/85 leading-[1.7] max-w-[600px]" style={{ animationDelay: "160ms" }}>
                Bill loose produce in kg and grams with electronic weighing scale integration or
                manual weight entry, daily rate updates, and touch speed keys.
              </p>
            </div>
            <div className="animate-hero-up lg:col-span-5 flex lg:justify-end" style={{ animationDelay: "220ms" }}>
              <div className="flex flex-wrap gap-3">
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
          </div>

          <ProduceScaleSvg />
        </div>
      </section>

      {/* 2. Weighing, Daily Rates & Fresh Stock Split */}
      <section className="w-full bg-[#FDF8FA] py-14 md:py-20 border-y border-[#E9B1C8]/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E9B1C8]">
          <ScrollReveal variant="stagger" delayMs={0} className="py-6 md:pr-8 space-y-2">
            <span className="text-[12px] font-bold text-[#904C6B] tabular-nums">01</span>
            <h2 className="text-[19px] font-bold text-[#371024]">Loose Goods &amp; Scale Input</h2>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Connect an electronic weighing scale directly or type weights in kg and grams, with
              instant per-kg rate calculation and exact tax splits.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="stagger" delayMs={80} className="py-6 md:px-8 space-y-2">
            <span className="text-[12px] font-bold text-[#904C6B] tabular-nums">02</span>
            <h2 className="text-[19px] font-bold text-[#371024]">Daily Rate Updates &amp; Speed Keys</h2>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Update morning market prices across produce items rapidly and tap touch speed keys
              at the counter without typing barcodes.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="stagger" delayMs={160} className="py-6 md:pl-8 space-y-2">
            <span className="text-[12px] font-bold text-[#904C6B] tabular-nums">03</span>
            <h2 className="text-[19px] font-bold text-[#371024]">Fresh Stock &amp; Billing</h2>
            <p className="text-[14px] text-[#551F3A]/85 leading-relaxed">
              Track daily purchase inwarding, monitor stock balances and wastage adjustments, and
              accept Cash, UPI QR, or Card at checkout.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Counter Proof + Compact CTA */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-7/12">
            <ImageMaskReveal direction="left">
              <div className="rounded-xl overflow-hidden border border-[#E9B1C8]">
                <img
                  src="/images/a2z/real/pos-terminal.jpeg"
                  alt="Fresh Produce Counter Billing Interface"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
          </div>
          <ScrollReveal variant="right" className="lg:w-5/12 space-y-4">
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024]">
              Keep Produce Queues Moving Smoothly
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              Book a walkthrough of weight-based billing, daily rate updates, and receipt printing
              for your fresh produce counter.
            </p>
            <button
              type="button"
              onClick={onOpenDownload}
              className="neon-cta-hover px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] cursor-pointer"
            >
              Request a Demo
            </button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
