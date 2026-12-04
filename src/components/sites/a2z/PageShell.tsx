"use client";

import { useState } from "react";
import { A2ZHeader } from "./A2ZHeader";
import { A2ZFooter } from "./PlatformsIndustriesAndFaq";
import { DownloadModal, DownloadModalEnquiryContext } from "./DownloadModal";
import { PromoBannerModal } from "./PromoBannerModal";

export type OpenDownloadArg =
  | string
  | (DownloadModalEnquiryContext & { phone?: string });

interface PageShellProps {
  children: React.ReactNode | ((openDownload: (arg?: OpenDownloadArg) => void) => React.ReactNode);
}

export function PageShell({ children }: PageShellProps) {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [prefilledPhone, setPrefilledPhone] = useState("");
  const [enquiryContext, setEnquiryContext] = useState<DownloadModalEnquiryContext | undefined>(
    undefined
  );

  function openDownload(arg?: OpenDownloadArg) {
    if (typeof arg === "string") {
      setPrefilledPhone(arg);
      setEnquiryContext(undefined);
    } else if (arg && typeof arg === "object") {
      setPrefilledPhone(arg.phone ?? "");
      setEnquiryContext({
        selectedPlan: arg.selectedPlan,
        billingPeriod: arg.billingPeriod,
        selectedAddons: arg.selectedAddons,
      });
    } else {
      setPrefilledPhone("");
      setEnquiryContext(undefined);
    }
    setDownloadModalOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#371024] overflow-x-hidden">
      <A2ZHeader onOpenDownload={() => openDownload()} />
      <main className="flex-1">
        {typeof children === "function" ? children(openDownload) : children}
      </main>
      <A2ZFooter />
      <PromoBannerModal
        isDownloadModalOpen={downloadModalOpen}
        onRequestDemo={() => openDownload()}
      />
      {downloadModalOpen && (
        <DownloadModal
          key={`${prefilledPhone}-${enquiryContext?.selectedPlan ?? ""}-${enquiryContext?.selectedAddons?.join(",") ?? ""}`}
          initialPhone={prefilledPhone}
          enquiryContext={enquiryContext}
          onClose={() => setDownloadModalOpen(false)}
        />
      )}
    </div>
  );
}
