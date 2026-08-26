import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { BaseInfrastructureSection } from "@/components/sections/BaseInfrastructureSection";
import { BenchmarkSection } from "@/components/sections/BenchmarkSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { PreOrderBenefitsSection } from "@/components/sections/PreOrderBenefitsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FeedbackSection } from "@/components/sections/FeedbackSection";
import { PressSection } from "@/components/sections/PressSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { InfoSection } from "@/components/sections/InfoSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function HomePage() {
  return (
    <>
      {/* Schema.org Structured Data */}
      <JsonLd />
      <ScrollReveal />

      {/* 1. Header (Sticky with Topbar & Dropdown) */}
      <Header />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1 flex flex-col">
        {/* 2. Hero Section (Dark, 2-column asymmetric, seamless chip image) */}
        <HeroSection />

        {/* 3. Pricing Section (Light, 4 plans, popular tag) */}
        <PricingSection />

        {/* 4. Technology Section (Dark, H3 zigzag layout) */}
        <TechnologySection />

        {/* 5. Base Infrastructure Section (Light, 6 grid cards) */}
        <BaseInfrastructureSection />

        {/* 6. Benchmark Section (Dark, 2 columns, slider + synced explanation) */}
        <BenchmarkSection />

        {/* 7. Benefits Section (Light, 6 general service benefits) */}
        <BenefitsSection />

        {/* 8. Pre-order Benefits Section (Early bird incentives & 30% discount) */}
        <PreOrderBenefitsSection />

        {/* 9. Timeline Section (October official release timeline) */}
        <TimelineSection />

        {/* 10. Feedback Section (Infinite marquee of real reviews) */}
        <FeedbackSection />

        {/* 11. Press Section (Infinite marquee of verified media coverage) */}
        <PressSection />

        {/* 12. FAQ Section (2-column accordion with 16 policy-backed questions) */}
        <FaqSection />

        {/* 13. CTA Footer Banner (High conversion pre-order action box) */}
        <CtaSection />

        {/* 14. SEO Info Section (1000-1500 words article with fade & toggle) */}
        <InfoSection />
      </main>

      <FloatingContact />

      {/* 15. Footer (5 columns, single-line links, company details) */}
      <Footer />
    </>
  );
}
