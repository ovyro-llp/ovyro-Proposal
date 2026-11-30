"use client";

import React from "react";
import { SheetType } from "./sheet-drawer";

interface HudOverlayProps {
  scrollProgress: number;
  onOpenSheet: (sheet: SheetType) => void;
  onScrollToProgress: (targetProgress: number) => void;
}

const STAGES = [
  { id: "base", label: "Base", target: 0.0, alt: "1,200 M", stageName: "BASE" },
  { id: "flaw", label: "01 Flaw", target: 0.24, alt: "2,600 M", stageName: "01 TRUST GAP" },
  { id: "law", label: "02 Law", target: 0.42, alt: "4,100 M", stageName: "02 7-11-4 RULE" },
  { id: "moat", label: "03 Moat", target: 0.60, alt: "5,800 M", stageName: "03 YOUTUBE MOAT" },
  { id: "econ", label: "04 Economics", target: 0.78, alt: "7,200 M", stageName: "04 ROI MODEL" },
  { id: "summit", label: "Summit", target: 0.95, alt: "8,800 M", stageName: "SUMMIT" },
];

export function HudOverlay({
  scrollProgress,
  onOpenSheet,
  onScrollToProgress,
}: HudOverlayProps) {
  const p = Math.max(0, Math.min(1, scrollProgress));

  // Determine current active stage
  let activeIndex = 0;
  if (p >= 0.88) activeIndex = 5;
  else if (p >= 0.70) activeIndex = 4;
  else if (p >= 0.52) activeIndex = 3;
  else if (p >= 0.34) activeIndex = 2;
  else if (p >= 0.16) activeIndex = 1;
  else activeIndex = 0;

  const currentStage = STAGES[activeIndex];
  const calculatedAltitude = Math.round(1200 + p * 7600).toLocaleString();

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
      {/* Right Altitude Rail */}
      {/* ---------------------------------------------------- */}
      <nav className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-end gap-3 font-mono-apex text-[10px] uppercase tracking-[0.25em] text-[#8c8896] pointer-events-auto">
        {STAGES.map((s, idx) => {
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
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-70"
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
      {/* Bottom HUD Telemetry Ribbon */}
      {/* ---------------------------------------------------- */}
      <div className="fixed bottom-5 sm:bottom-6 left-0 right-0 z-20 flex justify-center pointer-events-none px-4">
        <div className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#e6e3dd] bg-white/90 backdrop-blur-md font-mono-apex text-[9px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.24em] text-[#5c5866] pointer-events-auto whitespace-nowrap shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <span className="text-[#111015] font-medium">ALT {calculatedAltitude} M</span>
          <span className="text-[#e6e3dd]">·</span>
          <span className="text-[#d95f2d] font-medium">{currentStage.stageName}</span>
          <span className="text-[#e6e3dd]">·</span>
          <span className="text-[#8c8896]">
            {p > 0.92 ? "AT SUMMIT" : "SCROLL TO ASCEND"}
          </span>
        </div>
      </div>
    </>
  );
}
