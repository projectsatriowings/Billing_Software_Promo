"use client";

import { useState } from "react";
import { A2ZHeader } from "./A2ZHeader";
import { DownloadModal } from "./DownloadModal";
import { HeroSection } from "./HeroSection";
import {
  LocalIndiaSection,
  JourneySection,
  MultiDeviceSection,
  FeaturesSection,
} from "./StoryAndFeaturesSections";
import {
  BillingSolutionSection,
  SetupSection,
  GuideAndImpactSection,
  SmartGrowthSection,
  MultiLanguageSection,
  PublicationsSection,
} from "./SolutionsAndGrowthSections";
import {
  IndustriesSection,
  MobileAppSection,
  WhoCanUseSection,
  FaqSection,
  A2ZFooter,
} from "./IndustriesFaqAndFooter";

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
        <LocalIndiaSection />
        <JourneySection />
        <MultiDeviceSection />
        <FeaturesSection />
        <BillingSolutionSection />
        <SetupSection />
        <GuideAndImpactSection />
        <SmartGrowthSection />
        <MultiLanguageSection />
        <PublicationsSection />
        <IndustriesSection />
        <MobileAppSection onOpenDownload={() => openDownload()} />
        <WhoCanUseSection />
        <FaqSection onOpenDownload={() => openDownload()} />
      </main>
      <A2ZFooter />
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
