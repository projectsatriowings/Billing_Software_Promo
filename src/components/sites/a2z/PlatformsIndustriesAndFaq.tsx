"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Database, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS_TYPES, FAQS, FOOTER_COLUMNS, PLATFORMS } from "./data";
import { ConnectedFaqIllustration } from "./ConnectedFaqIllustration";
import { ThemedIcon } from "./ThemedIcon";
import { GlassSurface } from "./motion/GlassSurface";
import { ImageMaskReveal } from "./motion/ImageMaskReveal";
import { ScrollReveal } from "./motion/ScrollReveal";

interface PlatformsIndustriesAndFaqProps {
  onOpenDownload: () => void;
}

export function PlatformsAndIndustriesSection({ onOpenDownload }: PlatformsIndustriesAndFaqProps) {
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [industryPaused, setIndustryPaused] = useState(false);

  useEffect(() => {
    if (industryPaused || BUSINESS_TYPES.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndustryIdx((prev) => (prev + 1) % BUSINESS_TYPES.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [industryPaused]);

  return (
    <>
      {/* Platforms — Horizontal Editorial Comparison (No Cards) */}
      <section id="platforms" className="w-full bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="editorial" className="max-w-[700px] mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Multi-Platform Access
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              Run Across Web, Windows Desktop &amp; Mobile
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
              Every counter, branch, and device stays connected in real time so your stock counts,
              invoices, and customer balances are always up to date.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E9B1C8]/80 border-y border-[#E9B1C8]/80">
            {PLATFORMS.map((p, idx) => (
              <ScrollReveal
                key={p.title}
                variant="stagger"
                delayMs={idx * 80}
                className={`group py-8 lg:py-10 flex flex-col ${
                  idx === 0
                    ? "lg:pr-8"
                    : idx === PLATFORMS.length - 1
                    ? "lg:pl-8"
                    : "lg:px-8"
                }`}
              >
                <ImageMaskReveal direction={idx === 1 ? "inset" : "up"} delayMs={idx * 90}>
                  <div className="overflow-hidden rounded-xl border border-[#E9B1C8]/75 aspect-[16/10] bg-[#FDF8FA] flex items-center justify-center mb-6">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className={
                        p.isPortrait
                          ? "h-full w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          : "w-full h-full object-cover object-top block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      }
                    />
                  </div>
                </ImageMaskReveal>
                <div className="flex items-center gap-3 mb-3">
                  <ThemedIcon name={p.icon} className="w-5 h-5 text-[#904C6B] shrink-0" />
                  <div>
                    <h3 className="text-[18px] font-bold text-[#371024] leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#904C6B]">{p.subtitle}</p>
                  </div>
                </div>
                <p className="text-[14px] text-[#551F3A]/85 leading-[1.65]">{p.desc}</p>
              </ScrollReveal>
            ))}
          </div>

          {/* Sync & Demo Strip — Light Glassmorphism Highlight */}
          <ScrollReveal variant="glass" delayMs={80} className="mt-8">
            <GlassSurface variant="light" neonEdge className="p-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <Database className="w-5 h-5 text-[#904C6B] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <div>
                  <p className="text-[15px] font-bold text-[#371024]">
                    All Your Counters &amp; Branches in Sync
                  </p>
                  <p className="text-[13.5px] text-[#551F3A]/80">
                    Automatic daily backups keep your bills, stock, and GST records safe across every branch.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover px-5 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[14px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  Request a Demo
                </button>
                <Link
                  href="/pricing"
                  className="px-5 py-2.5 rounded-xl border border-[#CC8BA6] bg-white hover:bg-[#F9EEF3] text-[#551F3A] text-[14px] font-semibold whitespace-nowrap transition-colors"
                >
                  Download Now
                </Link>
              </div>
            </GlassSurface>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries — Editorial Split Rows (No Cards) */}
      <section
        id="industries"
        className="w-full bg-[#F9EEF3]/55 py-16 md:py-24 border-t border-[#E9B1C8]/70"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal variant="editorial" className="max-w-[740px] mb-12 space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
              Who Uses Atriowings Billing Software
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
              Tailored for Grocery, Retail &amp; Textile Businesses
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-[1.7]">
              Flexible role-based screens let single-counter shops keep billing simple while
              supermarkets and textile showrooms unlock full variant, offer, and multi-branch
              workflows.
            </p>
          </ScrollReveal>

          <div
            className="divide-y divide-[#CC8BA6]/55 border-y border-[#CC8BA6]/55"
            onMouseEnter={() => setIndustryPaused(true)}
            onMouseLeave={() => setIndustryPaused(false)}
          >
            {BUSINESS_TYPES.map((biz, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const isActive = idx === activeIndustryIdx;
              return (
                <ScrollReveal key={biz.title} variant="left" delayMs={idx * 70}>
                  <Link
                    href={`/solutions/${biz.slug}`}
                    onMouseEnter={() => setActiveIndustryIdx(idx)}
                    onFocus={() => {
                      setIndustryPaused(true);
                      setActiveIndustryIdx(idx);
                    }}
                    onBlur={() => setIndustryPaused(false)}
                    className={`relative group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-7 md:py-8 px-3 sm:px-5 -mx-3 sm:-mx-5 transition-all duration-500 ease-out motion-reduce:opacity-100 ${
                      isActive
                        ? "bg-gradient-to-r from-[#E9B1C8]/30 via-[#F9EEF3]/45 to-transparent opacity-100"
                        : "opacity-35 hover:opacity-100"
                    }`}
                  >
                    {/* Restrained Neon Left Accent Bar (Active Row Only, No Box) */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-gradient-to-b from-[#E9B1C8] via-[#904C6B] to-[#E9B1C8] shadow-[0_0_12px_rgba(233,177,200,0.9)] transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="md:col-span-5 flex items-center gap-4">
                      <span
                        className={`text-[13px] font-bold tabular-nums w-6 shrink-0 transition-all duration-300 ${
                          isActive
                            ? "text-[#904C6B] drop-shadow-[0_0_8px_rgba(233,177,200,0.9)]"
                            : "text-[#AE6987]"
                        }`}
                      >
                        {num}
                      </span>
                      <ThemedIcon
                        name={biz.icon}
                        className={`w-5.5 h-5.5 shrink-0 transition-all duration-300 ${
                          isActive
                            ? "text-[#904C6B] scale-110 drop-shadow-[0_0_10px_rgba(233,177,200,0.9)]"
                            : "text-[#723351] group-hover:scale-110"
                        }`}
                      />
                      <h3
                        className={`text-[20px] font-bold transition-colors duration-300 ${
                          isActive
                            ? "text-[#723351]"
                            : "text-[#371024] group-hover:text-[#723351]"
                        }`}
                      >
                        {biz.title}
                      </h3>
                    </div>

                    <p
                      className={`md:col-span-5 text-[14.5px] leading-[1.65] transition-colors duration-300 ${
                        isActive ? "text-[#371024]" : "text-[#551F3A]/85"
                      }`}
                    >
                      {biz.desc}
                    </p>

                    <div className="md:col-span-2 flex md:justify-end">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-all duration-300 whitespace-nowrap ${
                          isActive
                            ? "text-[#904C6B] drop-shadow-[0_0_8px_rgba(233,177,200,0.85)]"
                            : "text-[#904C6B] group-hover:text-[#371024]"
                        }`}
                      >
                        <span>Explore solution</span>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isActive ? "translate-x-1" : "group-hover:translate-x-1"
                          }`}
                        />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqSection({ onOpenDownload }: PlatformsIndustriesAndFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* The Connected FAQ — Two-Column Editorial Layout + Custom SVG Motion */}
      <section
        ref={sectionRef}
        id="faq"
        className="w-full bg-white py-16 md:py-24 border-t border-[#E9B1C8]/70"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Side — Editorial FAQ Content */}
            <div className="lg:col-span-7">
              <div className="mb-8 space-y-3">
                <span
                  className={`inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B] transition-opacity duration-500 motion-reduce:transition-none ${
                    inView ? "opacity-100" : "opacity-0 motion-reduce:opacity-100"
                  }`}
                >
                  Got Questions?
                </span>
                <h2
                  className={`text-[28px] sm:text-[36px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em] transition-all duration-500 motion-reduce:transition-none ${
                    inView
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2 motion-reduce:opacity-100 motion-reduce:translate-y-0"
                  }`}
                >
                  Frequently Asked Questions
                </h2>
                <p className="text-[15.5px] text-[#551F3A]/85 leading-[1.7] max-w-[600px]">
                  Clear answers about Atriowings Billing Software&rsquo;s features, supported
                  platforms, GST reports, and deployment.
                </p>
              </div>

              <div className="divide-y divide-[#E9B1C8] border-y border-[#E9B1C8]">
                {FAQS.map((faq, idx) => {
                  const isOpen = openIndex === idx;
                  const num = String(idx + 1).padStart(2, "0");
                  const buttonId = `faq-question-${idx}`;
                  const panelId = `faq-answer-${idx}`;

                  return (
                    <div
                      key={faq.q}
                      style={{ transitionDelay: inView ? `${Math.min(idx * 45, 270)}ms` : "0ms" }}
                      className={`group transition-all duration-500 ease-out motion-reduce:transition-none ${
                        inView
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-2 motion-reduce:opacity-100 motion-reduce:translate-y-0"
                      }`}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#904C6B] rounded-sm"
                      >
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span
                            className={`text-[12.5px] font-bold tabular-nums shrink-0 transition-colors ${
                              isOpen ? "text-[#904C6B]" : "text-[#AE6987]"
                            }`}
                          >
                            {num}
                          </span>
                          <h3
                            className={`text-[16px] sm:text-[17px] font-semibold transition-colors ${
                              isOpen
                                ? "text-[#723351]"
                                : "text-[#371024] group-hover:text-[#723351]"
                            }`}
                          >
                            {faq.q}
                          </h3>
                        </div>

                        {/* Animated Plus / Minus Indicator */}
                        <span
                          className={`relative w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-[#904C6B] text-white"
                              : "bg-[#F9EEF3] text-[#723351] group-hover:bg-[#E9B1C8]/50"
                          }`}
                          aria-hidden="true"
                        >
                          <span className="w-2.5 h-[1.75px] bg-current rounded-full" />
                          <span
                            className={`absolute w-[1.75px] h-2.5 bg-current rounded-full transition-transform duration-200 motion-reduce:transition-none ${
                              isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
                            }`}
                          />
                        </span>
                      </button>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-5 pl-0 sm:pl-9 text-[14.5px] text-[#551F3A]/85 leading-[1.7] max-w-[640px]">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side — Connected Answers Animated SVG */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <ConnectedFaqIllustration
                activeIndex={openIndex}
                totalQuestions={FAQS.length}
                inView={inView}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Dark Editorial CTA Band with Dark Glassmorphism */}
      <section className="relative overflow-hidden w-full bg-[#371024] text-white py-14 md:py-16 border-t border-[#723351]">
        <div
          className="pointer-events-none absolute -top-16 right-[10%] w-[300px] h-[300px] rounded-full bg-[#904C6B]/30 blur-3xl hidden md:block"
          aria-hidden="true"
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <ScrollReveal variant="glass">
            <GlassSurface
              variant="dark"
              neonEdge
              sweep
              className="p-6 sm:p-8 lg:px-10 lg:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-[680px]">
                <h3 className="text-[24px] sm:text-[28px] font-extrabold leading-tight">
                  Ready to Streamline Your Store Billing?
                </h3>
                <p className="text-[14.5px] sm:text-[15.5px] text-[#E9B1C8]/90 leading-relaxed">
                  Request a guided walkthrough of Atriowings Billing Software for your grocery,
                  retail, or textile counters.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="neon-cta-hover px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#AE6987] text-white text-[15px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  Request a Demo
                </button>
                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-xl border border-[#E9B1C8]/50 hover:bg-[#551F3A] text-white text-[15px] font-semibold whitespace-nowrap transition-colors"
                >
                  Download Now
                </Link>
              </div>
            </GlassSurface>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export function A2ZFooter() {
  return (
    <footer id="footer" className="relative w-full bg-[#371024] text-white border-t border-[#723351] print:hidden">
      <div className="neon-divider-glow w-full" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 mb-8 border-b border-[#723351]">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="rounded-xl bg-white px-4 py-2 flex items-center justify-center shrink-0">
                <img
                  src="/images/a2z/atriowings-logo.png"
                  alt="Atriowings Billing Software"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </span>
            </div>
            <p className="text-[13.5px] text-[#E9B1C8]/85 max-w-[360px] leading-snug">
              GST Billing, POS, Inventory &amp; Wholesale Software for Retail and Textile Businesses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-semibold text-[#E9B1C8] divide-x divide-[#723351]">
            <span className="pr-4">Web Browser</span>
            <span className="pr-4">Windows Desktop</span>
            <span>Mobile App</span>
          </div>
        </div>

        {/* Clean Open Footer Columns (No Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3">
              <h3 className="text-[14px] font-bold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#E9B1C8]/85">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-3">
            <h3 className="text-[14px] font-bold uppercase tracking-wider text-white">
              Publisher &amp; Support
            </h3>
            <div className="space-y-3 text-[13.5px] text-[#E9B1C8]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-1" aria-hidden="true" />
                <span className="leading-relaxed">
                  No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil Nadu
                  600 080.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" aria-hidden="true" />
                <a href="tel:+918825948859" className="hover:text-white transition-colors">
                  +91 88259 48859
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E9B1C8] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="mailto:billing@atriowings.in"
                  className="hover:text-white transition-colors"
                >
                  billing@atriowings.in
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#723351] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-[#CC8BA6]">
          <span>&copy; {new Date().getFullYear()} Atriowings Billing Software. All rights reserved.</span>
          <span>Web &middot; Windows Desktop &middot; Android</span>
        </div>
      </div>
    </footer>
  );
}
