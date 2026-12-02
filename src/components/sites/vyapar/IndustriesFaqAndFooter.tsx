"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Star } from "lucide-react";
import {
  INDUSTRIES,
  WHO_CAN_USE,
  FAQS,
  FOOTER_COLUMNS,
  FOOTER_TOOLS,
  FOOTER_FORMATS,
} from "./data";

export function IndustriesSection() {
  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#ed1a3b] bg-[#fff5f5] px-3 py-1 rounded-full">
            For Every Business Type
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111] leading-tight">
            One Billing Software Across Industries
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#666666]">
            Built for everyday Indian businesses that need simple billing and better control over
            daily operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.title}
              className="bg-white border border-[#e8e8e8] rounded-2xl p-7 shadow-[0_4px_18px_rgba(0,0,0,0.04)] hover:border-[#ed1a3b] transition-colors"
            >
              <img
                src={ind.icon}
                alt={ind.title}
                width={56}
                height={56}
                className="w-14 h-14 object-contain mb-4"
              />
              <h3 className="text-[19px] font-bold text-[#111111] mb-2">{ind.title}</h3>
              <p className="text-[14px] text-[#666666] leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface MobileAppSectionProps {
  onOpenDownload: () => void;
}

export function MobileAppSection({ onOpenDownload }: MobileAppSectionProps) {
  return (
    <section className="w-full bg-gradient-to-br from-[#fff5f5] via-white to-[#fff5f5] py-14 md:py-20 border-y border-[#ffe4e8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111] leading-tight">
              Manage Your Business with Our Best Billing App
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#555555] leading-relaxed">
              With the Vyapar mobile billing app, carry your entire business operation in your
              phone. Perfect for small business owners who are always on the move.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <img
                  src="/sites/vyapar/images/vyh-ic-available-on-android-and-ios.webp"
                  alt=""
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#111111]">
                    Available on Android &amp; iOS
                  </h3>
                  <p className="text-[13.5px] text-[#666666]">
                    Seamless experience across all your mobile devices.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <img
                  src="/sites/vyapar/images/vyh-ic-lifetime-free-plan-available.webp"
                  alt=""
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#111111]">
                    Lifetime Free Plan Available
                  </h3>
                  <p className="text-[13.5px] text-[#666666]">
                    Get started with our free version and enjoy essential billing features at no
                    cost.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <img
                  src="/sites/vyapar/images/vyh-ic-instant-cloud-sync.webp"
                  alt=""
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#111111]">Instant Cloud Sync</h3>
                  <p className="text-[13.5px] text-[#666666]">
                    All data entered on mobile reflects on your system instantly via secure cloud
                    sync.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenDownload}
                className="px-6 py-3 rounded-xl bg-[#ed1a3b] hover:bg-[#c41530] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(237,26,59,0.25)] transition-colors cursor-pointer"
              >
                Start Free Trial
              </button>
              <a
                href="https://play.google.com/store/apps/details?id=in.android.vyapar"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/sites/vyapar/images/Google_Play.webp"
                  alt="Get it on Google Play"
                  className="h-11 w-auto"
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
                  className="h-11 w-auto"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <img
              src="/sites/vyapar/images/Phone-Screen-without-buttons-1-867x1024.webp"
              alt="Vyapar Mobile Billing App"
              className="w-full max-w-[380px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhoCanUseSection() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? WHO_CAN_USE : WHO_CAN_USE.slice(0, 6);

  return (
    <section className="w-full bg-white py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-12 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111] leading-tight">
            Who Can Use Vyapar GST Billing Software?
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#666666]">
            Vyapar is a complete billing software for small businesses across multiple industries
            in India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((biz) => (
            <div
              key={biz.title}
              className="bg-white border border-[#e8e8e8] rounded-2xl p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#ed1a3b] transition-colors"
            >
              <img
                src={biz.icon}
                alt={biz.title}
                width={48}
                height={48}
                className="w-12 h-12 object-contain mb-3.5"
              />
              <h3 className="text-[17px] font-bold text-[#111111] mb-2">{biz.title}</h3>
              <p className="text-[13.5px] text-[#666666] leading-relaxed">{biz.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#ed1a3b] text-[#ed1a3b] font-semibold text-[14.5px] hover:bg-[#fff5f5] transition-colors cursor-pointer"
          >
            <span>{expanded ? "View Less" : "View More"}</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}

interface FaqSectionProps {
  onOpenDownload: () => void;
}

export function FaqSection({ onOpenDownload }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const visibleFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 6);

  return (
    <section className="w-full bg-[#f9fafb] py-14 md:py-20">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 space-y-3">
          <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#111111]">
            Frequently Asked Questions
          </h2>
          <p className="text-[15px] text-[#666666]">
            Find quick answers to common questions regarding Vyapar&rsquo;s billing software, GST
            compliance, and small business billing solutions.
          </p>
        </div>

        <div className="space-y-3">
          {visibleFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="bg-white border border-[#e8e8e8] rounded-xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#fafafa]"
                >
                  <h3 className="text-[15.5px] font-semibold text-[#111111]">{faq.q}</h3>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#ed1a3b] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#6b7280] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[14px] text-[#555555] leading-relaxed border-t border-[#f3f4f6] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setShowAllFaqs((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#d1d5db] bg-white text-[#111827] font-semibold text-[14px] hover:border-[#ed1a3b] transition-colors cursor-pointer"
          >
            <span>{showAllFaqs ? "View Less FAQs" : "View More FAQs"}</span>
            {showAllFaqs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenDownload}
            className="px-6 py-2.5 rounded-xl bg-[#ed1a3b] hover:bg-[#c41530] text-white font-semibold text-[14.5px] transition-colors cursor-pointer"
          >
            Download Vyapar Now
          </button>
        </div>

        {/* User Rating Widget */}
        <div className="mt-14 bg-white border border-[#e8e8e8] rounded-2xl p-6 sm:p-8 text-center shadow-xs">
          <h3 className="text-[20px] sm:text-[24px] font-bold text-[#111111] mb-4">
            How Useful is Vyapar for Your Business?
          </h3>
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= (hoverRating || rating);
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1 transition-transform hover:scale-110 cursor-pointer"
                >
                  <Star
                    className={`w-9 h-9 ${
                      filled ? "fill-[#f5a623] text-[#f5a623]" : "text-[#d1d5db]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          {rating > 0 && (
            <p className="mt-3 text-[14px] font-semibold text-[#28a745]">
              Thank you for rating Vyapar {rating}/5!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function VyaparFooter() {
  return (
    <footer id="footer-new" className="w-full bg-[#2e2c2c] text-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        {/* Top Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-6 mb-6 border-b border-[#444]">
          <div className="flex items-center gap-4">
            <img
              src="/sites/vyapar/images/logo1.svg"
              alt="Vyapar"
              width={140}
              height={40}
              className="h-9 w-auto object-contain"
            />
            <p className="text-[13.5px] text-white/85 max-w-[330px] leading-snug">
              India&apos;s Best GST Billing, Accounting &amp; Inventory Software for small business
              owners.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-[11.5px] font-semibold uppercase tracking-[1.2px] text-white">
              Now Available On
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=in.android.vyapar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img
                  src="/sites/vyapar/images/Google_Play.webp"
                  alt="Get it on Google Play"
                  className="h-11 w-auto"
                />
              </a>
              <a
                href="https://apps.apple.com/in/app/vyapar-billing-invoice-app/id6478382307"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img
                  src="/sites/vyapar/images/App_Store.webp"
                  alt="Download on the App Store"
                  className="h-11 w-auto"
                />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {[
              { href: "https://www.facebook.com/vyaparsoftware", icon: "/sites/vyapar/images/facebook.webp", label: "Facebook" },
              { href: "https://www.instagram.com/vyaparapp/", icon: "/sites/vyapar/images/instagram.webp", label: "Instagram" },
              { href: "https://www.youtube.com/channel/UCPyg1bziA6iTfjjX-IwGlhQ", icon: "/sites/vyapar/images/youtube.webp", label: "YouTube" },
              { href: "https://www.linkedin.com/company/vyapar-tech-solutions/mycompany/", icon: "/sites/vyapar/images/linkedin.webp", label: "LinkedIn" },
              { href: "https://twitter.com/vyaparapp", icon: "/sites/vyapar/images/twitter.webp", label: "X" },
            ].map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <img src={soc.icon} alt="" className="w-4 h-4 object-contain" />
              </a>
            ))}
          </div>
        </div>

        {/* Link Cards Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5"
            >
              <h3 className="text-[15.5px] font-semibold text-white mb-3">{col.title}</h3>
              <ul className="space-y-2 text-[13.5px] text-white/80">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Company & Contact Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/company.webp" alt="" className="w-4 h-4" />
              <span>Company</span>
            </h3>
            <ul className="space-y-2 text-[13.5px] text-white/80">
              {[
                { label: "About Us", href: "https://vyaparapp.in/about-us" },
                { label: "Partner with Vyapar", href: "https://vyaparapp.in/distributor/create" },
                { label: "Career", href: "https://vyaparapp.in/careers" },
                { label: "Contact Us", href: "https://vyaparapp.in/contact-us" },
                { label: "Desktop App", href: "https://vyaparapp.in/gst-accounting-pc" },
                { label: "Terms & Condition", href: "https://vyaparapp.in/terms" },
                { label: "Privacy Policy", href: "https://vyaparapp.in/privacy" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/address.webp" alt="" className="w-4 h-4" />
              <span>Address</span>
            </h3>
            <a
              href="https://maps.app.goo.gl/Qfrpu6Cifn8gQ9gy6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] text-white/80 hover:text-white leading-relaxed block"
            >
              GGR Towers -3 18/2B
              <br />
              Ambilipura, Village, Varthur hobli
              <br />
              Bengaluru, Karnataka 560103
            </a>
          </div>

          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/phone_outline.webp" alt="" className="w-4 h-4" />
              <span>Phone</span>
            </h3>
            <div className="space-y-2 text-[13.5px] text-white/85">
              <a href="tel:+916364444752" className="flex items-center gap-2 hover:text-white">
                <img src="/sites/vyapar/images/phone_fill.webp" alt="" className="w-3.5 h-3.5" />
                <span>+91-6364-444-752</span>
              </a>
              <a href="tel:+919333911911" className="flex items-center gap-2 hover:text-white">
                <img src="/sites/vyapar/images/phone_fill.webp" alt="" className="w-3.5 h-3.5" />
                <span>+91-9333-911-911</span>
              </a>
              <a
                href="https://wa.me/916366827420"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <img src="/sites/vyapar/images/whatsapp.webp" alt="" className="w-3.5 h-3.5" />
                <span>+91-6366-827-420</span>
              </a>
            </div>
            <p className="text-[12px] text-white/65 mt-3 leading-relaxed">
              09:00 AM - 09:00 PM (Monday to Saturday)
              <br />
              10:00 AM - 07:00 PM (Sunday)
            </p>
          </div>

          <div className="bg-white/[0.02] border border-[#3e3e4d] rounded-xl p-5">
            <h3 className="text-[15.5px] font-semibold text-white mb-3 flex items-center gap-2">
              <img src="/sites/vyapar/images/e-mail.webp" alt="" className="w-4 h-4" />
              <span>Email</span>
            </h3>
            <p className="text-[13.5px] text-white/80">
              <span className="block text-[12px] text-white/60 mb-1">Support</span>
              <a href="mailto:help@vyaparapp.in" className="hover:text-white underline">
                help@vyaparapp.in
              </a>
            </p>
          </div>
        </div>

        {/* Vyapar Tools */}
        <div className="mb-6">
          <h3 className="text-[15px] font-semibold text-white mb-3">Vyapar Tools</h3>
          <div className="flex flex-wrap gap-2.5">
            {FOOTER_TOOLS.map((tool) => (
              <a
                key={tool.label}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-[#3e3e4d] text-[12.5px] text-white/85 hover:text-white hover:border-white/30 transition-colors"
              >
                <img src={tool.icon} alt="" className="w-3.5 h-3.5 object-contain" />
                <span>{tool.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Vyapar Formats */}
        <div className="mb-8">
          <h3 className="text-[15px] font-semibold text-white mb-3">Vyapar Formats</h3>
          <div className="flex flex-wrap gap-2.5">
            {FOOTER_FORMATS.map((fmt) => (
              <a
                key={fmt.label}
                href={fmt.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-[#3e3e4d] text-[12.5px] text-white/85 hover:text-white hover:border-white/30 transition-colors"
              >
                <img src="/sites/vyapar/images/invoice.webp" alt="" className="w-3.5 h-3.5 object-contain" />
                <span>{fmt.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[#444] text-center text-[12.5px] text-white/60">
          &copy; {new Date().getFullYear()} Simply Vyapar Apps Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
