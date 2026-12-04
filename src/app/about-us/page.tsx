"use client";

import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  Layers,
  Receipt,
  FileSpreadsheet,
  ArrowRight,
  Database,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";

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
      {/* Breadcrumb + Hero */}
      <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">About Us</span>
          </div>

          <div className="text-center max-w-[780px] mx-auto space-y-4 mb-12">
            <h1 className="text-[34px] sm:text-[46px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              Built for <span className="text-[#904C6B]">Retailers.</span>
              <br />
              Built for <span className="text-[#904C6B]">Growing Stores.</span>
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-[#551F3A]/85 leading-relaxed">
              Atriowings Billing Software helps retail shops, supermarkets, textile showrooms, and
              wholesalers manage GST &amp; non-GST billing, inventory, size/colour variants, and
              shift reconciliation in one unified platform.
            </p>
          </div>

          {/* Bento Grid using genuine Atriowings Billing Software screenshots & verified specs */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Col 1: Core Architecture Card */}
            <div className="md:col-span-3 flex flex-col justify-end">
              <div className="rounded-3xl bg-gradient-to-br from-[#904C6B] to-[#551F3A] text-white p-7 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col justify-between min-h-[260px]">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                  <Layers className="w-6 h-6 text-[#E9B1C8]" />
                </div>
                <div className="space-y-1.5 mt-8">
                  <div className="text-[13px] font-medium text-[#E9B1C8]">Print Formats</div>
                  <div className="text-[34px] font-extrabold leading-none">4 Formats</div>
                  <div className="text-[14px] text-white/90">58mm, 80mm, A4 &amp; A5 Bills</div>
                </div>
              </div>
            </div>

            {/* Col 2: POS Terminal + Security */}
            <div className="md:col-span-3 flex flex-col gap-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#CC8BA6] bg-[#371024] min-h-[230px] flex-1">
                <img
                  src="/images/a2z/real/pos-terminal.jpeg"
                  alt="Atriowings Billing Software POS Terminal"
                  className="w-full h-full object-cover object-top opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#371024]/90 via-[#371024]/25 to-[#371024]/45 p-5 flex flex-col justify-between">
                  <span className="inline-block self-start px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-[12px] font-semibold">
                    Counter POS
                  </span>
                  <p className="text-white text-[13.5px] font-medium">
                    Fast barcode checkout &amp; split Cash/UPI/Card payments
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#723351] text-white p-6 flex items-center justify-between gap-4 shadow-md">
                <div>
                  <div className="text-[18px] font-bold leading-snug">Paise-Exact.</div>
                  <div className="text-[18px] font-bold leading-snug text-[#E9B1C8]">Auditable.</div>
                </div>
                <ShieldCheck className="w-10 h-10 text-[#E9B1C8] shrink-0" />
              </div>
            </div>

            {/* Col 3: Tax Engine + Mobile Scanner */}
            <div className="md:col-span-3 flex flex-col gap-5">
              <div className="rounded-3xl bg-[#E9B1C8]/45 border border-[#CC8BA6] p-6 text-[#371024] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[30px] font-extrabold text-[#371024]">5 Roles</span>
                  <ShieldCheck className="w-7 h-7 text-[#723351]" />
                </div>
                <div className="text-[14px] font-semibold text-[#551F3A]">
                  Owner to Counter Access Control
                </div>
              </div>

              <div className="rounded-3xl bg-white border border-[#E9B1C8] p-4 flex-1 flex flex-col items-center justify-center shadow-xs overflow-hidden">
                <img
                  src="/images/a2z/real/mobile-scanner.jpeg"
                  alt="Atriowings Billing Software Mobile App and Scanner"
                  className="h-[180px] w-auto object-contain rounded-xl"
                />
              </div>
            </div>

            {/* Col 4: GST Overview + Multi-Language */}
            <div className="md:col-span-3 flex flex-col gap-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#CC8BA6] bg-[#371024] min-h-[190px]">
                <img
                  src="/images/a2z/real/gst-overview.jpeg"
                  alt="Atriowings Billing Software GST Compliance Overview"
                  className="w-full h-full object-cover object-top opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#371024]/90 via-[#371024]/25 to-[#371024]/45 p-5 flex flex-col justify-between">
                  <span className="inline-block self-start px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-[12px] font-semibold">
                    GST Compliance
                  </span>
                  <p className="text-white text-[13px] font-medium">
                    GSTR-1, GSTR-2B ITC &amp; GSTR-3B
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#371024] text-white p-6 flex-1 flex flex-col justify-between shadow-lg">
                <Sparkles className="w-7 h-7 text-[#E9B1C8]" />
                <div className="mt-4">
                  <div className="text-[14px] text-[#E9B1C8] font-medium">Bill &amp; Share In</div>
                  <div className="text-[24px] font-extrabold mt-0.5">3 Languages</div>
                  <div className="text-[12.5px] text-white/80 mt-1">English, Tamil &amp; Hindi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#E9B1C8]/20 border border-[#CC8BA6] p-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-[#723351]">
              <Sparkles className="w-4 h-4" /> Our Mission
            </span>
            <h2 className="text-[24px] font-extrabold text-[#371024]">
              Making Daily Billing &amp; Stock Control Effortless
            </h2>
            <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">
              Store owners should spend time serving customers and growing margins, not fixing
              spreadsheet errors. Atriowings Billing Software brings POS checkout, barcode
              inventory, supplier inwarding, and GST compliance into one clear workflow.
            </p>
          </div>

          <div className="rounded-3xl bg-[#551F3A] text-white p-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              <ShieldCheck className="w-4 h-4" /> Our Architecture
            </span>
            <h2 className="text-[24px] font-extrabold">
              Built for Single Counters &amp; Multi-Branch Chains
            </h2>
            <p className="text-[15px] text-[#E9B1C8]/90 leading-relaxed">
              From a single retail counter to a multi-branch textile showroom or supermarket, our
              central PostgreSQL platform keeps Web, Windows Desktop, and Android Mobile counters
              synchronized with strict role-based permissions.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-20 border-t border-[#E9B1C8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[700px] mx-auto mb-12 space-y-2">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
              Why Stores Choose Atriowings Billing Software
            </h2>
            <p className="text-[15px] text-[#551F3A]/85">
              Engineered around real retail, supermarket, textile, and wholesale counter workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-xs hover:border-[#904C6B] transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-[17px] font-bold text-[#371024] mb-2">{v.title}</h3>
                  <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] transition-colors"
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
