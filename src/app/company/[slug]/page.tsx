"use client";

import { use, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { GlassSurface } from "@/components/sites/a2z/motion/GlassSurface";
import { ScrollReveal } from "@/components/sites/a2z/motion/ScrollReveal";

const COMPANY_PAGES: Record<string, { title: string; subtitle: string; body: string[] }> = {
  careers: {
    title: "Careers at Atriowings Billing Software",
    subtitle: "Build modern POS, GST billing, and inventory software for Indian stores.",
    body: [
      "We are a product-first team working to make GST billing, POS checkout, and variant inventory effortless for retail, supermarket, and textile businesses.",
      "Reach out through our contact form if you are passionate about engineering, product design, or store onboarding support.",
    ],
  },
  "contact-us": {
    title: "Contact Atriowings Billing Software",
    subtitle: "Questions about features, pricing, or live demos? Send us a message directly.",
    body: [
      "Fill in your name, mobile number, or email below—your message is sent straight to our team via email and we will follow up promptly.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "Clear terms governing the use of Atriowings Billing Software.",
    body: [
      "By using Atriowings Billing Software on Web, Windows Desktop, or Android Mobile, you agree to use the software for lawful business invoicing, inventory, and accounting purposes.",
      "Your business data remains yours. Subscription renewals, onboarding, and multi-branch access follow your selected plan.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "Your business records remain private and under your control.",
    body: [
      "Atriowings Billing Software protects your invoices, inventory ledgers, and GST reports with role-based access control and PostgreSQL backup support.",
      "You retain full ownership of your business records and backups at all times.",
    ],
  },
};

export default function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const isContactPage = slug === "contact-us";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [formLoadedAt] = useState(() => Date.now());
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const info = COMPANY_PAGES[slug] ?? {
    title: slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    subtitle: "Atriowings Billing Software Information",
    body: ["Learn more about Atriowings Billing Software for retail, supermarket, and textile businesses."],
  };

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10 && !email.trim()) {
      setError("Please enter a valid 10-digit mobile number or email address.");
      return;
    }

    setError("");
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim(),
          phone: cleaned,
          email: email.trim(),
          message: message.trim(),
          sourcePage: `/company/${slug}`,
          website,
          formLoadedAt,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to send message right now. Please try again.");
        setSending(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <PageShell>
      <section className="w-full bg-gradient-to-b from-[#F9EEF3]/65 via-white to-white pt-8 pb-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">{info.title}</span>
          </div>

          <div className="space-y-6">
            <div className="space-y-3 pb-6 border-b border-[#E9B1C8]">
              <h1 className="animate-hero-up text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-tight" style={{ animationDelay: "0ms" }}>
                {info.title}
              </h1>
              <p className="animate-hero-up text-[16.5px] font-medium text-[#723351]" style={{ animationDelay: "90ms" }}>
                {info.subtitle}
              </p>
            </div>
            <ScrollReveal variant="editorial" className="space-y-4 text-[15.5px] text-[#551F3A]/85 leading-[1.7]">
              {info.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </ScrollReveal>

            {isContactPage && (
              <ScrollReveal variant="glass" delayMs={80} className="pt-4 space-y-8">
                <GlassSurface variant="light" neonEdge className="p-6 sm:p-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E9B1C8] border-y border-[#E9B1C8]">
                  <div className="py-4 sm:py-5 sm:pr-6 space-y-1.5">
                    <div className="flex items-center gap-2 text-[13px] font-bold text-[#723351]">
                      <MapPin className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                      <span>Office Address</span>
                    </div>
                    <p className="text-[13.5px] text-[#371024] leading-relaxed">
                      No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil
                      Nadu 600 080.
                    </p>
                  </div>
                  <div className="py-4 sm:py-5 sm:px-6 space-y-1.5">
                    <div className="flex items-center gap-2 text-[13px] font-bold text-[#723351]">
                      <Phone className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                      <span>Phone</span>
                    </div>
                    <a
                      href="tel:+918825948859"
                      className="block text-[14.5px] font-semibold text-[#371024] hover:text-[#904C6B]"
                    >
                      +91 88259 48859
                    </a>
                  </div>
                  <div className="py-4 sm:py-5 sm:pl-6 space-y-1.5">
                    <div className="flex items-center gap-2 text-[13px] font-bold text-[#723351]">
                      <Mail className="w-4 h-4 text-[#904C6B]" aria-hidden="true" />
                      <span>Email</span>
                    </div>
                    <a
                      href="mailto:billing@atriowings.in"
                      className="block text-[14.5px] font-semibold text-[#371024] hover:text-[#904C6B]"
                    >
                      billing@atriowings.in
                    </a>
                  </div>
                </div>
                {!submitted ? (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[13px] font-semibold text-[#551F3A] mb-1">
                          Your Name / Store Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Karthik Textiles"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#551F3A] mb-1">
                          Mobile Number
                        </label>
                        <input
                          type="tel"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                          placeholder="10-digit mobile number"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#551F3A] mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#551F3A] mb-1">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your store counters, branches, or demo timing..."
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
                      className="neon-cta-hover px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] disabled:opacity-65 text-white font-semibold text-[14.5px] inline-flex items-center gap-2 cursor-pointer"
                    >
                      {sending && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>{sending ? "Sending Message..." : "Send Message"}</span>
                    </button>

                    <p className="text-[11.5px] text-[#723351]/90 leading-relaxed">
                      Your details are used only to respond to your enquiry. Read our{" "}
                      <Link href="/company/privacy" className="underline font-semibold text-[#551F3A]">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                ) : (
                  <div className="bg-[#F9EEF3]/70 border border-[#CC8BA6] rounded-2xl p-6 text-center space-y-2.5">
                    <CheckCircle2 className="w-10 h-10 text-[#904C6B] mx-auto" />
                    <h2 className="text-[20px] font-bold text-[#371024]">Message Sent!</h2>
                    <p className="text-[14px] text-[#551F3A]/85">
                      Thank you, <strong>{name}</strong>. Your message has been emailed to our team.
                    </p>
                  </div>
                )}
                </GlassSurface>
              </ScrollReveal>
            )}

            <div className="pt-2">
              <Link
                href="/"
                className="inline-block px-6 py-2.5 rounded-xl border border-[#CC8BA6] hover:bg-[#F9EEF3] text-[#551F3A] font-semibold text-[14px] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
