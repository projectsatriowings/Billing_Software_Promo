"use client";

import { useState } from "react";
import Link from "next/link";
import { Monitor, CheckCircle2, WifiOff, Printer, FileSpreadsheet, Shield } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";

const DESKTOP_HIGHLIGHTS = [
  {
    icon: WifiOff,
    title: "Works Offline & Syncs Automatically",
    desc: "Generate GST bills even without internet. All changes sync to your mobile and cloud backup as soon as you reconnect.",
  },
  {
    icon: Printer,
    title: "Thermal, A4 & Custom Invoice Formats",
    desc: "Supports 2-inch & 3-inch thermal printers, laser/inkjet A4 & A5 sheets, and 12+ customizable invoice themes.",
  },
  {
    icon: FileSpreadsheet,
    title: "1-Click GSTR-1, GSTR-2 & GSTR-3B",
    desc: "Export error-free JSON and Excel reports ready for the GST portal or your Chartered Accountant.",
  },
  {
    icon: Shield,
    title: "Auto-Backup & Multi-User Access",
    desc: "Schedule automatic Google Drive or local backups and assign role-based permissions to your billing staff.",
  },
];

export default function DesktopPage() {
  const [downloaded, setDownloaded] = useState(false);

  return (
    <PageShell>
      <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Desktop</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9B1C8]/35 border border-[#CC8BA6] text-[#723351] text-[13px] font-semibold">
                <Monitor className="w-4 h-4" />
                <span>Windows 10 / 11 &amp; Desktop Billing</span>
              </span>
              <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15]">
                Best GST Billing &amp; Accounting Software for PC
              </h1>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                Fast keyboard-driven billing, barcode scanning, thermal printing, and complete
                inventory &amp; accounting on your Windows PC or laptop — synced live with your
                Vyapar mobile app.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDownloaded(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.28)] transition-colors cursor-pointer"
                >
                  Download for Windows (Free Trial)
                </button>
                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-xl border border-[#904C6B] text-[#723351] font-semibold text-[15px] hover:bg-[#E9B1C8]/20 transition-colors"
                >
                  View Desktop Plans
                </Link>
              </div>

              {downloaded && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#E9B1C8]/30 border border-[#CC8BA6] text-[#371024] text-[13.5px] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#723351] shrink-0" />
                  <span>
                    Vyapar Desktop Installer (v24.x for Windows 64-bit) is ready! Install and sign
                    in with your mobile number to sync your business data.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-6 pt-3 text-[13px] font-semibold text-[#723351]">
                <span>✓ 7-Day Free Desktop Trial</span>
                <span>✓ Works 100% Offline</span>
                <span>✓ Free Data Migration</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="group relative w-full max-w-[580px] rounded-3xl p-3 sm:p-4 bg-gradient-to-br from-[#280919] via-[#551F3A] to-[#904C6B] shadow-[0_22px_48px_-14px_rgba(55,16,36,0.38)] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-14 w-44 h-44 rounded-full bg-[#E9B1C8]/25 blur-3xl"
                />
                <div className="relative rounded-2xl overflow-hidden bg-white ring-1 ring-white/25 shadow-[0_16px_38px_-10px_rgba(15,3,9,0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <img
                    src="/images/a2z/real/desktop-app.jpeg"
                    alt="A2Z Billing Windows Desktop Application"
                    className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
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
              Everything retailers, wholesalers, and distributors need on a desktop screen.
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
    </PageShell>
  );
}
