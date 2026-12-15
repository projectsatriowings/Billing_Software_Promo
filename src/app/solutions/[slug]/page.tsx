"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { getSolutionPage } from "@/components/sites/a2z/pageContent";
import { SOLUTION_MENU_GROUPS } from "@/components/sites/a2z/data";
import { ThemedIcon } from "@/components/sites/a2z/ThemedIcon";
import { SupermarketPage } from "@/components/sites/a2z/solutions/SupermarketPage";
import { ProvisionLedgerPage } from "@/components/sites/a2z/solutions/ProvisionLedgerPage";
import { DepartmentalStorePage } from "@/components/sites/a2z/solutions/DepartmentalStorePage";
import { ProduceMartPage } from "@/components/sites/a2z/solutions/ProduceMartPage";
import { MiniMartPage } from "@/components/sites/a2z/solutions/MiniMartPage";
import { RetailCommandPage } from "@/components/sites/a2z/solutions/RetailCommandPage";
import { TextileSolutionExperience } from "@/components/sites/a2z/solutions/TextileSolutionExperience";
import { RestaurantSolutionPage } from "@/components/sites/a2z/solutions/RestaurantSolutionPage";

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
          {slug === "supermarket" ? (
            <SupermarketPage onOpenDownload={() => openDownload()} />
          ) : slug === "provision-store" || slug === "kirana" ? (
            <ProvisionLedgerPage onOpenDownload={() => openDownload()} />
          ) : slug === "departmental" ? (
            <DepartmentalStorePage onOpenDownload={() => openDownload()} />
          ) : slug === "fruits-vegetables" ? (
            <ProduceMartPage onOpenDownload={() => openDownload()} />
          ) : slug === "minimart" ? (
            <MiniMartPage onOpenDownload={() => openDownload()} />
          ) : slug === "retail" ? (
            <RetailCommandPage onOpenDownload={() => openDownload()} />
          ) : slug === "clothing" ? (
            <TextileSolutionExperience onOpenDownload={() => openDownload()} />
          ) : slug === "restaurant" ? (
            <RestaurantSolutionPage onOpenDownload={() => openDownload()} />
          ) : (
            <>
          <section className="w-full bg-gradient-to-b from-[#F9EEF3]/75 via-white to-white pt-8 pb-14 md:pb-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="mb-8 text-[13px] text-[#723351] flex flex-wrap items-center gap-2">
                <Link href="/" className="hover:underline font-semibold text-[#904C6B]">
                  Home
                </Link>
                <span>&rsaquo;</span>
                <span className="text-[#904C6B]">{page.category}</span>
                <span>&rsaquo;</span>
                <span className="font-semibold text-[#371024]">{page.title}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#904C6B]">
                    {page.category}
                  </span>
                  <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.13] tracking-[-0.02em]">
                    {page.title}
                  </h1>
                  <p className="text-[16px] font-medium text-[#723351]">{page.subtitle}</p>
                  <p className="text-[15px] text-[#551F3A]/85 leading-[1.7]">
                    {page.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openDownload()}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] transition-colors cursor-pointer"
                    >
                      <span>Request a Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      href="/pricing"
                      className="px-6 py-3.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] font-semibold text-[15px] hover:bg-[#F9EEF3] transition-colors"
                    >
                      View Plans &amp; Pricing
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 flex justify-center">
                  {page.transparentHero ? (
                    <div className="group w-full max-w-[620px]">
                      <img
                        src={page.heroImage}
                        alt={page.title}
                        className="w-full h-auto block object-contain drop-shadow-[0_18px_32px_rgba(55,16,36,0.18)] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </div>
                  ) : (
                    <div className="group w-full rounded-xl overflow-hidden border border-[#E9B1C8]/80 shadow-[0_24px_60px_-16px_rgba(55,16,36,0.22)]">
                      <img
                        src={page.heroImage}
                        alt={page.title}
                        className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Key Capabilities — Horizontal Editorial Columns (No Cards) */}
          <section className="w-full bg-white py-16 md:py-20 border-t border-[#E9B1C8]/80">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024] mb-10">
                Key Capabilities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E9B1C8]/80 border-y border-[#E9B1C8]/80">
                {page.highlights.map((h, idx) => (
                  <div
                    key={h.title}
                    className={`py-7 md:py-8 space-y-2.5 ${
                      idx === 0
                        ? "md:pr-8"
                        : idx === page.highlights.length - 1
                        ? "md:pl-8"
                        : "md:px-8"
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#904C6B]" aria-hidden="true" />
                    <h3 className="text-[18px] font-bold text-[#371024]">{h.title}</h3>
                    <p className="text-[14px] text-[#551F3A]/85 leading-[1.65]">{h.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Full-Width 3 Steps Banner */}
          <section className="w-full bg-[#371024] text-white py-12 md:py-14 border-y border-[#723351]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2.5">
                <h3 className="text-[22px] font-bold">Get Started in 3 Simple Steps</h3>
                <ol className="space-y-1.5 text-[14.5px] text-[#E9B1C8]">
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
                className="px-6 py-3.5 rounded-xl bg-[#E9B1C8] hover:bg-[#CC8BA6] text-[#371024] font-bold text-[14.5px] shrink-0 transition-colors cursor-pointer"
              >
                Book Free Walkthrough
              </button>
            </div>
          </section>

          {/* Explore Other Solutions — Clean Open Directory */}
          <section className="w-full bg-[#F9EEF3]/45 py-14 md:py-18">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#371024] mb-8">
                Explore All Atriowings Billing Software Solutions
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
                {SOLUTION_MENU_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-3">
                    <h3 className="text-[14px] font-bold uppercase tracking-wider text-[#723351] pb-2 border-b border-[#CC8BA6]/60">
                      {group.title}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y sm:divide-y-0">
                      {group.items.map((item) => {
                        const itemHref = item.href ?? `/solutions/${item.slug}`;
                        const isCurrent = !item.href && item.slug === slug;
                        return (
                          <Link
                            key={item.slug}
                            href={itemHref}
                            className={`group flex items-center gap-3 py-3 border-b border-[#E9B1C8]/60 transition-colors ${
                              isCurrent
                                ? "text-[#904C6B] font-bold"
                                : "text-[#371024] hover:text-[#723351]"
                            }`}
                          >
                            <ThemedIcon
                              name={item.icon}
                              className="w-4 h-4 text-[#904C6B] shrink-0"
                            />
                            <span className="text-[14px] font-semibold leading-snug">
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
        </>
      )}
    </PageShell>
  );
}
