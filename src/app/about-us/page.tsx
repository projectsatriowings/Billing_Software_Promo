"use client";

import Link from "next/link";
import { ShieldCheck, Sparkles, MapPin, Users, Award, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/sites/vyapar/PageShell";

const VALUES = [
  {
    icon: "/sites/vyapar/images/vyh-ic-gst-ready-billing.webp",
    title: "Built for Bharat",
    desc: "Designed from the ground up for Indian MSMEs, kirana stores, wholesalers, and manufacturers across metros and tier-2/3 towns.",
  },
  {
    icon: "/sites/vyapar/images/vyh-ic-work-without-internet.webp",
    title: "Offline-First Reliability",
    desc: "Business never stops when the internet drops. Create invoices, track stock, and record payments offline with automatic cloud sync.",
  },
  {
    icon: "/sites/vyapar/images/vyh-ic-secure-ssl-data-protection.webp",
    title: "Bank-Grade Data Security",
    desc: "End-to-end encrypted backups, auto-sync across devices, and role-based staff permissions keep your business data safe.",
  },
  {
    icon: "/sites/vyapar/images/vyh-ic-trusted-by-icai-professionals.webp",
    title: "CA & Tax Ready",
    desc: "Accurate GSTR-1, GSTR-2, GSTR-3B, e-Invoicing, and e-Way bills trusted by Chartered Accountants and tax professionals.",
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
              Built for <span className="text-[#904C6B]">Businesses.</span>
              <br />
              Built for <span className="text-[#904C6B]">Bharat.</span>
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-[#551F3A]/85 leading-relaxed">
              Vyapar simplifies business for millions of Indian MSMEs through easy-to-use digital
              solutions for GST billing, accounting, inventory, and payments, which save time and
              let them focus on growing their businesses efficiently.
            </p>
          </div>

          {/* Bento Grid inspired by Vyapar About Us */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Col 1: 1.5 Cr+ Card */}
            <div className="md:col-span-3 flex flex-col justify-end">
              <div className="rounded-3xl bg-gradient-to-br from-[#904C6B] to-[#551F3A] text-white p-7 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col justify-between min-h-[260px]">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#E9B1C8]" />
                </div>
                <div className="space-y-1.5 mt-8">
                  <div className="text-[13px] font-medium text-[#E9B1C8]">Trusted By</div>
                  <div className="text-[36px] font-extrabold leading-none">1.5 Cr+</div>
                  <div className="text-[14px] text-white/90">Businesses all over India</div>
                </div>
              </div>
            </div>

            {/* Col 2: Retailer + Secure */}
            <div className="md:col-span-3 flex flex-col gap-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#CC8BA6] bg-[#371024] min-h-[230px] flex-1">
                <img
                  src="/sites/vyapar/images/vyh-img-retailers-and-kirana-stores-scaled.webp"
                  alt="Retailer using Vyapar"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#371024]/85 via-transparent to-[#371024]/40 p-5 flex flex-col justify-between">
                  <span className="inline-block self-start px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-[12px] font-semibold">
                    Retailer
                  </span>
                  <p className="text-white text-[13.5px] font-medium">
                    Fast POS &amp; Kirana billing in seconds
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#723351] text-white p-6 flex items-center justify-between gap-4 shadow-md">
                <div>
                  <div className="text-[18px] font-bold leading-snug">Secure.</div>
                  <div className="text-[18px] font-bold leading-snug text-[#E9B1C8]">Reliable.</div>
                </div>
                <ShieldCheck className="w-10 h-10 text-[#E9B1C8] shrink-0" />
              </div>
            </div>

            {/* Col 3: 4.8+ Rating + Mobile App */}
            <div className="md:col-span-3 flex flex-col gap-5">
              <div className="rounded-3xl bg-[#E9B1C8]/45 border border-[#CC8BA6] p-6 text-[#371024] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[34px] font-extrabold text-[#371024]">4.8+</span>
                  <Award className="w-7 h-7 text-[#723351]" />
                </div>
                <div className="text-[14px] font-semibold text-[#551F3A]">Ratings on Playstore</div>
              </div>

              <div className="rounded-3xl bg-white border border-[#E9B1C8] p-5 flex-1 flex flex-col items-center justify-center shadow-xs">
                <img
                  src="/sites/vyapar/images/Phone-Screen-without-buttons-1-867x1024.webp"
                  alt="Vyapar Mobile App"
                  className="h-[170px] w-auto object-contain"
                />
              </div>
            </div>

            {/* Col 4: Small Business + 100+ Cities */}
            <div className="md:col-span-3 flex flex-col gap-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#CC8BA6] bg-[#371024] min-h-[190px]">
                <img
                  src="/sites/vyapar/images/vyh-img-accurate-gst-billing-and-invoicing.webp"
                  alt="Small Business Owner"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#371024]/85 via-transparent to-[#371024]/40 p-5 flex flex-col justify-between">
                  <span className="inline-block self-start px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-[12px] font-semibold">
                    Small Business
                  </span>
                  <p className="text-white text-[13px] font-medium">
                    Simplify Everyday Business
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#371024] text-white p-6 flex-1 flex flex-col justify-between shadow-lg">
                <MapPin className="w-7 h-7 text-[#E9B1C8]" />
                <div className="mt-4">
                  <div className="text-[14px] text-[#E9B1C8] font-medium">Powering Businesses in</div>
                  <div className="text-[26px] font-extrabold mt-0.5">100+ Cities</div>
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
              Empowering Every Indian Business to Go Digital
            </h2>
            <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">
              We believe small business owners should spend time growing their business, not
              struggling with spreadsheets or complex accounting tools. Vyapar puts GST billing,
              inventory control, and payment tracking into everyone&apos;s hands.
            </p>
          </div>

          <div className="rounded-3xl bg-[#551F3A] text-white p-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              <ShieldCheck className="w-4 h-4" /> Our Vision
            </span>
            <h2 className="text-[24px] font-extrabold">
              The Operating System for Small Businesses in Bharat
            </h2>
            <p className="text-[15px] text-[#E9B1C8]/90 leading-relaxed">
              From a single-shop retailer to a multi-branch distributor, our vision is to make
              compliant billing, real-time inventory, and digital payments effortless across 9+
              Indian languages.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-20 border-t border-[#E9B1C8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-[700px] mx-auto mb-12 space-y-2">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
              Why 1.5 Cr+ Businesses Trust Vyapar
            </h2>
            <p className="text-[15px] text-[#551F3A]/85">
              Built with deep understanding of Indian retail, wholesale, and service workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white border border-[#E9B1C8] rounded-2xl p-6 shadow-xs hover:border-[#904C6B] transition-colors"
              >
                <img src={v.icon} alt={v.title} className="w-12 h-12 object-contain mb-4" />
                <h3 className="text-[17px] font-bold text-[#371024] mb-2">{v.title}</h3>
                <p className="text-[13.5px] text-[#551F3A]/80 leading-relaxed">{v.desc}</p>
              </div>
            ))}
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
