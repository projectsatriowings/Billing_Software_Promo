"use client";

import Link from "next/link";
import { Monitor, Database, Printer, FileSpreadsheet, Shield } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";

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
  return (
    <PageShell>
      {(openDownload) => (
        <>
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
                <Link href="/" className="hover:underline font-medium">
                  Home
                </Link>
                <span>&rsaquo;</span>
                <span className="font-semibold text-[#371024]">Windows Desktop</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9B1C8]/35 border border-[#CC8BA6] text-[#723351] text-[13px] font-semibold">
                    <Monitor className="w-4 h-4" />
                    <span>Dedicated Windows Counter App</span>
                  </span>
                  <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15]">
                    GST Billing &amp; POS Software for Windows Desktop
                  </h1>
                  <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                    Run Atriowings Billing Software on your counter PC with fast barcode scanning,
                    silent 58mm/80mm thermal printing, A4/A5 invoices, and real-time synchronization
                    across every store counter.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openDownload()}
                      className="px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.28)] transition-colors cursor-pointer"
                    >
                      Request a Demo
                    </button>
                    <Link
                      href="/#features"
                      className="px-6 py-3.5 rounded-xl border border-[#904C6B] text-[#723351] font-semibold text-[15px] hover:bg-[#E9B1C8]/20 transition-colors"
                    >
                      Explore Features
                    </Link>
                  </div>

                  <div className="flex flex-wrap gap-6 pt-3 text-[13px] font-semibold text-[#723351]">
                    <span>✓ Silent Thermal Printing</span>
                    <span>✓ Live Multi-Branch Sync</span>
                    <span>✓ WhatsApp PDF Sharing</span>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center">
                  <div className="group w-full max-w-[580px] rounded-2xl overflow-hidden shadow-[0_16px_40px_-10px_rgba(55,16,36,0.2)] hover:-translate-y-1 transition-all duration-300 ease-out">
                    <img
                      src="/images/a2z/real/desktop-app.jpeg"
                      alt="Atriowings Billing Software Windows Desktop Application"
                      className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-white py-14 md:py-20 border-t border-[#E9B1C8]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[720px] mx-auto mb-12 space-y-2">
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
                  Built for High-Speed Counter &amp; Back-Office Billing
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Everything grocery stores, retail shops, textile showrooms, and wholesalers need
                  on a Windows counter PC.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {DESKTOP_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-[#E9B1C8]/15 border border-[#CC8BA6]/70 rounded-2xl p-6 flex items-start gap-4"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#904C6B] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-[17px] font-bold text-[#371024] mb-1">{item.title}</h3>
                        <p className="text-[14px] text-[#551F3A]/80 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}
    </PageShell>
  );
}
