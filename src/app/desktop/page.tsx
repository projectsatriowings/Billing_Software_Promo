"use client";

import { useState } from "react";
import Link from "next/link";
import { Monitor, Database, Printer, FileSpreadsheet, Shield } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { EditionDownloadModal } from "@/components/sites/a2z/EditionDownloadModal";
import { ImageMaskReveal } from "@/components/sites/a2z/motion/ImageMaskReveal";
import { ParallaxLayer } from "@/components/sites/a2z/motion/ParallaxLayer";
import { ScrollReveal } from "@/components/sites/a2z/motion/ScrollReveal";

const DESKTOP_HIGHLIGHTS = [
  {
    icon: Database,
    title: "Live Multi-Counter & Branch Sync",
    desc: "Connected directly to your central store system so counter bills, stock counts, and inter-branch transfers stay up to date in real time.",
  },
  {
    icon: Printer,
    title: "Silent Thermal & A4/A5 Printing",
    desc: "One-click receipt printing on 58mm and 80mm thermal printers, A4, A5, and Wholesale A4 invoices, plus thermal barcode label printing.",
  },
  {
    icon: FileSpreadsheet,
    title: "Built-In GSTR-1, GSTR-2B & GSTR-3B",
    desc: "Prepare GSTR-1 sales registers with credit/debit notes, match GSTR-2B purchase ITC, and export GSTR-3B summaries for your CA.",
  },
  {
    icon: Shield,
    title: "Staff Permissions & WhatsApp PDF Share",
    desc: "Assign Owner, Manager, Cashier, Accountant, or Counter permissions, and share bill PDFs directly via WhatsApp from your Windows counter PC.",
  },
];

export default function DesktopPage() {
  const [editionModalOpen, setEditionModalOpen] = useState(false);

  return (
    <PageShell>
      {(openDownload) => (
        <>
          <section className="w-full bg-gradient-to-b from-[#F9EEF3]/75 via-white to-white pt-8 pb-14 md:pb-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
                <Link href="/" className="hover:underline font-medium">
                  Home
                </Link>
                <span>&rsaquo;</span>
                <span className="font-semibold text-[#371024]">Windows Desktop</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <span className="animate-hero-up inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#904C6B]" style={{ animationDelay: "0ms" }}>
                    <Monitor className="w-4 h-4" />
                    <span>Dedicated Windows Counter App</span>
                  </span>
                  <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.13] tracking-[-0.02em]" style={{ animationDelay: "80ms" }}>
                    GST Billing &amp; POS Software for Windows Desktop
                  </h1>
                  <p className="animate-hero-up text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]" style={{ animationDelay: "160ms" }}>
                    Run Atriowings Billing Software on your counter PC with fast barcode scanning,
                    silent 58mm/80mm thermal printing, A4/A5 invoices, and real-time synchronization
                    across every store counter.
                  </p>

                  <div className="animate-hero-up flex flex-wrap items-center gap-3 pt-2" style={{ animationDelay: "240ms" }}>
                    <button
                      type="button"
                      onClick={() => openDownload()}
                      className="neon-cta-hover px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] cursor-pointer"
                    >
                      Request a Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditionModalOpen(true)}
                      className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[15px] hover:bg-[#F9EEF3] transition-colors cursor-pointer"
                    >
                      Download Now
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 border-t border-[#E9B1C8]/80 text-[13px] font-semibold text-[#723351]">
                    <span>✓ Silent Thermal Printing</span>
                    <span>✓ Live Multi-Branch Sync</span>
                    <span>✓ WhatsApp PDF Sharing</span>
                  </div>
                </div>

                <div className="lg:col-span-7 flex justify-center">
                  <ParallaxLayer speed={14} className="w-full">
                    <ImageMaskReveal direction="inset" immediate={false}>
                      <div className="group w-full rounded-xl overflow-hidden border border-[#E9B1C8]/80 shadow-[0_24px_60px_-16px_rgba(55,16,36,0.22)]">
                        <img
                          src="/images/a2z/real/desktop-app.jpeg"
                          alt="Atriowings Billing Software Windows Desktop Application"
                          className="animate-hero-mask w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                        />
                      </div>
                    </ImageMaskReveal>
                  </ParallaxLayer>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-white py-16 md:py-24 border-t border-[#E9B1C8]/80">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <ScrollReveal variant="editorial" className="max-w-[720px] mb-10 space-y-2">
                <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#371024] leading-tight">
                  Built for High-Speed Counter &amp; Back-Office Billing
                </h2>
                <p className="text-[15.5px] text-[#551F3A]/85">
                  Everything grocery stores, retail shops, and textile showrooms need on a Windows
                  counter PC.
                </p>
              </ScrollReveal>

              {/* Clean Editorial Rows (No Cards) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#E9B1C8]/80">
                {DESKTOP_HIGHLIGHTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <ScrollReveal
                      key={item.title}
                      variant="stagger"
                      delayMs={idx * 70}
                      className="flex items-start gap-4 py-7 border-b border-[#E9B1C8]/80"
                    >
                      <Icon className="w-5.5 h-5.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1.5">
                        <h3 className="text-[17.5px] font-bold text-[#371024]">{item.title}</h3>
                        <p className="text-[14px] text-[#551F3A]/85 leading-[1.65]">{item.desc}</p>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </section>
          {editionModalOpen && (
            <EditionDownloadModal
              onClose={() => setEditionModalOpen(false)}
              onRequestDemo={() => openDownload()}
            />
          )}
        </>
      )}
    </PageShell>
  );
}
