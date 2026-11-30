"use client";

import React from "react";
import { SheetType } from "./sheet-drawer";

interface HudOverlayProps {
  scrollProgress: number;
  onOpenSheet: (sheet: SheetType) => void;
  onScrollToProgress: (targetProgress: number) => void;
}

export const RAD_STAGES = [
  { id: "overview", label: "Overview", target: 0.0, code: "OVYRO METHOD", metric: "5-LAYER SYSTEM" },
  { id: "traffic", label: "01 Traffic", target: 0.2, code: "LAYER 01", metric: "5 TRAFFIC CHANNELS" },
  { id: "rule", label: "02 7-11-4", target: 0.4, code: "LAYER 02", metric: "7 HRS · 11 TOUCHES · 4 LOCS" },
  { id: "youtube", label: "03 YouTube", target: 0.6, code: "LAYER 03", metric: "OWNED TRUST ENGINE" },
  { id: "filter", label: "04 Filter", target: 0.8, code: "LAYER 04", metric: "REVENUE GATE & ROI" },
  { id: "close", label: "05 Close", target: 1.0, code: "LAYER 05", metric: "40-60%+ CLOSE RATE" },
];

export function HudOverlay({
  scrollProgress,
  onOpenSheet,
  onScrollToProgress,
}: HudOverlayProps) {
  const p = Math.max(0, Math.min(1, scrollProgress));

  // Nearest stage index for snap-aligned highlighting
  let activeIndex = Math.round(p * (RAD_STAGES.length - 1));
  activeIndex = Math.max(0, Math.min(RAD_STAGES.length - 1, activeIndex));
  const currentStage = RAD_STAGES[activeIndex];

  return (
    <>
      {/* ---------------------------------------------------- */}
      {/* Top Header: Mark on Left + Minimalist Nav on Right */}
      {/* ---------------------------------------------------- */}
      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-5 md:px-10 md:py-7 pointer-events-none">
        {/* Brand Mark */}
        <div
          className="flex items-center gap-2.5 pointer-events-auto cursor-pointer"
          onClick={() => onScrollToProgress(0)}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#d95f2d] shadow-[0_0_10px_#d95f2d] animate-pulse" />
          <span className="font-semibold tracking-[0.28em] text-sm md:text-base text-[#111015]">
            OVYRO
          </span>
        </div>

        {/* Minimalist Nav Links */}
        <nav className="hidden sm:flex items-center gap-6 md:gap-8 font-mono-apex text-[11px] uppercase tracking-[0.22em] text-[#5c5866] pointer-events-auto">
          <button
            onClick={() => onOpenSheet("architecture")}
            className="hover:text-[#111015] transition-colors cursor-pointer"
          >
            Architecture
          </button>
          <button
            onClick={() => onOpenSheet("simulator")}
            className="hover:text-[#111015] transition-colors cursor-pointer"
          >
            7-11-4 Rule
          </button>
          <button
            onClick={() => onOpenSheet("calculator")}
            className="hover:text-[#111015] transition-colors cursor-pointer"
          >
            ROI Model
          </button>
          <button
            onClick={() => onOpenSheet("evidence")}
            className="hover:text-[#111015] transition-colors cursor-pointer"
          >
            Wins (30)
          </button>
          <button
            onClick={() => onOpenSheet("kickoff")}
            className="text-[#111015] hover:text-[#d95f2d] inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full border border-[#e6e3dd] bg-white/90 hover:border-[#d95f2d] transition-all cursor-pointer shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#d95f2d]" />
            Initiate Call
          </button>
        </nav>

        {/* Mobile Nav Button */}
        <div className="sm:hidden pointer-events-auto">
          <button
            onClick={() => onOpenSheet("kickoff")}
            className="font-mono-apex text-[10px] uppercase tracking-[0.2em] text-[#111015] py-1.5 px-3 rounded-full border border-[#e6e3dd] bg-white shadow-sm"
          >
            Apply
          </button>
        </div>
      </header>

      {/* ---------------------------------------------------- */}
      {/* Right RAD Funnel Layer Rail */}
      {/* ---------------------------------------------------- */}
      <nav className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-end gap-3.5 font-mono-apex text-[10px] uppercase tracking-[0.24em] text-[#8c8896] pointer-events-auto">
        {RAD_STAGES.map((s, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={s.id}
              onClick={() => onScrollToProgress(s.target)}
              className={`flex items-center gap-3 group transition-all duration-300 py-1 cursor-pointer ${
                isActive ? "text-[#111015] font-semibold" : "hover:text-[#111015] text-[#8c8896]"
              }`}
            >
              <span
                className={`transition-all duration-300 ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-80"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#d95f2d] shadow-[0_0_8px_#d95f2d] scale-125"
                    : "bg-[#e6e3dd] group-hover:bg-[#8c8896]"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* ---------------------------------------------------- */}
      {/* Bottom RAD Funnel Telemetry Ribbon */}
      {/* ---------------------------------------------------- */}
      <div className="fixed bottom-5 sm:bottom-6 left-0 right-0 z-20 flex justify-center pointer-events-none px-4">
        <div className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#e6e3dd] bg-white/90 backdrop-blur-md font-mono-apex text-[9px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#5c5866] pointer-events-auto whitespace-nowrap shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <span className="text-[#d95f2d] font-semibold">{currentStage.code}</span>
          <span className="text-[#e6e3dd]">·</span>
          <span className="text-[#111015] font-medium">{currentStage.metric}</span>
          <span className="hidden sm:inline text-[#e6e3dd]">·</span>
          <span className="hidden sm:inline text-[#8c8896]">
            {activeIndex < RAD_STAGES.length - 1 ? "SCROLL TO NEXT LAYER" : "READY TO DEPLOY"}
          </span>
        </div>
      </div>
    </>
  );
}
