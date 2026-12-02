"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, CheckCircle2, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/sites/vyapar/PageShell";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [error, setError] = useState("");

  function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setOtpSent(true);
  }

  function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (otp.trim().length < 4) {
      setError("Please enter the 4-digit OTP sent to your number.");
      return;
    }
    setError("");
    setSignedIn(true);
  }

  return (
    <PageShell>
      <section className="w-full bg-gradient-to-b from-[#E9B1C8]/30 via-[#E9B1C8]/10 to-white py-12 md:py-20">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9B1C8]/35 border border-[#CC8BA6] text-[#723351] text-[13px] font-semibold">
                <Lock className="w-3.5 h-3.5" />
                <span>Secure Business Account</span>
              </span>
              <h1 className="text-[30px] sm:text-[38px] font-extrabold text-[#371024] leading-tight">
                Sign In to Your Vyapar Account
              </h1>
              <p className="text-[15px] text-[#551F3A]/85 leading-relaxed">
                Access your synced invoices, GST reports, customer ledgers, and subscription plan
                from anywhere.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <img
                  src="/sites/vyapar/images/QR-code.webp"
                  alt="Scan QR to sign in"
                  className="w-16 h-16 rounded-xl border border-[#CC8BA6] p-1 bg-white"
                />
                <div className="text-[13px] text-[#551F3A]">
                  <div className="font-bold text-[#371024]">Quick QR Sign-In</div>
                  <div>Open Vyapar Mobile App &rarr; Scan &amp; Connect</div>
                </div>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="bg-white border border-[#CC8BA6] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(55,16,36,0.08)]">
                {signedIn ? (
                  <div className="text-center py-6 space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-[#904C6B] mx-auto" />
                    <h2 className="text-[22px] font-bold text-[#371024]">Welcome Back!</h2>
                    <p className="text-[14px] text-[#551F3A]/85">
                      Signed in as <strong>+91 {phone}</strong>. Your business dashboard and cloud
                      backups are ready.
                    </p>
                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[14.5px]"
                    >
                      <span>Go to Home</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : !otpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <h2 className="text-[20px] font-bold text-[#371024]">Login with Mobile</h2>
                    <div className="flex items-center border border-[#CC8BA6] rounded-xl overflow-hidden focus-within:border-[#904C6B] focus-within:ring-2 focus-within:ring-[#904C6B]/20">
                      <span className="px-3.5 py-3 bg-[#E9B1C8]/20 text-[#551F3A] text-[14px] font-semibold border-r border-[#E9B1C8]">
                        🇮🇳 +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 10-digit mobile number"
                        className="w-full px-3.5 py-3 text-[14.5px] text-[#371024] placeholder:text-[#AE6987] outline-none"
                      />
                    </div>
                    {error && <p className="text-[12.5px] text-[#723351] font-medium">{error}</p>}
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] transition-colors cursor-pointer"
                    >
                      Send OTP
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <h2 className="text-[20px] font-bold text-[#371024]">Enter OTP</h2>
                    <p className="text-[13.5px] text-[#723351]">
                      We sent a verification code to <strong>+91 {phone}</strong>
                    </p>
                    <input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                      placeholder="Enter 4-6 digit OTP"
                      className="w-full px-3.5 py-3 rounded-xl border border-[#CC8BA6] text-[#371024] placeholder:text-[#AE6987] outline-none focus:border-[#904C6B] focus:ring-2 focus:ring-[#904C6B]/20"
                    />
                    {error && <p className="text-[12.5px] text-[#723351] font-medium">{error}</p>}
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#904C6B] hover:bg-[#723351] text-white font-semibold text-[15px] transition-colors cursor-pointer"
                    >
                      Verify &amp; Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="w-full text-[13px] font-semibold text-[#723351] hover:underline cursor-pointer"
                    >
                      Change mobile number
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
