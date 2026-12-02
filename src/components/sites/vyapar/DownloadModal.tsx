"use client";

import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";

interface DownloadModalProps {
  initialPhone?: string;
  onClose: () => void;
}

export function DownloadModal({ initialPhone = "", onClose }: DownloadModalProps) {
  const [phone, setPhone] = useState(initialPhone);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#e8e8e8]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 p-1.5 rounded-full text-[#6b7280] hover:bg-[#f4f4f5] hover:text-[#111111] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <h2 className="text-[22px] font-bold text-[#111111] mb-2 pr-6">
              Enter Phone Number to Download
            </h2>
            <p className="text-[14px] text-[#666666] mb-5">
              Start your free trial of Vyapar GST Billing Software on Mobile or Desktop.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex items-center border border-[#d1d5db] rounded-xl overflow-hidden focus-within:border-[#ed1a3b] focus-within:ring-2 focus-within:ring-[#ed1a3b]/20">
                <span className="px-3.5 py-3 bg-[#f9fafb] text-[#111827] text-[14px] font-semibold border-r border-[#e5e7eb]">
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full px-3.5 py-3 text-[14.5px] outline-none text-[#111111]"
                />
              </div>
              {error && <p className="text-[12.5px] text-[#ed1a3b] font-medium">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#ed1a3b] hover:bg-[#c41530] text-white font-semibold text-[15px] transition-colors cursor-pointer"
              >
                Download Vyapar Now
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#e5e7eb] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/sites/vyapar/images/QR-code.webp"
                  alt="Scan QR to download Vyapar"
                  width={68}
                  height={68}
                  className="w-[68px] h-[68px] rounded-lg border border-[#e5e7eb] p-1"
                />
                <div className="text-[12.5px] text-[#4b5563]">
                  <p className="font-semibold text-[#111827]">Scan QR Code</p>
                  <p>to install Vyapar App</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://play.google.com/store/apps/details?id=in.android.vyapar"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/sites/vyapar/images/Google_Play.webp"
                    alt="Get it on Google Play"
                    className="h-9 w-auto"
                  />
                </a>
                <a
                  href="https://apps.apple.com/in/app/vyapar-billing-invoice-app/id6478382307"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/sites/vyapar/images/App_Store.webp"
                    alt="Download on the App Store"
                    className="h-9 w-auto"
                  />
                </a>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#16a34a] mx-auto" />
            <h2 className="text-[22px] font-bold text-[#111111]">
              Thank you for downloading Vyapar App
            </h2>
            <p className="text-[14px] text-[#666666]">
              Download link has been prepared for <strong>+91 {phone}</strong>. You can also get the app directly below:
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <a
                href="https://vyaparapp.in/desktop-download"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#ed1a3b] hover:bg-[#c41530] text-white text-[14px] font-semibold transition-colors"
              >
                Download for Windows
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=in.android.vyapar"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl border border-[#d1d5db] text-[#111827] text-[14px] font-semibold hover:bg-[#f9fafb] transition-colors"
              >
                Google Play
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
