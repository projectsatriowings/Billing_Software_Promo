"use client";

import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  Receipt,
  FileSpreadsheet,
  ArrowRight,
  Database,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { GlassSurface } from "@/components/sites/a2z/motion/GlassSurface";
import { ImageMaskReveal } from "@/components/sites/a2z/motion/ImageMaskReveal";
import { ScrollReveal } from "@/components/sites/a2z/motion/ScrollReveal";

const VALUES = [
  {
    icon: Receipt,
    title: "GST & Non-GST Ready",
    desc: "Built for Indian retail stores, supermarkets, and textile businesses with integer-exact CGST, SGST, and IGST calculations.",
  },
  {
    icon: Database,
    title: "Live PostgreSQL Architecture",
    desc: "All billing counters, branches, and devices stay connected to a central PostgreSQL ledger with CLI backup and restore support.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access Control",
    desc: "Five configurable roles (Owner, Manager, Cashier, Accountant, Counter) with branch-scoped permissions and module toggles.",
  },
  {
    icon: FileSpreadsheet,
    title: "CA-Ready GST Reports",
    desc: "Built-in GSTR-1 (with 9B credit/debit notes), GSTR-2B ITC reconciliation, and GSTR-3B preparation.",
  },
];

export default function AboutUsPage() {
  return (
    <PageShell>
      {/* Breadcrumb + Editorial Hero */}
      <section className="w-full bg-gradient-to-b from-[#F9EEF3]/75 via-white to-white pt-8 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">About Us</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#E9B1C8]/80">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="animate-hero-up text-[34px] sm:text-[46px] font-extrabold text-[#371024] leading-[1.12] tracking-[-0.025em]" style={{ animationDelay: "0ms" }}>
                Built for <span className="text-[#904C6B]">Retailers.</span>
                <br />
                Built for <span className="text-[#904C6B]">Growing Stores.</span>
              </h1>
              <p className="animate-hero-up text-[15.5px] sm:text-[17px] text-[#551F3A]/85 leading-[1.7] max-w-[650px]" style={{ animationDelay: "100ms" }}>
                Atriowings Billing Software helps retail shops, supermarkets, textile showrooms, and
                wholesalers manage GST &amp; non-GST billing, inventory, size/colour variants, and
                shift reconciliation in one unified platform.
              </p>
            </div>

            {/* Typography-Led Specifications Strip (No Stat Cards) */}
            <div className="lg:col-span-5 grid grid-cols-3 divide-x divide-[#E9B1C8] border-t lg:border-t-0 pt-6 lg:pt-0">
              <div className="pr-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#904C6B]">
                  Print Formats
                </div>
                <div className="text-[24px] sm:text-[28px] font-extrabold text-[#371024] mt-1">
                  4 Formats
                </div>
                <div className="text-[12px] text-[#551F3A]/80 mt-0.5">
                  58mm, 80mm, A4 &amp; A5 Bills
                </div>
              </div>
              <div className="px-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#904C6B]">
                  Access Control
                </div>
                <div className="text-[24px] sm:text-[28px] font-extrabold text-[#371024] mt-1">
                  5 Roles
                </div>
                <div className="text-[12px] text-[#551F3A]/80 mt-0.5">
                  Owner to Counter Access Control
                </div>
              </div>
              <div className="pl-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#904C6B]">
                  Bill &amp; Share In
                </div>
                <div className="text-[24px] sm:text-[28px] font-extrabold text-[#371024] mt-1">
                  3 Languages
                </div>
                <div className="text-[12px] text-[#551F3A]/80 mt-0.5">
                  English, Tamil &amp; Hindi
                </div>
              </div>
            </div>
          </div>

          {/* Product Visuals Gallery Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-center">
            <div className="lg:col-span-6 space-y-2.5">
              <ImageMaskReveal direction="up">
                <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/75 shadow-[0_20px_50px_-14px_rgba(55,16,36,0.2)]">
                  <img
                    src="/images/a2z/real/pos-terminal.jpeg"
                    alt="Atriowings Billing Software POS Terminal"
                    className="w-full h-auto block object-cover object-top"
                  />
                </div>
              </ImageMaskReveal>
              <div className="flex items-center justify-between text-[13px] pt-1">
                <span className="font-bold text-[#371024]">Counter POS</span>
                <span className="text-[#551F3A]/80">
                  Fast barcode checkout &amp; split Cash/UPI/Card payments
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-2.5">
              <ImageMaskReveal direction="inset" delayMs={80}>
                <div className="rounded-xl overflow-hidden border border-[#CC8BA6]/75 shadow-[0_18px_40px_-14px_rgba(55,16,36,0.16)]">
                  <img
                    src="/images/a2z/real/gst-overview.jpeg"
                    alt="Atriowings Billing Software GST Compliance Overview"
                    className="w-full h-auto block object-cover object-top"
                  />
                </div>
              </ImageMaskReveal>
              <div className="flex items-center justify-between text-[13px] pt-1">
                <span className="font-bold text-[#371024]">GST Compliance</span>
                <span className="text-[#551F3A]/80">GSTR-1, GSTR-2B ITC &amp; GSTR-3B</span>
              </div>
            </div>

            <ScrollReveal variant="scale" delayMs={140} className="lg:col-span-2 space-y-2.5 flex flex-col items-center">
              <div className="rounded-xl overflow-hidden border border-[#E9B1C8] bg-[#FDF8FA] p-2">
                <img
                  src="/images/a2z/real/mobile-scanner.jpeg"
                  alt="Atriowings Billing Software Mobile App and Scanner"
                  className="h-[200px] w-auto object-contain rounded-lg"
                />
              </div>
              <div className="text-center text-[12.5px] font-bold text-[#723351]">
                Paise-Exact. Auditable.
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Architecture — Dark Editorial Band with Dark Glassmorphism */}
      <section className="w-full bg-[#371024] text-white py-16 md:py-20 border-y border-[#723351]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="glass">
            <GlassSurface variant="dark" neonEdge className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x md:divide-[#723351]">
          <div className="md:pr-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              <Sparkles className="w-4 h-4" /> Our Mission
            </span>
            <h2 className="text-[24px] sm:text-[26px] font-extrabold text-white leading-snug">
              Making Daily Billing &amp; Stock Control Effortless
            </h2>
            <p className="text-[15px] text-[#E9B1C8]/90 leading-[1.7]">
              Store owners should spend time serving customers and growing margins, not fixing
              spreadsheet errors. Atriowings Billing Software brings POS checkout, barcode
              inventory, supplier inwarding, and GST compliance into one clear workflow.
            </p>
          </div>

          <div className="md:pl-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              <ShieldCheck className="w-4 h-4" /> Our Architecture
            </span>
            <h2 className="text-[24px] sm:text-[26px] font-extrabold text-white leading-snug">
              Built for Single Counters &amp; Multi-Branch Chains
            </h2>
            <p className="text-[15px] text-[#E9B1C8]/90 leading-[1.7]">
              From a single retail counter to a multi-branch textile showroom or supermarket, our
              central PostgreSQL platform keeps Web, Windows Desktop, and Android Mobile counters
              synchronized with strict role-based permissions.
            </p>
          </div>
        </GlassSurface>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values — Editorial Directory Rows (No Cards) */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="editorial" className="max-w-[700px] mb-10 space-y-2">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#371024] leading-tight">
              Why Stores Choose Atriowings Billing Software
            </h2>
            <p className="text-[15.5px] text-[#551F3A]/85">
              Engineered around real retail, supermarket, textile, and wholesale counter workflows.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#E9B1C8]/80">
            {VALUES.map((v, idx) => {
              const Icon = v.icon;
              return (
                <ScrollReveal
                  key={v.title}
                  variant="stagger"
                  delayMs={idx * 70}
                  className="flex items-start gap-4 py-7 border-b border-[#E9B1C8]/80"
                >
                  <Icon className="w-5.5 h-5.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <h3 className="text-[17.5px] font-bold text-[#371024]">{v.title}</h3>
                    <p className="text-[14px] text-[#551F3A]/85 leading-[1.65]">{v.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-12">
            <Link
              href="/pricing"
              className="neon-cta-hover inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.24)]"
            >
              <span>Explore Plans &amp; Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
