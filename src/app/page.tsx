"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from "@/components/smooth-scroll-provider";
import { StatementsOverlay } from "@/components/statements-overlay";
import { HudOverlay } from "@/components/hud-overlay";
import { SheetDrawer, SheetType } from "@/components/sheet-drawer";

const ThreeEngine = dynamic(
  () => import("@/components/three-engine").then((mod) => mod.ThreeEngine),
  { ssr: false }
);

function MainContent() {
  const { scrollProgress, lenis } = useSmoothScroll();
  const [activeSheet, setActiveSheet] = useState<SheetType>(null);

  const handleScrollToProgress = useCallback(
    (target: number) => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = target * maxScroll;
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 1.4 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    },
    [lenis]
  );

  return (
    <div className="relative min-h-screen bg-[#08070a] text-[#edeae6] overflow-x-hidden w-full selection:bg-[#e0794f] selection:text-[#08070a]">
      {/* Fixed Full-Screen WebGL 3D World */}
      <ThreeEngine />

      {/* Pinned Scrollytelling Statements Overlay */}
      <StatementsOverlay
        scrollProgress={scrollProgress}
        onOpenSheet={setActiveSheet}
      />

      {/* Apex HUD (Header, Altitude Rail, Bottom Telemetry) */}
      <HudOverlay
        scrollProgress={scrollProgress}
        onOpenSheet={setActiveSheet}
        onScrollToProgress={handleScrollToProgress}
      />

      {/* Slide-Over Deep Dive Sheet Drawers */}
      <SheetDrawer
        activeSheet={activeSheet}
        onClose={() => setActiveSheet(null)}
        onOpenSheet={setActiveSheet}
      />

      {/* Tall Scroll Proxy (Drives the 3D ascension journey) */}
      <div className="w-full h-[650vh] pointer-events-none" aria-hidden="true" />
    </div>
  );
}

export default function ProposalPage() {
  return (
    <SmoothScrollProvider>
      <MainContent />
    </SmoothScrollProvider>
  );
}
