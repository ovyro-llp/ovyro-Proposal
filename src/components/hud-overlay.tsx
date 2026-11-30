"use client";

import React from "react";
import { SheetType } from "./sheet-drawer";

interface HudOverlayProps {
  scrollProgress: number;
  onOpenSheet: (sheet: SheetType) => void;
  onScrollToProgress: (targetProgress: number) => void;
}

export const OVYRO_STAGES = [
  { id: "overview", label: "Overview", target: 0 / 9, code: "OVYRO METHOD", metric: "10-STEP BLUEPRINT" },
  { id: "trust-gap", label: "01 1-Hr Flaw", target: 1 / 9, code: "TOPIC 01", metric: "85% FUNNEL LEAKAGE" },
  { id: "traffic", label: "02 Traffic", target: 2 / 9, code: "TOPIC 02", metric: "5 ENTRY CHANNELS" },
  { id: "rule", label: "03 7-11-4", target: 3 / 9, code: "TOPIC 03", metric: "7 HRS · 11 TOUCHES · 4 LOCS" },
  { id: "youtube", label: "04 YouTube", target: 4 / 9, code: "TOPIC 04", metric: "$0 MARGINAL RETARGETING" },
  { id: "pillars", label: "05 Pillars", target: 5 / 9, code: "TOPIC 05", metric: "6 FORTRESS MOATS" },
  { id: "roi", label: "06 Filter & ROI", target: 6 / 9, code: "TOPIC 06", metric: "50%+ OPERATING MARGINS" },
  { id: "delivery", label: "07 Delivery", target: 7 / 9, code: "TOPIC 07", metric: "14-30 DAY TURNKEY BUILD" },
  { id: "proof", label: "08 Proof (30)", target: 8 / 9, code: "TOPIC 08", metric: "30+ VERIFIED CLIENT WINS" },
  { id: "close", label: "09 Order Call", target: 9 / 9, code: "TOPIC 09", metric: "40-60%+ CLOSE RATE" },
];

export function HudOverlay({
  scrollProgress,
  onOpenSheet,
  onScrollToProgress,
}: HudOverlayProps) {
  const p = Math.max(0, Math.min(1, scrollProgress));

  let activeIndex = Math.round(p * (OVYRO_STAGES.length - 1));
  activeIndex = Math.max(0, Math.min(OVYRO_STAGES.length - 1, activeIndex));
  const currentStage = OVYRO_STAGES[activeIndex];

  return (
    <>
      {/* ---------------------------------------------------- */}
      {/* Top Header: Mark on Left + Minimalist Nav on Right */}
      {/* ---------------------------------------------------- */}
      <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-5 md:px-10 md:py-6 pointer-events-none">
        <div
          className="flex items-center gap-2 pointer-events-auto cursor-pointer"
          onClick={() => onScrollToProgress(0)}
        >
          <img
            src="/images/ovyro-logo.jpg"
            alt="OVYRO Logo"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border border-[#e6e3dd] bg-white shadow-sm"
          />
          <span className="font-semibold tracking-[0.28em] text-sm md:text-base text-[#111015]">
            OVYRO
          </span>
        </div>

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
      {/* Right Chapter Rail (Compact Edge-Hugging) */}
      {/* ---------------------------------------------------- */}
      <nav className="fixed right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-end gap-2.5 font-mono-apex text-[9.5px] uppercase tracking-[0.2em] text-[#8c8896] pointer-events-auto">
        {OVYRO_STAGES.map((s, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={s.id}
              onClick={() => onScrollToProgress(s.target)}
              className={`flex items-center gap-2.5 group transition-all duration-300 py-0.5 cursor-pointer ${
                isActive ? "text-[#111015] font-semibold" : "hover:text-[#111015] text-[#8c8896]"
              }`}
            >
              <span
                className={`transition-all duration-300 bg-[#f8f7f5]/85 px-1.5 py-0.5 rounded ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-90"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#d95f2d] shadow-[0_0_8px_#d95f2d] scale-125"
                    : "bg-[#d6d1c9] group-hover:bg-[#8c8896]"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* ---------------------------------------------------- */}
      {/* Bottom Telemetry Ribbon */}
      {/* ---------------------------------------------------- */}
      <div className="fixed bottom-5 sm:bottom-6 left-0 right-0 z-20 flex justify-center pointer-events-none px-4">
        <div className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#e6e3dd] bg-white/95 backdrop-blur-md font-mono-apex text-[9px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#5c5866] pointer-events-auto whitespace-nowrap shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <span className="text-[#d95f2d] font-semibold">{currentStage.code}</span>
          <span className="text-[#e6e3dd]">·</span>
          <span className="text-[#111015] font-medium">{currentStage.metric}</span>
          <span className="hidden sm:inline text-[#e6e3dd]">·</span>
          <span className="hidden sm:inline text-[#8c8896]">
            STEP {activeIndex + 1} / {OVYRO_STAGES.length}
          </span>
        </div>
      </div>
    </>
  );
}
