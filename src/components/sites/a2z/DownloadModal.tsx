"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, X } from "lucide-react";

export interface DownloadModalEnquiryContext {
  selectedPlan?: string;
  billingPeriod?: string;
  selectedAddons?: string[];
}

interface DownloadModalProps {
  initialPhone?: string;
  enquiryContext?: DownloadModalEnquiryContext;
  onClose: () => void;
}

export function DownloadModal({
  initialPhone = "",
  enquiryContext,
  onClose,
}: DownloadModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(initialPhone);
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState<"Retail" | "Supermarket" | "Textile">("Retail");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["Windows Desktop"]);
  const platformSummary = selectedPlatforms.join(", ");
  const [website, setWebsite] = useState("");
  const [formLoadedAt] = useState(() => Date.now());
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [submitted, onClose]);

  function togglePlatform(option: string) {
    setSelectedPlatforms((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!platformSummary) {
      setError("Please select at least one preferred platform.");
      return;
    }
    const platform = platformSummary;

    setError("");
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "demo",
          name: name.trim(),
          phone: cleaned,
          email: email.trim(),
          businessType,
          platform,
          selectedPlan: enquiryContext?.selectedPlan,
          billingPeriod: enquiryContext?.billingPeriod,
          selectedAddons: enquiryContext?.selectedAddons,
          sourcePage: typeof window !== "undefined" ? window.location.pathname : "/",
          website,
          formLoadedAt,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to send demo request right now. Please try again.");
        setSending(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending request. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#371024]/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[480px] max-h-[92dvh] overflow-y-auto bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#CC8BA6]/60"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 p-1.5 rounded-full text-[#904C6B] hover:bg-[#E9B1C8]/25 hover:text-[#371024] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <h2 className="text-[22px] font-bold text-[#371024] mb-1.5 pr-6">
              Request a Live Demo of Atriowings Billing Software
            </h2>
            <p className="text-[13.5px] text-[#723351] mb-4">
              Share your details and our team will email or call you back with a live walkthrough.
            </p>

            {(enquiryContext?.selectedPlan ||
              (enquiryContext?.selectedAddons && enquiryContext.selectedAddons.length > 0)) && (
              <div className="mb-4 rounded-xl bg-[#FDF8FA] border border-[#E9B1C8] p-3.5 text-[12.5px] text-[#371024] space-y-1.5">
                {enquiryContext.selectedPlan && (
                  <div>
                    <span className="font-semibold text-[#723351]">Plan:</span>{" "}
                    <strong>{enquiryContext.selectedPlan}</strong>
                    {enquiryContext.billingPeriod ? ` (${enquiryContext.billingPeriod})` : ""}
                  </div>
                )}
                {enquiryContext.selectedAddons && enquiryContext.selectedAddons.length > 0 && (
                  <div>
                    <div className="font-semibold text-[#723351] mb-1">
                      Selected Add-ons ({enquiryContext.selectedAddons.length}):
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-[#551F3A]">
                      {enquiryContext.selectedAddons.map((addon) => (
                        <li key={addon}>{addon}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="demo-website">Website</label>
                <input
                  id="demo-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name / Store Name (optional)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[14px] outline-none text-[#371024] placeholder:text-[#AE6987] focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
              />

              <div className="flex items-center border border-[#CC8BA6] rounded-xl overflow-hidden focus-within:border-[#904C6B] focus-within:ring-2 focus-within:ring-[#904C6B]/20">
                <span className="px-3.5 py-2.5 bg-[#E9B1C8]/20 text-[#551F3A] text-[14px] font-semibold border-r border-[#E9B1C8]">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full px-3.5 py-2.5 text-[14.5px] outline-none text-[#371024] placeholder:text-[#AE6987]"
                />
              </div>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address (optional, for reply)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CC8BA6] text-[14px] outline-none text-[#371024] placeholder:text-[#AE6987] focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
              />

              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#723351] mb-1.5">
                  Business Type
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(["Retail", "Supermarket", "Textile"] as const).map((biz) => (
                    <button
                      key={biz}
                      type="button"
                      onClick={() => setBusinessType(biz)}
                      className={`px-2.5 py-2 rounded-lg text-[12px] font-semibold border transition-colors cursor-pointer ${
                        businessType === biz
                          ? "bg-[#371024] border-[#371024] text-white"
                          : "bg-[#F9EEF3]/70 border-[#CC8BA6]/60 text-[#551F3A] hover:border-[#904C6B]"
                      }`}
                    >
                      {biz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#723351] mb-1.5">
                  Preferred Platform <span className="normal-case font-normal text-[#904C6B]">(select one or more)</span>
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(["Windows Desktop", "Mobile App", "Web Browser"] as const).map((option) => {
                    const isSelected = selectedPlatforms.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => togglePlatform(option)}
                        className={`px-2.5 py-2 rounded-lg text-[12px] font-semibold border transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#904C6B] border-[#904C6B] text-white"
                            : "bg-[#E9B1C8]/15 border-[#CC8BA6]/60 text-[#551F3A] hover:border-[#904C6B]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p className="text-[12.5px] text-[#723351] bg-[#F9EEF3] border border-[#CC8BA6] rounded-xl px-3 py-2 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] disabled:opacity-65 text-white font-semibold text-[15px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {sending && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{sending ? "Sending Request..." : "Request a Demo"}</span>
              </button>

              <p className="text-[11.5px] text-[#723351]/90 text-center leading-relaxed">
                Your details are used only to respond to your enquiry. Read our{" "}
                <Link href="/company/privacy" onClick={onClose} className="underline font-semibold text-[#551F3A]">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#904C6B] mx-auto" />
            <h2 className="text-[20px] font-bold text-[#371024]">Demo Request Sent!</h2>
            <p className="text-[14px] text-[#723351] leading-relaxed">
              Thank you for your interest in Atriowings Billing Software! Your demo request has
              been received. Our team will contact you shortly.
            </p>
            <div className="text-[13px] text-[#551F3A] bg-[#E9B1C8]/15 border border-[#CC8BA6]/50 rounded-xl p-3 text-left space-y-1">
              {name.trim() && (
                <p>
                  <strong>Name:</strong> {name.trim()}
                </p>
              )}
              <p>
                <strong>Phone:</strong> +91 {phone}
              </p>
              {email.trim() && (
                <p>
                  <strong>Email:</strong> {email.trim()}
                </p>
              )}
              <p>
                <strong>Business:</strong> {businessType}
              </p>
              <p>
                <strong>Platform:</strong> {platformSummary}
              </p>
            </div>
            <p className="text-[12px] text-[#904C6B]">
              Closing automatically in 5 seconds...
            </p>
            <div className="flex items-center justify-center pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
