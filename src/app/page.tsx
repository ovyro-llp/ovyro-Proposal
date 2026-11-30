"use client";

import React from "react";
import dynamic from "next/dynamic";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { HudOverlay } from "@/components/hud-overlay";
import { Navbar } from "@/components/navbar";
import { HeroBand } from "@/components/hero-band";
import { TrustGapSection } from "@/components/trust-gap-section";
import { Rule7114Simulator } from "@/components/rule-7114-simulator";
import { FunnelArchitecture } from "@/components/funnel-architecture";
import { YoutubeMoat } from "@/components/youtube-moat";
import { FortressPillars } from "@/components/fortress-pillars";
import { AcquisitionRoiCalculator } from "@/components/acquisition-roi-calculator";
import { DeliverySystem } from "@/components/delivery-system";
import { ProofGallery } from "@/components/proof-gallery";
import { TestimonialsVault } from "@/components/testimonials-vault";
import { ProposalCalculator } from "@/components/proposal-calculator";
import { Footer } from "@/components/footer";

const ThreeEngine = dynamic(
  () => import("@/components/three-engine").then((mod) => mod.ThreeEngine),
  { ssr: false }
);

export default function ProposalPage() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#060608] text-slate-100 selection:bg-indigo-600 selection:text-white overflow-x-hidden w-full max-w-[100vw]">
        {/* Background 3D WebGL Canvas Engine */}
        <ThreeEngine />

        {/* HUD Telemetry Edge Markers & Altitude Quick-Jump */}
        <HudOverlay />

        {/* Main Content Layers */}
        <div className="relative z-10 flex flex-col w-full max-w-[100vw] overflow-x-hidden">
          {/* 1. Header Navigation */}
          <Navbar />

          {/* 2. Wide Hero Band with 3D Core Focus */}
          <div id="hero">
            <HeroBand />
          </div>

          {/* 3. The 1-Hour Funnel Failure */}
          <div id="trust-gap">
            <TrustGapSection />
          </div>

          {/* 4. Google 7-11-4 Behavioral Rule Interactive Simulator */}
          <div id="simulator">
            <Rule7114Simulator />
          </div>

          {/* 5. Master Interactive SVG Funnel Architecture Canvas */}
          <div id="interactive-funnel">
            <FunnelArchitecture />
          </div>

          {/* 6. The YouTube Trust Moat */}
          <div id="youtube-moat">
            <YoutubeMoat />
          </div>

          {/* 7. The 6 Fortress Pillars */}
          <div id="pillars">
            <FortressPillars />
          </div>

          {/* 8. Interactive Industry-Specific Acquisition & ROI Forecast Calculator */}
          <div id="roi-calculator">
            <AcquisitionRoiCalculator />
          </div>

          {/* 9. 14-30 Day Done-For-You Delivery Roadmap & Client Conveyor */}
          <div id="delivery-system">
            <DeliverySystem />
          </div>

          {/* 10. Verified Case Studies & Platform Dashboards */}
          <div id="proof-gallery">
            <ProofGallery />
          </div>

          {/* 11. 30 Authentic Client Wins & RTB Proof Archive with Lightbox */}
          <div id="proof-archive">
            <TestimonialsVault />
          </div>

          {/* 12. Proposal Scope & Application Intake */}
          <div id="proposal-calculator">
            <ProposalCalculator />
          </div>

          {/* 13. Minimal Footer */}
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
