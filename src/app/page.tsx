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
  const stageIndexRef = useRef(0);

  // Keep current stage index synced with scrollProgress
  useEffect(() => {
    if (!isSnappingRef.current) {
      stageIndexRef.current = Math.max(
        0,
        Math.min(SNAP_POINTS.length - 1, Math.round(scrollProgress * (SNAP_POINTS.length - 1)))
      );
    }
  }, [scrollProgress]);

  const handleScrollToStage = useCallback(
    (index: number) => {
      const clampedIdx = Math.max(0, Math.min(SNAP_POINTS.length - 1, index));
      const target = SNAP_POINTS[clampedIdx];
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = target * maxScroll;

      stageIndexRef.current = clampedIdx;
      isSnappingRef.current = true;

      if (lenis) {
        lenis.scrollTo(targetY, {
          duration: 0.72,
          lock: true,
        });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }

      setTimeout(() => {
        isSnappingRef.current = false;
      }, 760);
    },
    [lenis]
  );

  const handleScrollToProgress = useCallback(
    (target: number) => {
      const idx = Math.round(Math.max(0, Math.min(1, target)) * (SNAP_POINTS.length - 1));
      handleScrollToStage(idx);
    },
    [handleScrollToStage]
  );

  // Directional wheel-step snap scrolling (one flick = clean snap to next/prev stage)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (activeSheet) return;
      // Ignore horizontal trackpad swipes
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;

      e.preventDefault();

      if (isSnappingRef.current) return;
      if (Math.abs(e.deltaY) < 10) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const nextIdx = Math.max(0, Math.min(SNAP_POINTS.length - 1, stageIndexRef.current + dir));
      if (nextIdx !== stageIndexRef.current) {
        handleScrollToStage(nextIdx);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [activeSheet, handleScrollToStage]);

  // Settle-snap fallback for touch / scrollbar drag
  useEffect(() => {
    if (activeSheet || isSnappingRef.current) return;

    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
    }

    snapTimerRef.current = setTimeout(() => {
      const nearestIdx = Math.max(
        0,
        Math.min(SNAP_POINTS.length - 1, Math.round(scrollProgress * (SNAP_POINTS.length - 1)))
      );
      const dist = Math.abs(scrollProgress - SNAP_POINTS[nearestIdx]);
      if (dist > 0.008) {
        handleScrollToStage(nearestIdx);
      }
    }, 180);

    return () => {
      if (snapTimerRef.current) {
        clearTimeout(snapTimerRef.current);
      }
    };
  }, [scrollProgress, activeSheet, handleScrollToStage]);

  // Keyboard ArrowDown / ArrowUp stage snapping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeSheet) return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        handleScrollToStage(stageIndexRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        handleScrollToStage(stageIndexRef.current - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSheet, handleScrollToStage]);

  return (
    <div className="relative min-h-screen bg-[#f8f7f5] text-[#111015] overflow-x-hidden w-full selection:bg-[#d95f2d] selection:text-white">
      {/* Fixed Full-Screen 3D OVYRO Method World */}
      <ThreeEngine />

      {/* Pinned Scrollytelling Statements Overlay */}
      <StatementsOverlay
        scrollProgress={scrollProgress}
        onOpenSheet={setActiveSheet}
      />

      {/* OVYRO Telemetry HUD (Header, Chapter Rail, Bottom Pill) */}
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

      {/* 10 Full-Viewport Scroll Stages (1000vh total) */}
      <div className="w-full pointer-events-none" aria-hidden="true">
        {SNAP_POINTS.map((pt) => (
          <div key={pt} className="w-full h-screen" />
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
