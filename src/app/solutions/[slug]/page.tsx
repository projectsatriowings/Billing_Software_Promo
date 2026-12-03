"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { getSolutionPage } from "@/components/sites/a2z/pageContent";
import { SOLUTION_MENU_GROUPS } from "@/components/sites/a2z/data";
import { ThemedIcon } from "@/components/sites/a2z/ThemedIcon";

export default function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const page = getSolutionPage(slug);

  return (
    <PageShell>
      {(openDownload) => (
        <>
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-[13px] text-[#723351] mb-8 flex flex-wrap items-center gap-2">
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
                  <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">
                    {page.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openDownload()}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Request App &amp; Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      href="/pricing"
                      className="px-6 py-3.5 rounded-xl border border-[#904C6B] text-[#723351] font-semibold text-[15px] hover:bg-[#E9B1C8]/20 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      View Plans &amp; Pricing
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center">
                  <div className="group relative w-full max-w-[560px] rounded-3xl p-3 sm:p-4 bg-gradient-to-br from-[#280919] via-[#551F3A] to-[#904C6B] shadow-[0_22px_48px_-14px_rgba(55,16,36,0.38)] overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-14 w-44 h-44 rounded-full bg-[#E9B1C8]/25 blur-3xl"
                    />
                    <div className="relative rounded-2xl overflow-hidden bg-white ring-1 ring-white/25 shadow-[0_16px_38px_-10px_rgba(15,3,9,0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
                      <div className="flex items-center justify-between px-3.5 py-2 bg-[#1E0712] text-white border-b border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
                        </div>
                        <span className="text-[11px] font-medium text-[#E9B1C8]">
                          app.a2zbilling.in/{page.slug}
                        </span>
                      </div>
                      <img
                        src={page.heroImage}
                        alt={page.title}
                        className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Key Capabilities */}
          <section className="w-full bg-white py-14 md:py-20 border-t border-[#E9B1C8]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#371024] text-center mb-10">
                Key Capabilities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {page.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="group bg-[#F9EEF3]/55 border border-[#CC8BA6]/70 rounded-2xl p-6 space-y-2.5 hover:-translate-y-1.5 hover:border-[#904C6B] hover:bg-white hover:shadow-[0_14px_30px_-8px_rgba(144,76,107,0.18)] transition-all duration-300 ease-out"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#E9B1C8]/35 text-[#904C6B] flex items-center justify-center transition-all duration-300 group-hover:bg-[#904C6B] group-hover:text-white group-hover:scale-110">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-[17px] font-bold text-[#371024] group-hover:text-[#723351] transition-colors">
                      {h.title}
                    </h3>
                    <p className="text-[14px] text-[#551F3A]/80 leading-relaxed">{h.desc}</p>
                  </div>
                ))}
              </div>

              {/* 3 Steps Banner */}
              <div className="mt-12 rounded-3xl bg-[#371024] text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_12px_30px_rgba(55,16,36,0.18)]">
                <div className="space-y-2">
                  <h3 className="text-[20px] font-bold">Get Started in 3 Simple Steps</h3>
                  <ol className="space-y-1.5 text-[14px] text-[#E9B1C8]">
                    {page.steps.map((s, i) => (
                      <li key={s}>
                        {i + 1}. {s}
                      </li>
                    ))}
                  </ol>
                </div>
                <button
                  type="button"
                  onClick={() => openDownload()}
                  className="px-6 py-3 rounded-xl bg-[#E9B1C8] hover:bg-[#CC8BA6] text-[#371024] font-bold text-[14.5px] shrink-0 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  Book Free Walkthrough
                </button>
              </div>
            </div>
          </section>

          {/* Explore Other Solutions */}
          <section className="w-full bg-[#F9EEF3]/55 py-12 md:py-16 border-t border-[#E9B1C8]/70">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#371024] text-center mb-8">
                Explore All A2Z Billing Solutions
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {SOLUTION_MENU_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="bg-white border border-[#E9B1C8] rounded-2xl p-6 space-y-4"
                  >
                    <h3 className="text-[15px] font-bold text-[#723351]">{group.title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {group.items.map((item) => {
                        const isCurrent = item.slug === slug;
                        return (
                          <Link
                            key={item.slug}
                            href={`/solutions/${item.slug}`}
                            className={`group flex items-center gap-3 p-2.5 rounded-xl border transition-all duration-200 ${
                              isCurrent
                                ? "bg-[#904C6B] border-[#904C6B] text-white"
                                : "bg-[#FDF8FA] border-[#E9B1C8]/70 text-[#371024] hover:border-[#904C6B] hover:bg-[#F9EEF3]"
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                isCurrent
                                  ? "bg-white/20 text-white"
                                  : "bg-[#E9B1C8]/35 text-[#904C6B] group-hover:bg-[#904C6B] group-hover:text-white"
                              }`}
                            >
                              <ThemedIcon name={item.icon} className="w-4 h-4" />
                            </span>
                            <span className="text-[13.5px] font-semibold leading-snug">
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
          </section>
        </>
      )}
    </PageShell>
  );
}
