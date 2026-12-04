"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const isToolsRoute = pathname === "/tools" || (pathname?.startsWith("/tools/") ?? false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [prefilledPhone, setPrefilledPhone] = useState("");
  const [enquiryContext, setEnquiryContext] = useState<DownloadModalEnquiryContext | undefined>(
    undefined
  );

  function handleToolsKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (!isToolsRoute) return;
    if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;

    const target = e.target as HTMLElement | null;
    if (!target) return;

    const tag = target.tagName;
    if (tag !== "INPUT" && tag !== "SELECT") return;
    if (tag === "INPUT") {
      const inputType = (target as HTMLInputElement).type;
      if (
        inputType === "checkbox" ||
        inputType === "radio" ||
        inputType === "submit" ||
        inputType === "button" ||
        inputType === "file"
      ) {
        return;
      }
    }

    const selector = [
      'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="file"]):not([disabled])',
      "select:not([disabled])",
    ].join(", ");

    const fields = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(selector)).filter(
      (el) => el.getClientRects().length > 0 && el.tabIndex !== -1
    );

    const currentIndex = fields.indexOf(target);
    if (currentIndex !== -1 && currentIndex + 1 < fields.length) {
      e.preventDefault();
      fields[currentIndex + 1].focus();
    } else if (currentIndex === fields.length - 1) {
      const resultsEl =
        e.currentTarget.querySelector<HTMLElement>("[data-tool-results]") ??
        e.currentTarget.querySelector<HTMLElement>('[aria-live="polite"]');
      if (resultsEl) {
        e.preventDefault();
        resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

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
      <main className="flex-1" onKeyDown={handleToolsKeyDown}>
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
