"use client";

import { useState } from "react";
import { A2ZHeader } from "./A2ZHeader";
import { A2ZFooter } from "./PlatformsIndustriesAndFaq";
import { DownloadModal } from "./DownloadModal";
import { PromoBannerModal } from "./PromoBannerModal";

interface PageShellProps {
  children: React.ReactNode | ((openDownload: (phone?: string) => void) => React.ReactNode);
}

export function PageShell({ children }: PageShellProps) {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [prefilledPhone, setPrefilledPhone] = useState("");

  function openDownload(phone = "") {
    setPrefilledPhone(phone);
    setDownloadModalOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#371024] overflow-x-hidden">
      <A2ZHeader onOpenDownload={openDownload} />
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
          key={prefilledPhone}
          initialPhone={prefilledPhone}
          onClose={() => setDownloadModalOpen(false)}
        />
      )}
    </div>
  );
}
