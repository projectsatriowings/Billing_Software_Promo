"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, Handshake, Headphones, Loader2, TrendingUp } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { GlassSurface } from "@/components/sites/a2z/motion/GlassSurface";
import { ScrollReveal } from "@/components/sites/a2z/motion/ScrollReveal";

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Recurring Commissions",
    desc: "Earn attractive margins on every new store onboarding and yearly renewal across your territory.",
  },
  {
    icon: Headphones,
    title: "Dedicated Partner Support",
    desc: "Get marketing collateral, guided product demos, and priority onboarding support for your clients.",
  },
  {
    icon: Award,
    title: "Built for Retail, Supermarkets & Textiles",
    desc: "Offer a specialized POS, GST, and variant inventory platform tailored to high-demand Indian stores.",
  },
];

export default function PartnerPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [website, setWebsite] = useState("");
  const [formLoadedAt] = useState(() => Date.now());
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (!name.trim() || cleaned.length < 10) {
      setError("Please enter your name and a valid 10-digit mobile number.");
      return;
    }

    setError("");
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "partner",
          name: name.trim(),
          phone: cleaned,
          city: city.trim(),
          sourcePage: "/partner",
          website,
          formLoadedAt,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to send application right now. Please try again.");
        setSending(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending application. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <PageShell>
      <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">Partner With Us</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="animate-hero-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9B1C8]/35 border border-[#CC8BA6] text-[#723351] text-[13px] font-semibold" style={{ animationDelay: "0ms" }}>
                <Handshake className="w-4 h-4" />
                <span>Atriowings Billing Software Partner Program</span>
              </span>
              <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15]" style={{ animationDelay: "80ms" }}>
                Grow Your Income by Partnering with Atriowings Billing Software
              </h1>
              <p className="animate-hero-up text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed" style={{ animationDelay: "160ms" }}>
                Partner with us as a Chartered Accountant, IT reseller, POS hardware dealer, or
                business consultant helping retail, supermarket, and textile stores digitize billing.
              </p>

              <div className="divide-y divide-[#E9B1C8]/80 border-y border-[#E9B1C8]/80 pt-1">
                {BENEFITS.map((b, idx) => {
                  const Icon = b.icon;
                  return (
                    <ScrollReveal key={b.title} variant="left" delayMs={idx * 75} className="flex items-start gap-4 py-5">
                      <Icon className="w-5 h-5 text-[#904C6B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="text-[16px] font-bold text-[#371024]">{b.title}</h3>
                        <p className="text-[13.5px] text-[#551F3A]/85 leading-[1.6] mt-0.5">{b.desc}</p>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            <ScrollReveal variant="glass" delayMs={100} className="lg:col-span-6">
              <GlassSurface variant="light" neonEdge className="rounded-3xl p-6 sm:p-8">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="partner-website">Website</label>
                      <input
                        id="partner-website"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                    <h2 className="text-[22px] font-bold text-[#371024]">
                      Become an Atriowings Billing Software Partner
                    </h2>
                    <p className="text-[13.5px] text-[#723351]">
                      Fill in your details and our partner onboarding team will reach out shortly.
                    </p>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#551F3A] mb-1">
                        Full Name / Business Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sharma Infotech Solutions"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#551F3A] mb-1">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#551F3A] mb-1">
                        City / State
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Chennai, Tamil Nadu"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                      />
                    </div>

                    {error && (
                      <p className="text-[12.5px] text-[#723351] bg-[#F9EEF3] border border-[#CC8BA6] rounded-xl px-3 py-2 font-medium">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="neon-cta-hover w-full py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] disabled:opacity-65 text-white font-semibold text-[15px] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {sending && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>{sending ? "Sending Application..." : "Submit Partner Application"}</span>
                    </button>

                    <p className="text-[11.5px] text-[#723351]/90 text-center leading-relaxed">
                      Your details are used only to respond to your enquiry. Read our{" "}
                      <Link href="/company/privacy" className="underline font-semibold text-[#551F3A]">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#904C6B] mx-auto" />
                    <h2 className="text-[22px] font-bold text-[#371024]">Application Sent!</h2>
                    <p className="text-[14px] text-[#551F3A]/85">
                      Thank you, <strong>{name}</strong>. Your partner application was emailed to
                      our team and we will contact you at <strong>+91 {phone}</strong> shortly.
                    </p>
                  </div>
                )}
              </GlassSurface>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
