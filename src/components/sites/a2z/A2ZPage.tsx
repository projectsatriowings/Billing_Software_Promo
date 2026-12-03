"use client";

import { useState } from "react";
import { A2ZHeader } from "./A2ZHeader";
import { DownloadModal } from "./DownloadModal";
import { PromoBannerModal } from "./PromoBannerModal";
import { HeroSection } from "./HeroSection";
import { ProductOverviewSection } from "./ProductOverviewSection";
import { WorkflowAndFeaturesSection } from "./WorkflowAndFeaturesSection";
import { AppShowcaseSection } from "./AppShowcaseSection";
import {
  PlatformsAndIndustriesSection,
  FaqSection,
  A2ZFooter,
} from "./PlatformsIndustriesAndFaq";

export function A2ZPage() {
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
        <HeroSection onOpenDownload={openDownload} />
        <ProductOverviewSection />
        <WorkflowAndFeaturesSection />
        <AppShowcaseSection />
        <PlatformsAndIndustriesSection onOpenDownload={() => openDownload()} />
        <FaqSection onOpenDownload={() => openDownload()} />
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
