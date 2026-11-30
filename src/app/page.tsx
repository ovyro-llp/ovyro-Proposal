"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from "@/components/smooth-scroll-provider";
import { StatementsOverlay } from "@/components/statements-overlay";
import { HudOverlay, OVYRO_STAGES } from "@/components/hud-overlay";
import { SheetDrawer, SheetType } from "@/components/sheet-drawer";

const ThreeEngine = dynamic(
  () => import("@/components/three-engine").then((mod) => mod.ThreeEngine),
  { ssr: false }
);

const SNAP_POINTS = OVYRO_STAGES.map((s) => s.target);

function MainContent() {
  const { scrollProgress, lenis } = useSmoothScroll();
  const [activeSheet, setActiveSheet] = useState<SheetType>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSnappingRef = useRef(false);

  const handleScrollToProgress = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(1, target));
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = clamped * maxScroll;

      isSnappingRef.current = true;
      if (lenis) {
        lenis.scrollTo(targetY, {
          duration: 0.75,
          onComplete: () => {
            isSnappingRef.current = false;
          },
        });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
        setTimeout(() => {
          isSnappingRef.current = false;
        }, 750);
      }
    },
    [lenis]
  );

  // Smooth snap scrolling after wheel/trackpad/touch settles
  useEffect(() => {
    if (activeSheet || isSnappingRef.current) return;

    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
    }

    snapTimerRef.current = setTimeout(() => {
      // Find nearest snap waypoint
      let nearest = SNAP_POINTS[0];
      let minDist = Infinity;
      for (const pt of SNAP_POINTS) {
        const d = Math.abs(scrollProgress - pt);
        if (d < minDist) {
          minDist = d;
          nearest = pt;
        }
      }

      // Snap if we are between stages
      if (minDist > 0.008 && minDist < 0.055) {
        handleScrollToProgress(nearest);
      }
    }, 130);

    return () => {
      if (snapTimerRef.current) {
        clearTimeout(snapTimerRef.current);
      }
    };
  }, [scrollProgress, activeSheet, handleScrollToProgress]);

  // Keyboard ArrowDown / ArrowUp stage snapping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeSheet) return;
      const currentIdx = Math.round(scrollProgress * (SNAP_POINTS.length - 1));

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        const nextIdx = Math.min(SNAP_POINTS.length - 1, currentIdx + 1);
        handleScrollToProgress(SNAP_POINTS[nextIdx]);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        const prevIdx = Math.max(0, currentIdx - 1);
        handleScrollToProgress(SNAP_POINTS[prevIdx]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scrollProgress, activeSheet, handleScrollToProgress]);

  return (
    <div className="relative min-h-screen bg-[#f8f7f5] text-[#111015] overflow-x-hidden w-full selection:bg-[#d95f2d] selection:text-white">
      {/* Fixed Full-Screen 3D RAD Funnel World */}
      <ThreeEngine />

      {/* Pinned Scrollytelling Statements Overlay */}
      <StatementsOverlay
        scrollProgress={scrollProgress}
        onOpenSheet={setActiveSheet}
      />

      {/* RAD Funnel HUD (Header, Layer Rail, Bottom Telemetry) */}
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

      {/* 6 Snap-Aligned Full-Viewport Scroll Stages (600vh total) */}
      <div className="w-full pointer-events-none" aria-hidden="true">
        {SNAP_POINTS.map((pt) => (
          <div key={pt} className="w-full h-screen snap-start snap-always" />
        ))}
      </div>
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
