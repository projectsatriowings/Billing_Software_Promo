"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { SOLUTION_COLUMNS } from "./data";

interface VyaparHeaderProps {
  onOpenDownload: (initialPhone?: string) => void;
}

export function VyaparHeader({ onOpenDownload }: VyaparHeaderProps) {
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
        <a href="#top" className="flex items-center shrink-0" aria-label="Vyapar App">
          <img
            src="/sites/vyapar/images/logo.webp"
            alt="Vyapar App"
            width={136}
            height={38}
            className="h-[36px] w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-[14.5px] font-medium text-[#551F3A]" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="inline-flex items-center gap-1.5 text-[#551F3A] hover:text-[#904C6B] transition-colors cursor-pointer"
          >
            <img
              src="/sites/vyapar/images/mobile-icon-01-01.png"
              alt=""
              width={16}
              height={16}
              className="w-4 h-4 object-contain"
            />
            <span>Try Mobile App</span>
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
              <span>Solution</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${solutionOpen ? "rotate-180" : ""}`}
              />
            </button>

            {solutionOpen && (
              <div className="fixed left-1/2 -translate-x-1/2 top-[72px] w-[min(1060px,calc(100vw-32px))] bg-white rounded-xl shadow-[0_16px_40px_rgba(55,16,36,0.14),0_0_4px_rgba(55,16,36,0.08)] border border-[#E9B1C8] p-6 z-50">
                <button
                  type="button"
                  onClick={() => setSolutionOpen(false)}
                  aria-label="Close solutions menu"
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
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setSolutionOpen(false)}
                            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[14px] font-normal text-[#551F3A] hover:bg-[#E9B1C8]/20 hover:text-[#371024] transition-colors"
                          >
                            <img
                              src={item.icon}
                              alt=""
                              width={22}
                              height={22}
                              className="w-[22px] h-[22px] object-contain shrink-0"
                            />
                            <span>{item.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a href="#top" className="text-[#904C6B] font-semibold">
            Home
          </a>
          <a
            href="https://vyaparapp.in/pricing"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#904C6B] transition-colors"
          >
            Pricing
          </a>
          <a
            href="https://vyaparapp.in/about-us"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#904C6B] transition-colors"
          >
            About Us
          </a>
          <a
            href="https://vyaparapp.in/gst-accounting-pc"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#904C6B] transition-colors"
          >
            Desktop
          </a>
          <a
            href="https://vyaparapp.in/distributor/create"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#904C6B] transition-colors"
          >
            Partner With Us
          </a>
          <a
            href="https://vyaparapp.in/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#904C6B] text-[#904C6B] font-semibold hover:bg-[#904C6B] hover:text-white transition-colors"
          >
            <span>Login</span>
          </a>
        </nav>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="px-3 py-1.5 rounded-lg bg-[#904C6B] hover:bg-[#723351] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            Download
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
              <img src="/sites/vyapar/images/mobile-icon-01-01.png" alt="" className="w-4 h-4" />
              <span>Try Mobile App</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileSolutionOpen((prev) => !prev)}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20 cursor-pointer"
            >
              <span>Solution</span>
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
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 py-1.5 px-2 rounded text-[13px] hover:bg-[#E9B1C8]/20"
                        >
                          <img src={item.icon} alt="" className="w-4 h-4 object-contain" />
                          <span>{item.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg text-[#723351] font-semibold bg-[#E9B1C8]/30"
            >
              Home
            </a>
            <a
              href="https://vyaparapp.in/pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20"
            >
              Pricing
            </a>
            <a
              href="https://vyaparapp.in/about-us"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20"
            >
              About Us
            </a>
            <a
              href="https://vyaparapp.in/gst-accounting-pc"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20"
            >
              Desktop
            </a>
            <a
              href="https://vyaparapp.in/distributor/create"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-lg hover:bg-[#E9B1C8]/20"
            >
              Partner With Us
            </a>
            <a
              href="https://vyaparapp.in/login"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 py-2.5 px-4 rounded-lg bg-[#904C6B] hover:bg-[#723351] text-white text-center font-semibold"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
