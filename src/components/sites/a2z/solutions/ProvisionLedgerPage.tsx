"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DigitalLedgerSvg } from "./DigitalLedgerSvg";
import { ImageMaskReveal } from "../motion/ImageMaskReveal";
import { ScrollReveal } from "../motion/ScrollReveal";

interface IndustryPageProps {
  onOpenDownload: () => void;
}

export function ProvisionLedgerPage({ onOpenDownload }: IndustryPageProps) {
  return (
    <>
      {/* 1. Ledger-Style Hero + Live Digital Shop Ledger Animation */}
      <section className="w-full bg-white pt-8 pb-14 md:pb-20 border-b border-[#E9B1C8]/80">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:underline font-semibold text-[#904C6B]">Home</Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">Industry Solutions</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Provision &amp; General Store</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-6 border-b border-[#E9B1C8]">
            <div className="lg:col-span-8 space-y-3">
              <span className="animate-hero-up inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]" style={{ animationDelay: "0ms" }}>
                The Digital Shop Ledger
              </span>
              <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.02em]" style={{ animationDelay: "80ms" }}>
                Counter Billing &amp; Digital Credit Ledger for Provision Stores
              </h1>
              <p className="animate-hero-up text-[15.5px] text-[#551F3A]/85 leading-[1.7] max-w-[640px]" style={{ animationDelay: "160ms" }}>
                Bill loose goods in kg and grams alongside packed FMCG items while keeping every
                customer credit balance, purchase history, and supplier payable accurate.
              </p>
            </div>
            <div className="animate-hero-up lg:col-span-4 flex flex-wrap lg:justify-end gap-3" style={{ animationDelay: "220ms" }}>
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

          <DigitalLedgerSvg />
        </div>
      </section>

      {/* 2. Customer Credit Ledger & Supplier Records Table-Style Editorial */}
      <section className="w-full bg-[#F9EEF3]/55 py-14 md:py-20 border-b border-[#E9B1C8]/80">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
            Structured Records for Every Counter Transaction
          </h2>

          <div className="divide-y divide-[#CC8BA6]/65 border-y border-[#CC8BA6]/65">
            {[
              {
                col1: "Fast Counter Billing",
                col2: "Scan packed FMCG barcodes or enter loose provision weights in kg and grams with instant GST or non-GST totals.",
              },
              {
                col1: "Customer Credit Ledger",
                col2: "Track regular customer credit accounts, advance balances, and payment settlements linked to their purchase history.",
              },
              {
                col1: "Supplier Records & Payables",
                col2: "Log vendor purchase bills, track pending supplier balances, and record cash or bank payment vouchers cleanly.",
              },
              {
                col1: "Inventory & Payment Tracking",
                col2: "Monitor live shelf stock, spot low-stock staples early, and reconcile Cash, UPI QR, and Card collections at day closing.",
              },
            ].map((row, idx) => (
              <ScrollReveal key={row.col1} variant="left" delayMs={idx * 65} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 items-baseline">
                <h3 className="md:col-span-4 text-[18px] font-bold text-[#371024]">{row.col1}</h3>
                <p className="md:col-span-8 text-[14.5px] text-[#551F3A]/85 leading-relaxed">{row.col2}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Real Counter Proof + CTA */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <ImageMaskReveal direction="up">
              <div className="rounded-xl overflow-hidden border border-[#E9B1C8]">
                <img
                  src="/images/a2z/real/pos-terminal.jpeg"
                  alt="Atriowings Provision Store Counter POS Billing"
                  loading="lazy"
                  className="w-full h-auto block object-cover object-top"
                />
              </div>
            </ImageMaskReveal>
          </div>
          <ScrollReveal variant="right" className="lg:col-span-5 space-y-4">
            <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024]">
              Replace Paper Registers with Clean Digital Billing
            </h2>
            <p className="text-[14.5px] text-[#551F3A]/85 leading-relaxed">
              See how Atriowings Billing Software simplifies daily counter billing, customer
              balances, and vendor payments for provision stores.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenDownload}
                className="neon-cta-hover px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] cursor-pointer"
              >
                Request a Demo
              </button>
              <Link
                href="/solutions/retail"
                className="px-5 py-3 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[14.5px] hover:bg-[#F9EEF3]"
              >
                Explore Retail POS
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
