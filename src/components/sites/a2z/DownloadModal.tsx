"use client";

import { useState } from "react";
import { Check, CheckCircle2, Copy, Loader2, Monitor, Smartphone, X } from "lucide-react";

interface DownloadModalProps {
  initialPhone?: string;
  onClose: () => void;
}

export function DownloadModal({ initialPhone = "", onClose }: DownloadModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(initialPhone);
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState<"Retail" | "Supermarket" | "Textile">("Retail");
  const [platform, setPlatform] = useState<"Windows Desktop" | "Mobile App" | "Web Browser">(
    "Windows Desktop"
  );
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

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
          sourcePage: typeof window !== "undefined" ? window.location.pathname : "/",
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

      try {
        const existing = JSON.parse(localStorage.getItem("a2z_demo_requests") || "[]");
        existing.push({
          name: name.trim(),
          phone: `+91 ${cleaned}`,
          email: email.trim(),
          businessType,
          platform,
          requestedAt: new Date().toISOString(),
        });
        localStorage.setItem("a2z_demo_requests", JSON.stringify(existing));
      } catch {
        // Ignore storage errors in restricted browsing modes
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending request. Please try again.");
    } finally {
      setSending(false);
    }
  }

  async function handleCopy() {
    const lines = [
      "Atriowings Billing Software Demo Request",
      ...(name.trim() ? [`Name: ${name.trim()}`] : []),
      `Phone: +91 ${phone}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      `Business: ${businessType}`,
      `Preferred Platform: ${platform}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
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
              Request Atriowings Billing Software Demo &amp; Access
            </h2>
            <p className="text-[13.5px] text-[#723351] mb-5">
              Share your details and our team will email or call you back with a live walkthrough.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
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
                  Preferred Platform
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(["Windows Desktop", "Mobile App", "Web Browser"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setPlatform(option)}
                      className={`px-2.5 py-2 rounded-lg text-[12px] font-semibold border transition-colors cursor-pointer ${
                        platform === option
                          ? "bg-[#904C6B] border-[#904C6B] text-white"
                          : "bg-[#E9B1C8]/15 border-[#CC8BA6]/60 text-[#551F3A] hover:border-[#904C6B]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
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
                <span>{sending ? "Sending Request..." : "Request App & Demo"}</span>
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#E9B1C8]/60 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#E9B1C8]/15 border border-[#CC8BA6]/50">
                <Monitor className="w-5 h-5 text-[#904C6B] shrink-0" />
                <div className="text-[12.5px] text-[#723351]">
                  <p className="font-semibold text-[#371024]">Windows Desktop</p>
                  <p>Desktop App</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#E9B1C8]/15 border border-[#CC8BA6]/50">
                <Smartphone className="w-5 h-5 text-[#904C6B] shrink-0" />
                <div className="text-[12.5px] text-[#723351]">
                  <p className="font-semibold text-[#371024]">Mobile App</p>
                  <p>Android App</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#904C6B] mx-auto" />
            <h2 className="text-[20px] font-bold text-[#371024]">Demo Request Sent!</h2>
            <p className="text-[14px] text-[#723351] leading-relaxed">
              Your demo inquiry for <strong>+91 {phone}</strong> ({businessType} · {platform}) has
              been emailed to our team.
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
                <strong>Platform:</strong> {platform}
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#CC8BA6] text-[#551F3A] text-[13.5px] font-semibold hover:bg-[#E9B1C8]/20 transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#904C6B]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? "Copied" : "Copy Details"}</span>
              </button>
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
