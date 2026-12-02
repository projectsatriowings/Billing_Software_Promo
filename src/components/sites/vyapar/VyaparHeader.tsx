"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Smartphone, X } from "lucide-react";
import { SOLUTION_COLUMNS } from "./data";
import { ThemedIcon } from "./ThemedIcon";

interface VyaparHeaderProps {
  onOpenDownload: (initialPhone?: string) => void;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Platforms", href: "/#platforms" },
  { label: "Industries", href: "/#industries" },
];

export function VyaparHeader({ onOpenDownload }: VyaparHeaderProps) {
  const pathname = usePathname();
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSolutionOpen, setMobileSolutionOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSolutionOpen(false);
        setMobileMenuOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSolutionOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E9B1C8] shadow-[0_2px_10px_rgba(55,16,36,0.06)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-[70px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="A2Z Billing">
          <span className="w-9 h-9 rounded-xl bg-[#904C6B] text-white flex items-center justify-center shadow-xs shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </span>
          <span className="text-[18px] font-extrabold tracking-tight text-[#371024]">
            A2Z <span className="text-[#904C6B]">Billing</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-[14.5px] font-medium text-[#551F3A]" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="inline-flex items-center gap-1.5 text-[#551F3A] hover:text-[#904C6B] transition-colors cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
            <span>Android &amp; Desktop</span>
          </button>

          {/* Solution Mega Dropdown Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSolutionOpen((prev) => !prev)}
              aria-expanded={solutionOpen}
              className={`inline-flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                solutionOpen ? "text-[#904C6B]" : "text-[#551F3A] hover:text-[#904C6B]"
              }`}
            >
              <span>Modules</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${solutionOpen ? "rotate-180" : ""}`}
              />
            </button>

            {solutionOpen && (
              <div className="fixed left-1/2 -translate-x-1/2 top-[72px] w-[min(1060px,calc(100vw-32px))] bg-white rounded-xl shadow-[0_16px_40px_rgba(55,16,36,0.14),0_0_4px_rgba(55,16,36,0.08)] border border-[#E9B1C8] p-6 z-50">
                <button
                  type="button"
                  onClick={() => setSolutionOpen(false)}
                  aria-label="Close modules menu"
                  className="absolute right-4 top-4 p-1 rounded-md text-[#904C6B] hover:text-[#371024] hover:bg-[#E9B1C8]/25 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-4 gap-6">
                  {SOLUTION_COLUMNS.map((col, idx) => (
                    <div
                      key={col.heading}
                      className={idx < SOLUTION_COLUMNS.length - 1 ? "border-r border-[#E9B1C8]/60 pr-5" : ""}
                    >
                      <h3 className="text-[14px] font-semibold text-[#371024] mb-4 text-center">
                        {col.heading}
                      </h3>
                      <div className="grid grid-cols-1 gap-2">
                        {col.items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setSolutionOpen(false)}
                            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[14px] font-normal text-[#551F3A] hover:bg-[#E9B1C8]/20 hover:text-[#371024] transition-colors"
                          >
                            <span className="w-6 h-6 rounded-md bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center shrink-0">
                              <ThemedIcon name={item.icon} className="w-3.5 h-3.5" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  isActive ? "text-[#904C6B] font-semibold" : "hover:text-[#904C6B]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#904C6B] text-[#904C6B] font-semibold hover:bg-[#904C6B] hover:text-white transition-colors cursor-pointer"
          >
            <span>Request Demo</span>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="px-3 py-1.5 rounded-lg bg-[#904C6B] hover:bg-[#723351] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Get App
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
          <div className="flex flex-col gap-2 text-[15px] font-medium text-[#551F3A]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDownload();
              }}
              className="flex items-center gap-2 py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20 text-left cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
              <span>Android &amp; Desktop</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileSolutionOpen((prev) => !prev)}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20 cursor-pointer"
            >
              <span>Modules</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileSolutionOpen ? "rotate-180" : ""}`}
              />
            </button>

            {mobileSolutionOpen && (
              <div className="pl-3 pb-2 space-y-3 border-l-2 border-[#AE6987] ml-3">
                {SOLUTION_COLUMNS.map((col) => (
                  <div key={col.heading}>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[#904C6B] mb-1.5">
                      {col.heading}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {col.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 py-1.5 px-2 rounded text-[13px] hover:bg-[#E9B1C8]/20"
                        >
                          <span className="w-5 h-5 rounded bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center shrink-0">
                            <ThemedIcon name={item.icon} className="w-3.5 h-3.5" />
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 px-3 rounded-lg ${
                    isActive
                      ? "text-[#723351] font-semibold bg-[#E9B1C8]/30"
                      : "hover:bg-[#E9B1C8]/20"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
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
