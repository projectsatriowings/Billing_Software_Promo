"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  Camera,
  Check,
  ChevronDown,
  FileCheck,
  Heart,
  Minus,
  Monitor,
  ScanText,
  Smartphone,
  Sparkles,
  Tag,
  TrendingUp,
  Upload,
  Wallet,
} from "lucide-react";
import { PageShell } from "@/components/sites/a2z/PageShell";
import { EditionDownloadModal } from "@/components/sites/a2z/EditionDownloadModal";
import {
  ADDON_CATALOGUE,
  AddonItem,
  BILLING_CONFIG,
  BillingPeriod,
  FEATURE_COMPARISON_GROUPS,
  FeatureAvailability,
  formatRupees,
  PlanId,
  PRICING_FAQS,
  PRICING_TAX_NOTE,
  SUBSCRIPTION_PLANS,
  TRIAL_DURATION_DAYS,
} from "@/lib/pricingConfig";

function AddonIcon({ iconKey }: { iconKey: AddonItem["iconKey"] }) {
  const props = { className: "w-5 h-5", "aria-hidden": true as const };
  switch (iconKey) {
    case "smartphone":
      return <Smartphone {...props} />;
    case "camera":
      return <Camera {...props} />;
    case "monitor":
      return <Monitor {...props} />;
    case "briefcase":
      return <Briefcase {...props} />;
    case "scan-text":
      return <ScanText {...props} />;
    case "trending-up":
      return <TrendingUp {...props} />;
    case "heart":
      return <Heart {...props} />;
    case "upload":
      return <Upload {...props} />;
    case "tag":
      return <Tag {...props} />;
    case "file-check":
      return <FileCheck {...props} />;
    case "arrow-left-right":
      return <ArrowLeftRight {...props} />;
    case "wallet":
      return <Wallet {...props} />;
  }
}

function ComparisonCell({
  value,
  isProColumn = false,
}: {
  value: FeatureAvailability;
  isProColumn?: boolean;
}) {
  if (value === "included") {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#E9B1C8]/35 text-[#723351]">
        <Check className="w-4 h-4" aria-label="Included" />
      </span>
    );
  }
  if (value === "unavailable") {
    return (
      <span className="inline-flex items-center justify-center text-[#CC8BA6]">
        <Minus className="w-4 h-4" aria-label="Not included" />
      </span>
    );
  }
  if (value === "addon") {
    return (
      <span className="inline-block text-[11.5px] font-semibold text-[#723351] bg-[#F9EEF3] border border-[#E9B1C8] px-2.5 py-0.5 rounded-full whitespace-nowrap">
        Optional Add-on
      </span>
    );
  }
  return (
    <span
      className={`text-[13px] font-semibold ${
        isProColumn ? "text-[#723351]" : "text-[#371024]"
      }`}
    >
      {value}
    </span>
  );
}

export function PricingClient() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("standard");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activePlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan) ?? SUBSCRIPTION_PLANS[0];

  function handlePlanSelect(planId: PlanId) {
    setSelectedPlan(planId);
    // Prevent duplicate purchases: drop any selected add-ons already included in the chosen plan
    setSelectedAddonIds((prev) =>
      prev.filter((id) => {
        const addon = ADDON_CATALOGUE.find((a) => a.id === id);
        return addon ? !addon.includedInPlans.includes(planId) : false;
      })
    );
  }

  function toggleAddon(addon: AddonItem) {
    if (addon.includedInPlans.includes(selectedPlan)) return;
    setSelectedAddonIds((prev) =>
      prev.includes(addon.id) ? prev.filter((id) => id !== addon.id) : [...prev, addon.id]
    );
  }

  const selectedAddons = ADDON_CATALOGUE.filter(
    (addon) => selectedAddonIds.includes(addon.id) && !addon.includedInPlans.includes(selectedPlan)
  );
  const addonsEstimatedTotal = selectedAddons.reduce(
    (sum, addon) => sum + (billingPeriod === "monthly" ? addon.monthlyPrice : addon.yearlyPrice),
    0
  );
  const basePlanPrice =
    billingPeriod === "monthly" ? activePlan.monthlyPrice : activePlan.yearlyPrice;
  const [editionModalPlan, setEditionModalPlan] = useState<string | null>(null);

  return (
    <PageShell>
      {(openDownload) => (
        <>
          {/* Phase 4 & 5: Pricing Hero + Billing Toggle + Three Plan Cards */}
          <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white pt-6 pb-14 md:pb-20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="text-[13px] text-[#723351] mb-8 flex items-center gap-2"
              >
                <Link href="/" className="hover:underline font-medium">
                  Home
                </Link>
                <span aria-hidden="true">&rsaquo;</span>
                <span className="font-semibold text-[#371024]">Plans &amp; Pricing</span>
              </nav>

              {/* Hero Copy */}
              <div className="text-center max-w-[780px] mx-auto space-y-4 mb-9">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  TRANSPARENT PRICING
                </span>
                <h1 className="text-[32px] sm:text-[42px] font-extrabold text-[#371024] leading-[1.15] tracking-[-0.02em]">
                  Simple Plans for Every Stage of Your Business
                </h1>
                <p className="text-[15.5px] sm:text-[16.5px] text-[#551F3A]/85 leading-relaxed">
                  Start with essential billing and inventory tools, upgrade as your business grows,
                  and add the features you need.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F9EEF3] border border-[#E9B1C8] px-4 py-1.5 text-[13px] font-semibold text-[#551F3A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#904C6B]" aria-hidden="true" />
                  <span>Every plan includes a {TRIAL_DURATION_DAYS}-day free trial</span>
                </div>
              </div>

              {/* Phase 3: Monthly / Yearly Toggle */}
              <div className="flex flex-col items-center gap-2.5 mb-10">
                <div
                  role="group"
                  aria-label="Billing frequency"
                  className="inline-flex rounded-2xl bg-white border border-[#CC8BA6] p-1.5 shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setBillingPeriod("monthly")}
                    aria-pressed={billingPeriod === "monthly"}
                    className={`px-5 py-2.5 rounded-xl text-[14px] font-semibold transition-all cursor-pointer ${
                      billingPeriod === "monthly"
                        ? "bg-[#904C6B] text-white shadow-xs"
                        : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    {BILLING_CONFIG.monthlyLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingPeriod("yearly")}
                    aria-pressed={billingPeriod === "yearly"}
                    className={`px-5 py-2.5 rounded-xl text-[14px] font-semibold transition-all cursor-pointer ${
                      billingPeriod === "yearly"
                        ? "bg-[#904C6B] text-white shadow-xs"
                        : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    {BILLING_CONFIG.yearlyLabel}
                  </button>
                </div>

                {billingPeriod === "yearly" && (
                  <p className="text-[13px] font-semibold text-[#723351]">
                    {BILLING_CONFIG.yearlyOfferText}
                  </p>
                )}
              </div>

              {/* Three Plan Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1120px] mx-auto items-stretch">
                {SUBSCRIPTION_PLANS.map((plan) => {
                  const displayPrice =
                    billingPeriod === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
                  const periodSuffix = billingPeriod === "monthly" ? "/month" : "/year";
                  const isFeatured = plan.featured;

                  return (
                    <div
                      key={plan.id}
                      className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 ease-out ${
                        isFeatured
                          ? "bg-white border-2 border-[#904C6B] shadow-[0_18px_40px_-10px_rgba(144,76,107,0.25)] hover:-translate-y-1"
                          : "bg-white border border-[#E9B1C8] shadow-[0_8px_24px_-8px_rgba(55,16,36,0.08)] hover:-translate-y-1 hover:border-[#904C6B]"
                      }`}
                    >
                      <div>
                        {/* Badge & Name */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11.5px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                              isFeatured
                                ? "bg-[#904C6B] text-white"
                                : "bg-[#F9EEF3] text-[#723351] border border-[#E9B1C8]"
                            }`}
                          >
                            {plan.badge}
                          </span>
                          {billingPeriod === "yearly" && (
                            <span className="text-[11.5px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                              Save {formatRupees(plan.yearlySavings)}
                            </span>
                          )}
                        </div>

                        <h2 className="text-[24px] font-extrabold text-[#371024] mt-4">
                          {plan.name}
                        </h2>
                        <p className="text-[13.5px] text-[#551F3A]/85 mt-1 min-h-[40px]">
                          {plan.shortDescription}
                        </p>

                        {/* Price */}
                        <div className="mt-5 pb-5 border-b border-[#E9B1C8]/60">
                          <div className="flex items-baseline gap-1">
                            <span className="text-[38px] font-extrabold text-[#371024] tabular-nums">
                              {formatRupees(displayPrice)}
                            </span>
                            <span className="text-[14px] font-medium text-[#723351]">
                              {periodSuffix}
                            </span>
                          </div>
                          {billingPeriod === "yearly" ? (
                            <p className="text-[12px] text-[#723351] mt-1">
                              Billed annually ({formatRupees(plan.monthlyPrice)}/month if billed
                              monthly)
                            </p>
                          ) : (
                            <p className="text-[12px] text-[#723351] mt-1">
                              Or {formatRupees(plan.yearlyPrice)}/year (save{" "}
                              {formatRupees(plan.yearlySavings)})
                            </p>
                          )}
                        </div>

                        {/* Plan Limits */}
                        <div className="mt-5 grid grid-cols-2 gap-2">
                          {plan.quickLimits.map((limit) => (
                            <div
                              key={limit}
                              className="rounded-xl bg-[#FDF8FA] border border-[#E9B1C8]/80 px-3 py-2 text-[12.5px] font-semibold text-[#371024]"
                            >
                              {limit}
                            </div>
                          ))}
                        </div>

                        {/* Key Included Features */}
                        <div className="mt-5 space-y-2.5">
                          <div className="text-[12.5px] font-bold uppercase tracking-wider text-[#723351]">
                            {plan.featureHeading}
                          </div>
                          <ul className="space-y-2.5 text-[13.5px] text-[#551F3A]">
                            {plan.cardFeatures.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <Check
                                  className="w-4 h-4 text-[#904C6B] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-7 pt-4 space-y-2.5">
                        <button
                          type="button"
                          onClick={() => setEditionModalPlan(plan.name)}
                          className={`w-full py-3.5 rounded-xl font-semibold text-[14.5px] transition-colors cursor-pointer ${
                            isFeatured
                              ? "bg-[#904C6B] hover:bg-[#723351] text-white shadow-[0_6px_18px_rgba(114,51,81,0.25)]"
                              : "bg-[#371024] hover:bg-[#551F3A] text-white"
                          }`}
                        >
                          {plan.ctaLabel}
                        </button>
                        <a
                          href="#compare-features"
                          className="block text-center text-[13px] font-semibold text-[#904C6B] hover:underline py-1"
                        >
                          View all features &darr;
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Phase 6: Complete Feature Comparison */}
          <section
            id="compare-features"
            className="w-full bg-white py-14 md:py-20 border-t border-[#E9B1C8]"
          >
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[720px] mx-auto mb-10 space-y-2.5">
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
                  Compare All Features
                </h2>
                <p className="text-[14px] text-[#723351]">
                  Optional add-ons are available at an additional charge. Availability depends on
                  your selected plan.
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8] shadow-xs">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#371024] text-white text-[14px] font-bold">
                      <th className="p-4 w-[40%]">Features</th>
                      <th className="p-4 text-center w-[20%]">Standard</th>
                      <th className="p-4 text-center w-[20%] bg-[#904C6B]">Pro</th>
                      <th className="p-4 text-center w-[20%]">Premium</th>
                    </tr>
                  </thead>
                  <tbody className="text-[14px]">
                    {FEATURE_COMPARISON_GROUPS.map((group) => (
                      <Fragment key={group.id}>
                        <tr className="bg-[#F9EEF3] border-t border-[#E9B1C8]">
                          <th
                            colSpan={4}
                            scope="colgroup"
                            className="px-4 py-3 text-[13px] font-extrabold uppercase tracking-wider text-[#723351]"
                          >
                            {group.title}
                          </th>
                        </tr>
                        {group.rows.map((row) => (
                          <tr
                            key={row.feature}
                            className="border-t border-[#E9B1C8]/60 hover:bg-[#FDF8FA] transition-colors"
                          >
                            <td className="px-4 py-3.5 font-medium text-[#371024]">
                              {row.feature}
                            </td>
                            <td className="px-4 py-3.5 text-center">
                              <ComparisonCell value={row.standard} />
                            </td>
                            <td className="px-4 py-3.5 text-center bg-[#FDF8FA]/70">
                              <ComparisonCell value={row.pro} isProColumn />
                            </td>
                            <td className="px-4 py-3.5 text-center">
                              <ComparisonCell value={row.premium} />
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Phase 7: Optional Paid Add-ons */}
          <section className="w-full bg-[#FDF8FA] py-14 md:py-20 border-t border-[#E9B1C8]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center max-w-[760px] mx-auto mb-8 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  Modular Capabilities
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
                  Customize Your Plan with Add-ons
                </h2>
                <p className="text-[15px] text-[#551F3A]/85">
                  Need more functionality? Add only the tools your business needs without upgrading
                  your entire subscription. {PRICING_TAX_NOTE}
                </p>
              </div>

              {/* Plan Selector & Synced Monthly/Yearly Toggle */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-[1040px] mx-auto mb-8 bg-white border border-[#E9B1C8] rounded-2xl p-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="text-[12.5px] font-bold uppercase tracking-wider text-[#723351] mr-1">
                    Your Plan:
                  </span>
                  {SUBSCRIPTION_PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => handlePlanSelect(plan.id)}
                      className={`px-4 py-2 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
                        selectedPlan === plan.id
                          ? "bg-[#904C6B] border-[#904C6B] text-white"
                          : "bg-[#FDF8FA] border-[#E9B1C8] text-[#551F3A] hover:border-[#904C6B]"
                      }`}
                    >
                      {plan.name}
                    </button>
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Add-on billing frequency"
                  className="inline-flex rounded-xl bg-[#FDF8FA] border border-[#CC8BA6] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setBillingPeriod("monthly")}
                    className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                      billingPeriod === "monthly"
                        ? "bg-[#904C6B] text-white"
                        : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingPeriod("yearly")}
                    className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                      billingPeriod === "yearly"
                        ? "bg-[#904C6B] text-white"
                        : "text-[#551F3A] hover:text-[#904C6B]"
                    }`}
                  >
                    Yearly (×10)
                  </button>
                </div>
              </div>

              {/* Add-ons Display: Clean Summary for Premium, Compact Table + Summary Bar for Standard/Pro */}
              {selectedPlan === "premium" ? (
                <div className="max-w-[820px] mx-auto bg-white border border-[#E9B1C8] rounded-3xl p-8 text-center space-y-4 shadow-xs">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-[21px] font-extrabold text-[#371024]">
                    All 12 Add-on Features Are Included in Premium
                  </h3>
                  <p className="text-[14.5px] text-[#551F3A]/85 max-w-[620px] mx-auto leading-relaxed">
                    Premium ({formatRupees(activePlan.monthlyPrice)}/mo or{" "}
                    {formatRupees(activePlan.yearlyPrice)}/yr) includes POS Camera Scanner, Customer
                    Screen, Wholesale Billing, Photo to Excel (OCR), Stock Insights, Expense
                    Management, Customer Loyalty, and Unlimited Product Uploads—no separate paid
                    add-ons needed.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setEditionModalPlan(activePlan.name)}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] transition-colors cursor-pointer"
                    >
                      <span>Start 7-Day Free Trial</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="max-w-[1040px] mx-auto space-y-6">
                  {/* Compact Add-on Pricing Table */}
                  <div className="overflow-x-auto rounded-2xl border border-[#E9B1C8] bg-white shadow-xs">
                    <table className="w-full min-w-[720px] text-left border-collapse">
                      <thead>
                        <tr className="bg-[#371024] text-white text-[13px] font-bold uppercase tracking-wider">
                          <th className="py-3.5 px-5 w-[42%]">Add-on Feature</th>
                          <th className="py-3.5 px-4 w-[24%]">Usage / Allowance</th>
                          <th className="py-3.5 px-4 text-right w-[18%]">
                            {billingPeriod === "monthly" ? "Monthly Price" : "Yearly Price"}
                          </th>
                          <th className="py-3.5 px-5 text-right w-[16%]">Select</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E9B1C8]/60 text-[13.5px]">
                        {ADDON_CATALOGUE.map((addon) => {
                          const isIncluded = addon.includedInPlans.includes(selectedPlan);
                          const isSelected = !isIncluded && selectedAddonIds.includes(addon.id);
                          const activeAddonPrice =
                            billingPeriod === "monthly" ? addon.monthlyPrice : addon.yearlyPrice;
                          const periodLabel = billingPeriod === "monthly" ? "/mo" : "/yr";

                          return (
                            <tr
                              key={addon.id}
                              onClick={() => !isIncluded && toggleAddon(addon)}
                              className={`transition-colors ${
                                isIncluded
                                  ? "bg-[#FDF8FA]/50"
                                  : isSelected
                                  ? "bg-[#F9EEF3]/80 cursor-pointer"
                                  : "hover:bg-[#FDF8FA] cursor-pointer"
                              }`}
                            >
                              <td className="py-3.5 px-5">
                                <div className="flex items-start gap-3">
                                  <span
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                                      isSelected
                                        ? "bg-[#904C6B] text-white"
                                        : "bg-[#E9B1C8]/30 text-[#904C6B]"
                                    }`}
                                  >
                                    <AddonIcon iconKey={addon.iconKey} />
                                  </span>
                                  <div>
                                    <div className="font-bold text-[#371024]">{addon.name}</div>
                                    <div className="text-[12px] text-[#551F3A]/80 leading-snug mt-0.5">
                                      {addon.description}
                                    </div>
                                  </div>
                                </div>
                              </td>

                              <td className="py-3.5 px-4 text-[12.5px] text-[#551F3A]">
                                <div>{addon.usageCondition}</div>
                                {addon.extraUsagePolicy && (
                                  <div className="text-[11px] text-[#723351] mt-0.5">
                                    {addon.extraUsagePolicy}
                                  </div>
                                )}
                              </td>

                              <td className="py-3.5 px-4 text-right tabular-nums">
                                <div className="font-extrabold text-[#371024] text-[15px]">
                                  {formatRupees(activeAddonPrice)}
                                  <span className="text-[11.5px] font-medium text-[#723351]">
                                    {periodLabel}
                                  </span>
                                </div>
                                <div className="text-[11px] text-[#723351]/85">
                                  {billingPeriod === "monthly"
                                    ? `${formatRupees(addon.yearlyPrice)}/yr`
                                    : `${formatRupees(addon.monthlyPrice)}/mo`}
                                </div>
                              </td>

                              <td className="py-3.5 px-5 text-right">
                                {isIncluded ? (
                                  <span className="inline-flex items-center gap-1 text-[12px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full whitespace-nowrap">
                                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Included</span>
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleAddon(addon);
                                    }}
                                    aria-pressed={isSelected}
                                    className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                      isSelected
                                        ? "bg-[#904C6B] text-white"
                                        : "border border-[#CC8BA6] text-[#371024] bg-white hover:border-[#904C6B]"
                                    }`}
                                  >
                                    {isSelected ? "Added ✓" : "+ Add"}
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Clean Horizontal Estimate Bar */}
                  <div className="bg-white border-2 border-[#904C6B] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                      <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                        <div>
                          <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#723351]">
                            Base Plan ({activePlan.name})
                          </div>
                          <div className="text-[22px] font-extrabold text-[#371024] tabular-nums">
                            {formatRupees(basePlanPrice)}
                            <span className="text-[13px] font-medium text-[#723351]">
                              {billingPeriod === "monthly" ? "/mo" : "/yr"}
                            </span>
                          </div>
                        </div>

                        <div className="h-10 w-px bg-[#E9B1C8] hidden sm:block" aria-hidden="true" />

                        <div>
                          <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#723351]">
                            Estimated Add-ons ({selectedAddons.length} selected)
                          </div>
                          <div className="text-[22px] font-extrabold text-[#904C6B] tabular-nums">
                            {formatRupees(addonsEstimatedTotal)}
                            <span className="text-[13px] font-medium text-[#723351]">
                              {billingPeriod === "monthly" ? "/mo" : "/yr"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          openDownload({
                            selectedPlan: activePlan.name,
                            billingPeriod: billingPeriod === "monthly" ? "Monthly" : "Yearly",
                            selectedAddons: selectedAddons.map(
                              (addon) =>
                                `${addon.name} (${formatRupees(
                                  billingPeriod === "monthly"
                                    ? addon.monthlyPrice
                                    : addon.yearlyPrice
                                )}${billingPeriod === "monthly" ? "/mo" : "/yr"} - ${
                                  addon.usageCondition
                                })`
                            ),
                          })
                        }
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px] shadow-[0_6px_18px_rgba(114,51,81,0.25)] transition-colors cursor-pointer shrink-0"
                      >
                        <span>Enquire About Add-ons</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {selectedAddons.length > 0 && (
                      <div className="pt-3 border-t border-[#E9B1C8]/60 flex flex-wrap gap-2">
                        {selectedAddons.map((addon) => (
                          <span
                            key={addon.id}
                            className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#F9EEF3] text-[#371024] border border-[#E9B1C8] px-3 py-1 rounded-full"
                          >
                            <span>{addon.name}</span>
                            <span className="text-[#904C6B]">
                              (
                              {formatRupees(
                                billingPeriod === "monthly" ? addon.monthlyPrice : addon.yearlyPrice
                              )}
                              )
                            </span>
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="text-[12px] text-[#723351]">{PRICING_TAX_NOTE}</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Phase 8: 7-Day Free Trial */}
          <section className="w-full bg-white py-14 md:py-18 border-t border-[#E9B1C8]">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="bg-[#371024] text-white rounded-3xl p-8 sm:p-10 shadow-[0_12px_30px_rgba(55,16,36,0.18)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-[680px]">
                  <span className="inline-block text-[11.5px] font-bold uppercase tracking-widest text-[#371024] bg-[#E9B1C8] px-3 py-1 rounded-full">
                    {TRIAL_DURATION_DAYS}-Day Free Trial
                  </span>
                  <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-tight">
                    Experience Atriowings Free for {TRIAL_DURATION_DAYS} Days
                  </h2>
                  <p className="text-[15px] text-[#E9B1C8]/90 leading-relaxed">
                    Explore the billing and inventory features before choosing the right
                    subscription for your business. Available for Standard, Pro, and Premium.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditionModalPlan("7-Day Free Trial")}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E9B1C8] hover:bg-[#CC8BA6] text-[#371024] font-bold text-[15px] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Start 7-Day Free Trial</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openDownload()}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#E9B1C8]/60 hover:bg-[#551F3A] text-white font-semibold text-[15px] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Request a Demo</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Phase 9: FAQ Section */}
          <section className="w-full bg-[#E9B1C8]/15 py-14 md:py-18 border-t border-[#E9B1C8]">
            <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-10">
              <div className="text-center mb-10 space-y-3">
                <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#723351] bg-white border border-[#E9B1C8] px-3.5 py-1 rounded-full">
                  Common Questions
                </span>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#371024]">
                  Pricing &amp; Plan FAQs
                </h2>
              </div>

              <div className="space-y-3.5">
                {PRICING_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <div
                      key={faq.q}
                      className={`bg-white border rounded-2xl overflow-hidden transition-colors ${
                        isOpen ? "border-[#904C6B]" : "border-[#E9B1C8] hover:border-[#904C6B]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FDF8FA]"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`text-[12px] font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                              isOpen
                                ? "bg-[#904C6B] text-white"
                                : "bg-[#E9B1C8]/35 text-[#723351]"
                            }`}
                          >
                            {num}
                          </span>
                          <h3 className="text-[15.5px] font-semibold text-[#371024]">{faq.q}</h3>
                        </div>
                        <ChevronDown
                          className={`w-4.5 h-4.5 text-[#904C6B] shrink-0 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-3 ml-0 sm:ml-[50px] text-[14px] text-[#551F3A]/85 leading-relaxed border-t border-[#E9B1C8]/40">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
          {editionModalPlan && (
            <EditionDownloadModal
              planLabel={editionModalPlan}
              onClose={() => setEditionModalPlan(null)}
              onRequestDemo={() => openDownload()}
            />
          )}
        </>
      )}
    </PageShell>
  );
}
