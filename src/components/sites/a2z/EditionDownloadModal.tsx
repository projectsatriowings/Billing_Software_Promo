"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Download, Shirt, ShoppingCart, Store, UtensilsCrossed, X } from "lucide-react";

export interface EditionDownloadModalProps {
  onClose: () => void;
  onRequestDemo?: () => void;
  planLabel?: string;
}

const EDITIONS = [
  {
    id: "retail",
    title: "Retail Stores",
    subtitle: "Counter POS, GST billing, split Cash/UPI/Card, credit & stock ledgers",
    fileLabel: "Atriowings-Retail-Setup.exe",
    href: "/api/download?edition=retail",
    icon: Store,
  },
  {
    id: "supermarket",
    title: "Grocery & Supermarkets",
    subtitle: "Barcode billing, BOGO & festive offers, weighing scales & multi-branch sync",
    fileLabel: "Atriowings-Retail-Setup.exe",
    href: "/api/download?edition=supermarket",
    icon: ShoppingCart,
  },
  {
    id: "textile",
    title: "Textile & Apparel",
    subtitle: "Size/colour variants, metre inwarding, tailoring orders & B2B wholesale",
    fileLabel: "Atriowings-Textile-Setup.exe",
    href: "/api/download?edition=textile",
    icon: Shirt,
  },
  {
    id: "restaurant",
    title: "Restaurant & Cafe",
    subtitle: "QR table ordering, live Kitchen Display (KDS), KOT, takeaway tokens & GST bills",
    fileLabel: "Atriowings-Restaurant-Setup.exe",
    href: "/api/download?edition=restaurant",
    icon: UtensilsCrossed,
  },
] as const;

export function EditionDownloadModal({
  onClose,
  onRequestDemo,
  planLabel,
}: EditionDownloadModalProps) {
  const [startedTitle, setStartedTitle] = useState<string | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#371024]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edition-download-title"
    >
      <div
        className="relative w-full max-w-[540px] bg-white border border-[#CC8BA6] rounded-3xl shadow-[0_24px_60px_-14px_rgba(55,16,36,0.38)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#371024] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#E9B1C8]">
              {planLabel ? `${planLabel} · 7-Day Free Trial` : "Windows Desktop Installer (.exe)"}
            </span>
            <h2 id="edition-download-title" className="text-[20px] sm:text-[22px] font-extrabold leading-tight">
              Select Your Business Edition to Download
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="p-2 rounded-lg bg-[#551F3A] hover:bg-[#723351] text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-3.5">
          <p className="text-[13.5px] text-[#551F3A]/85 leading-relaxed">
            Choose your store category below to start your Windows `.exe` download immediately:
          </p>

          <div className="space-y-2.5">
            {EDITIONS.map((item) => {
              const Icon = item.icon;
              const isStarted = startedTitle === item.title;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  download={item.fileLabel}
                  onClick={() => setStartedTitle(item.title)}
                  className={`group flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all duration-200 ${
                    isStarted
                      ? "border-[#904C6B] bg-[#F9EEF3]"
                      : "border-[#E9B1C8] bg-white hover:border-[#904C6B] hover:bg-[#F9EEF3]/60"
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#F9EEF3] text-[#904C6B] group-hover:bg-[#904C6B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[15px] font-bold text-[#371024] group-hover:text-[#723351] transition-colors">
                        {item.title}
                      </div>
                      <p className="text-[12.5px] text-[#551F3A]/80 leading-snug mt-0.5">
                        {item.subtitle}
                      </p>
                      <span className="inline-block text-[11px] font-semibold text-[#904C6B] mt-1">
                        {item.fileLabel}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#904C6B] group-hover:bg-[#723351] text-white text-[12.5px] font-semibold shrink-0 transition-colors">
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </span>
                </a>
              );
            })}
          </div>

          {startedTitle && (
            <div className="flex items-start gap-2.5 rounded-xl bg-[#F9EEF3] border border-[#CC8BA6] px-3.5 py-2.5 text-[13px] text-[#371024]">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Downloading installer for <strong>{startedTitle}</strong>. Check your browser
                downloads bar to run the `.exe` setup.
              </span>
            </div>
          )}

          {onRequestDemo && (
            <div className="pt-2 border-t border-[#E9B1C8]/70 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#551F3A]/85">
              <span>Want a guided walkthrough before installing?</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestDemo();
                }}
                className="font-bold text-[#904C6B] hover:text-[#723351] underline cursor-pointer"
              >
                Request a Demo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
