"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Handshake, TrendingUp, Headphones, Award } from "lucide-react";
import { PageShell } from "@/components/sites/vyapar/PageShell";

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Recurring Commissions",
    desc: "Earn attractive margins on every new license sale and yearly renewal across your territory.",
  },
  {
    icon: Headphones,
    title: "Dedicated Partner Manager",
    desc: "Get marketing collateral, product demos, and priority onboarding support for your clients.",
  },
  {
    icon: Award,
    title: "Trusted by 1.5 Cr+ Businesses",
    desc: "Represent India's highest-rated GST billing software with strong brand recognition.",
  },
];

export default function PartnerPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) return;
    setSubmitted(true);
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9B1C8]/35 border border-[#CC8BA6] text-[#723351] text-[13px] font-semibold">
                <Handshake className="w-4 h-4" />
                <span>Vyapar Channel Partner Program</span>
              </span>
              <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15]">
                Grow Your Income by Partnering with Vyapar
              </h1>
              <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                Join 5,000+ Chartered Accountants, IT resellers, POS hardware dealers, and
                business consultants helping Indian MSMEs digitize their billing.
              </p>

              <div className="space-y-4 pt-2">
                {BENEFITS.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div key={b.title} className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#904C6B] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-[16px] font-bold text-[#371024]">{b.title}</h3>
                        <p className="text-[13.5px] text-[#551F3A]/80">{b.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-[#CC8BA6] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(55,16,36,0.08)]">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-[22px] font-bold text-[#371024]">
                      Become a Vyapar Partner
                    </h2>
                    <p className="text-[13.5px] text-[#723351]">
                      Fill in your details and our partner onboarding team will reach out within 24
                      hours.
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
                        placeholder="e.g. Jaipur, Rajasthan"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] transition-colors cursor-pointer"
                    >
                      Submit Partner Application
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#904C6B] mx-auto" />
                    <h2 className="text-[22px] font-bold text-[#371024]">
                      Application Received!
                    </h2>
                    <p className="text-[14px] text-[#551F3A]/85">
                      Thank you, <strong>{name}</strong>. Our regional partner manager will contact
                      you at <strong>+91 {phone}</strong> shortly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
