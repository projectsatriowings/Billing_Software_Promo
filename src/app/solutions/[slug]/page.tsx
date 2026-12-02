"use client";

import { use } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/sites/vyapar/PageShell";
import { getSolutionPage } from "@/components/sites/vyapar/pageContent";

export default function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const page = getSolutionPage(slug);

  return (
    <PageShell>
      <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-[13px] text-[#723351] mb-8 flex items-center gap-2">
            <Link href="/" className="hover:underline font-medium">
              Home
            </Link>
            <span>&rsaquo;</span>
            <span className="text-[#904C6B]">{page.category}</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#371024]">{page.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-[#E9B1C8]/35 px-3 py-1 rounded-full">
                {page.category}
              </span>
              <h1 className="text-[30px] sm:text-[40px] font-extrabold text-[#371024] leading-[1.15]">
                {page.title}
              </h1>
              <p className="text-[16px] font-medium text-[#723351]">{page.subtitle}</p>
              <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">{page.description}</p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/desktop"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] transition-colors"
                >
                  <span>Try Free on Desktop &amp; Mobile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-xl border border-[#904C6B] text-[#723351] font-semibold text-[15px] hover:bg-[#E9B1C8]/20 transition-colors"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <img
                src={page.heroImage}
                alt={page.title}
                className="w-full max-w-[480px] h-auto rounded-3xl border border-[#E9B1C8] bg-white p-3 shadow-[0_12px_32px_rgba(55,16,36,0.08)] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="w-full bg-white py-14 md:py-20 border-t border-[#E9B1C8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024] text-center mb-10">
            Key Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.highlights.map((h) => (
              <div
                key={h.title}
                className="bg-[#E9B1C8]/15 border border-[#CC8BA6]/70 rounded-2xl p-6 space-y-2"
              >
                <CheckCircle2 className="w-6 h-6 text-[#904C6B]" />
                <h3 className="text-[17px] font-bold text-[#371024]">{h.title}</h3>
                <p className="text-[14px] text-[#551F3A]/80 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#371024] text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-[20px] font-bold">Get Started in 3 Simple Steps</h3>
              <ol className="space-y-1 text-[14px] text-[#E9B1C8]">
                {page.steps.map((s, i) => (
                  <li key={s}>
                    {i + 1}. {s}
                  </li>
                ))}
              </ol>
            </div>
            <Link
              href="/login"
              className="px-6 py-3 rounded-xl bg-[#E9B1C8] hover:bg-[#CC8BA6] text-[#371024] font-bold text-[14.5px] shrink-0 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
