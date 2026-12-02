"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "./data";

interface A2ZHeaderProps {
  onOpenDownload: (initialPhone?: string) => void;
}

export function A2ZHeader({ onOpenDownload }: A2ZHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E9B1C8] shadow-[0_2px_10px_rgba(55,16,36,0.06)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 h-[70px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="A2Z Billing">
          <span className="w-9 h-9 rounded-xl bg-[#904C6B] text-white flex items-center justify-center shadow-xs shrink-0">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </span>
          <span className="text-[18px] font-extrabold tracking-tight text-[#371024]">
            A2Z <span className="text-[#904C6B]">Billing</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-[14.5px] font-medium text-[#551F3A]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#904C6B] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#904C6B] text-white font-semibold hover:bg-[#723351] transition-colors cursor-pointer"
          >
            <span>Request Demo</span>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="px-3.5 py-1.5 rounded-lg bg-[#904C6B] hover:bg-[#723351] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Request Demo
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-[#CC8BA6] text-[#551F3A] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E9B1C8] px-4 py-4 max-h-[80vh] overflow-y-auto shadow-lg">
          <div className="flex flex-col gap-1.5 text-[15px] font-medium text-[#551F3A]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDownload();
              }}
              className="mt-2 py-2.5 px-4 rounded-lg bg-[#904C6B] hover:bg-[#723351] text-white text-center font-semibold cursor-pointer"
            >
              Request Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
