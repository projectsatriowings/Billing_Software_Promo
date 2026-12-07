"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS, SOLUTION_MENU_GROUPS } from "./data";
import { ThemedIcon } from "./ThemedIcon";

interface A2ZHeaderProps {
  onOpenDownload: (initialPhone?: string) => void;
}

export function A2ZHeader({ onOpenDownload }: A2ZHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSolutionsOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function openMenu() {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setSolutionsOpen(true);
  }

  function scheduleCloseMenu() {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setSolutionsOpen(false);
    }, 150);
  }

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setMobileMenuOpen(false);
    setSolutionsOpen(false);

    if (href === "/") {
      if (pathname === "/") {
        e.preventDefault();
        window.history.replaceState(null, "", "/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (href.startsWith("/#")) {
      const targetId = href.slice(2);
      if (pathname === "/") {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", href);
        }
      } else {
        e.preventDefault();
        router.push(href);
      }
    }
  }

  const isHome = pathname === "/";
  const isSolutions = pathname.startsWith("/solutions");

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 print:hidden ${
        scrolled
          ? "bg-white/86 backdrop-blur-lg border-b border-[#CC8BA6]/70 shadow-[0_8px_28px_-10px_rgba(55,16,36,0.14)]"
          : "bg-white/95 backdrop-blur-md border-b border-[#E9B1C8] shadow-[0_2px_10px_rgba(55,16,36,0.06)]"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] sm:h-[78px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="flex items-center shrink-0"
          aria-label="Atriowings Billing Software Home"
        >
          <img
            src="/images/a2z/atriowings-logo.png"
            alt="Atriowings Billing Software"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[14.5px] font-medium text-[#551F3A]">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className={`relative py-2 transition-colors whitespace-nowrap ${
              isHome ? "text-[#904C6B] font-semibold" : "hover:text-[#904C6B]"
            }`}
          >
            <span>Home</span>
            {isHome && (
              <span
                className="neon-nav-indicator absolute left-0 right-0 bottom-0 h-[2px] rounded-full"
                aria-hidden="true"
              />
            )}
          </Link>

          {/* Solutions Mega-Menu Trigger */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openMenu}
            onMouseLeave={scheduleCloseMenu}
          >
            <button
              type="button"
              onClick={() => setSolutionsOpen((prev) => !prev)}
              aria-expanded={solutionsOpen}
              className={`relative inline-flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                solutionsOpen || isSolutions
                  ? "text-[#904C6B] font-semibold"
                  : "hover:text-[#904C6B]"
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  solutionsOpen ? "rotate-180 text-[#904C6B]" : ""
                }`}
              />
              {isSolutions && (
                <span
                  className="neon-nav-indicator absolute left-0 right-0 bottom-0 h-[2px] rounded-full"
                  aria-hidden="true"
                />
              )}
            </button>

            {/* Mega-Menu Dropdown (2-column layout) */}
            {solutionsOpen && (
              <div
                onMouseEnter={openMenu}
                onMouseLeave={scheduleCloseMenu}
                className="absolute left-1/2 -translate-x-1/3 top-full pt-3 w-[640px] xl:w-[680px] z-50 animate-in fade-in slide-in-from-top-2 duration-200"
              >
                <div className="bg-white border border-[#E9B1C8] rounded-2xl shadow-[0_20px_50px_-12px_rgba(55,16,36,0.22)] p-6 grid grid-cols-[1.45fr_1fr] gap-6 divide-x divide-[#E9B1C8]/60">
                  {SOLUTION_MENU_GROUPS.map((group, groupIdx) => (
                    <div key={group.title} className={`min-w-0 ${groupIdx === 1 ? "pl-6" : ""}`}>
                      <h3 className="text-[13.5px] font-bold text-[#371024] mb-3.5 px-2">
                        {group.title}
                      </h3>
                      <div
                        className={`grid gap-1.5 ${
                          group.items.length <= 4 ? "grid-cols-1" : "grid-cols-2"
                        }`}
                      >
                        {group.items.map((item) => {
                          const itemHref = item.href ?? `/solutions/${item.slug}`;
                          const activeItem = pathname === itemHref;
                          return (
                            <Link
                              key={item.slug}
                              href={itemHref}
                              onClick={() => setSolutionsOpen(false)}
                              className={`group flex items-center gap-2.5 p-2 rounded-xl min-w-0 transition-colors ${
                                activeItem ? "bg-[#F9EEF3]" : "hover:bg-[#F9EEF3]"
                              }`}
                            >
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                                  activeItem
                                    ? "bg-[#904C6B] text-white"
                                    : "bg-[#E9B1C8]/30 text-[#904C6B] group-hover:bg-[#904C6B] group-hover:text-white group-hover:scale-105"
                                }`}
                              >
                                <ThemedIcon name={item.icon} className="w-4 h-4" />
                              </span>
                              <span
                                className={`text-[13px] leading-snug ${
                                  activeItem
                                    ? "font-bold text-[#723351]"
                                    : "font-medium text-[#371024] group-hover:text-[#723351]"
                                }`}
                              >
                                {item.label}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_ITEMS.map((item) => {
            const isActiveRoute = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-2 transition-colors whitespace-nowrap ${
                  isActiveRoute ? "text-[#904C6B] font-semibold" : "hover:text-[#904C6B]"
                }`}
              >
                <span>{item.label}</span>
                {isActiveRoute && (
                  <span
                    className="neon-nav-indicator absolute left-0 right-0 bottom-0 h-[2px] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDownload()}
              className="neon-cta-hover inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#904C6B] text-white font-semibold hover:bg-[#723351] cursor-pointer whitespace-nowrap"
            >
              <span>Request a Demo</span>
            </button>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CC8BA6] text-[#551F3A] font-semibold hover:bg-[#F9EEF3] transition-colors whitespace-nowrap"
            >
              <span>Download Now</span>
            </Link>
          </div>
        </nav>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDownload()}
            className="px-3 py-1.5 rounded-lg bg-[#904C6B] hover:bg-[#723351] text-white text-[12px] font-semibold cursor-pointer whitespace-nowrap"
          >
            Request a Demo
          </button>
          <Link
            href="/pricing"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-lg border border-[#CC8BA6] text-[#551F3A] text-[12px] font-semibold hover:bg-[#F9EEF3] whitespace-nowrap"
          >
            Download Now
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="p-2 rounded-lg border border-[#CC8BA6] text-[#551F3A] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-t border-[#E9B1C8] px-4 py-4 max-h-[82dvh] overflow-y-auto shadow-lg"
        >
          <div className="flex flex-col gap-1.5 text-[15px] font-medium text-[#551F3A]">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className={`py-2.5 px-3 rounded-lg transition-colors ${
                isHome ? "bg-[#F9EEF3] text-[#904C6B] font-semibold" : "hover:bg-[#E9B1C8]/20"
              }`}
            >
              Home
            </Link>

            {/* Mobile Solutions Accordion */}
            <button
              type="button"
              aria-expanded={mobileSolutionsOpen}
              onClick={() => setMobileSolutionsOpen((prev) => !prev)}
              className={`py-2.5 px-3 rounded-lg flex items-center justify-between text-left cursor-pointer ${
                isSolutions ? "bg-[#F9EEF3] text-[#904C6B] font-semibold" : "hover:bg-[#E9B1C8]/20"
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileSolutionsOpen ? "rotate-180 text-[#904C6B]" : ""
                }`}
              />
            </button>

            {mobileSolutionsOpen && (
              <div className="pl-3 pr-1 pb-2 space-y-3 border-l-2 border-[#E9B1C8] ml-3">
                {SOLUTION_MENU_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-1">
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#904C6B] px-2 pt-1">
                      {group.title}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {group.items.map((item) => {
                        const itemHref = item.href ?? `/solutions/${item.slug}`;
                        return (
                          <Link
                            key={item.slug}
                            href={itemHref}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileSolutionsOpen(false);
                            }}
                            className={`flex items-center gap-2.5 py-2 px-2 rounded-lg text-[13.5px] ${
                              pathname === itemHref
                                ? "bg-[#F9EEF3] text-[#723351] font-semibold"
                                : "hover:bg-[#F9EEF3] text-[#371024]"
                            }`}
                          >
                            <span className="w-7 h-7 rounded-md bg-[#E9B1C8]/30 text-[#904C6B] flex items-center justify-center shrink-0">
                              <ThemedIcon name={item.icon} className="w-3.5 h-3.5" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`py-2.5 px-3 rounded-lg transition-colors ${
                  item.href === pathname
                    ? "bg-[#F9EEF3] text-[#904C6B] font-semibold"
                    : "hover:bg-[#E9B1C8]/20"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDownload();
                }}
                className="py-2.5 px-3 rounded-lg bg-[#904C6B] hover:bg-[#723351] text-white text-center text-[13.5px] font-semibold cursor-pointer"
              >
                Request a Demo
              </button>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg border border-[#CC8BA6] hover:bg-[#F9EEF3] text-[#551F3A] text-center text-[13.5px] font-semibold"
              >
                Download Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
