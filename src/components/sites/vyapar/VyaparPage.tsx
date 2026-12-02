"use client";

import { useState } from "react";
import { VyaparHeader } from "./VyaparHeader";
import { DownloadModal } from "./DownloadModal";
import { HeroSection } from "./HeroSection";
import {
  LocalIndiaSection,
  JourneySection,
  MultiDeviceSection,
  TestimonialsSection,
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
  VyaparFooter,
} from "./IndustriesFaqAndFooter";

export function VyaparPage() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [prefilledPhone, setPrefilledPhone] = useState("");

  function openDownload(phone = "") {
    setPrefilledPhone(phone);
    setDownloadModalOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#371024]">
      <VyaparHeader onOpenDownload={openDownload} />
      <main className="flex-1">
        <HeroSection onOpenDownload={openDownload} />
        <LocalIndiaSection />
        <JourneySection />
        <MultiDeviceSection />
        <TestimonialsSection />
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
      <VyaparFooter />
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
