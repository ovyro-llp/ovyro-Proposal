"use client";

import React from "react";
import { SheetType } from "./sheet-drawer";
import { ArrowUpRight } from "lucide-react";

interface StatementsOverlayProps {
  scrollProgress: number;
  onOpenSheet: (sheet: SheetType) => void;
}

function calculateStageVisibility(
  progress: number,
  start: number,
  peakStart: number,
  peakEnd: number,
  end: number
) {
  if (progress < start || progress > end) {
    return {
      opacity: 0,
      transform: "translateY(24px)",
      pointerEvents: "none" as const,
      visibility: "hidden" as const,
    };
  }

  let opacity = 0;
  let translateY = 0;

  if (progress < peakStart) {
    const t = Math.max(0, Math.min(1, (progress - start) / (peakStart - start)));
    opacity = t;
    translateY = (1 - t) * 24;
  } else if (progress <= peakEnd) {
    opacity = 1;
    translateY = 0;
  } else {
    const t = Math.max(0, Math.min(1, (end - progress) / (end - peakEnd)));
    opacity = t;
    translateY = (1 - t) * -24;
  }

  return {
    opacity,
    transform: `translateY(${translateY}px)`,
    pointerEvents: opacity > 0.4 ? ("auto" as const) : ("none" as const),
    visibility: "visible" as const,
  };
}

export function StatementsOverlay({
  scrollProgress,
  onOpenSheet,
}: StatementsOverlayProps) {
  const p = scrollProgress;

  // Seamless cross-fading curves
  const baseStyle = calculateStageVisibility(p, -0.05, 0.0, 0.12, 0.18);
  const flawStyle = calculateStageVisibility(p, 0.14, 0.20, 0.32, 0.38);
  const lawStyle = calculateStageVisibility(p, 0.34, 0.40, 0.50, 0.56);
  const moatStyle = calculateStageVisibility(p, 0.52, 0.58, 0.68, 0.74);
  const econStyle = calculateStageVisibility(p, 0.70, 0.76, 0.86, 0.92);
  const summitStyle = calculateStageVisibility(p, 0.88, 0.93, 1.05, 1.10);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center px-6 md:px-12">
      {/* ---------------------------------------------------- */}
      {/* BASE: HERO STATEMENT */}
      {/* ---------------------------------------------------- */}
      <div
        style={baseStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-6 transition-all duration-300"
      >
        <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#8c8896] mb-4">
          OVYRO // ARCHITECTURE
        </span>
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-[-0.04em] text-[#111015] leading-[0.95]">
          OVYRO
        </h1>
        <p className="font-mono-apex text-xs sm:text-sm uppercase tracking-[0.35em] text-[#d95f2d] mt-4 font-medium">
          Client Acquisition Blueprint
        </p>
        <p className="text-base sm:text-lg md:text-xl text-[#4a4654] max-w-2xl mt-6 font-normal leading-relaxed text-balance">
          Pre-sold client acquisition engineered for high-ticket B2B. Zero cold outreach. Prospects arrive pre-educated and ready to buy.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={() => onOpenSheet("architecture")}
            className="apex-button-primary cursor-pointer"
          >
            Explore Architecture <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onOpenSheet("kickoff")}
            className="apex-button-secondary cursor-pointer"
          >
            Initiate Call <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 01: THE TRUST GAP */}
      {/* ---------------------------------------------------- */}
      <div
        style={flawStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-3xl mx-auto px-6 transition-all duration-300"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
          <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#d95f2d] font-medium">
            01 // The Core Flaw
          </span>
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#111015] leading-[1.1]">
          The 1-Hour Funnel Is Obsolete.
        </h2>
        <p className="text-base sm:text-lg text-[#4a4654] max-w-xl mt-6 leading-relaxed">
          Expecting an enterprise decision-maker to trust a 45-minute VSL with a five-figure contract yields 2% close rates and endless no-shows. High-ticket buyers require verified proof before the conversation begins.
        </p>
        <div className="mt-8">
          <button
            onClick={() => onOpenSheet("trust-gap")}
            className="apex-button-secondary cursor-pointer"
          >
            Examine Trust Gap Data <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 02: THE GOOGLE 7-11-4 RULE */}
      {/* ---------------------------------------------------- */}
      <div
        style={lawStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-3xl mx-auto px-6 transition-all duration-300"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
          <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#d95f2d] font-medium">
            02 // The Behavioral Law
          </span>
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#111015] leading-[1.1]">
          7 Hours. 11 Touchpoints. 4 Platforms.
        </h2>
        <p className="text-base sm:text-lg text-[#4a4654] max-w-xl mt-6 leading-relaxed">
          Google behavioral research confirms enterprise buyers require 7 full hours of engagement before purchase. When prospects binge your long-form breakdowns, sales calls compress to 20-minute order taking.
        </p>
        <div className="mt-8">
          <button
            onClick={() => onOpenSheet("simulator")}
            className="apex-button-primary cursor-pointer"
          >
            Test Interactive 7-11-4 Model <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 03: THE YOUTUBE TRUST ENGINE */}
      {/* ---------------------------------------------------- */}
      <div
        style={moatStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-3xl mx-auto px-6 transition-all duration-300"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
          <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#d95f2d] font-medium">
            03 // The Organic Moat
          </span>
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#111015] leading-[1.1]">
          Organic Attention That Compounds.
        </h2>
        <p className="text-base sm:text-lg text-[#4a4654] max-w-xl mt-6 leading-relaxed">
          Instead of burning cash on rented Meta ads with zero residual equity, YouTube builds an owned asset fortress. The algorithm recommends your best breakdowns to your exact ICP forever at zero marginal ad cost.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={() => onOpenSheet("architecture")}
            className="apex-button-primary cursor-pointer"
          >
            Review 5-Layer Topologies <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onOpenSheet("moat")}
            className="apex-button-secondary cursor-pointer"
          >
            YouTube Moat Economics <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 04: THE ECONOMICS */}
      {/* ---------------------------------------------------- */}
      <div
        style={econStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-3xl mx-auto px-6 transition-all duration-300"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
          <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#d95f2d] font-medium">
            04 // Mathematical Return
          </span>
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#111015] leading-[1.1]">
          Calibrated Acquisition ROI.
        </h2>
        <p className="text-base sm:text-lg text-[#4a4654] max-w-xl mt-6 leading-relaxed">
          No vague promises. We calibrate your pipeline yield across conversion sensitivity, show-up velocity, and customer lifetime value in both Indian Rupee (₹) and US Dollar ($).
        </p>
        <div className="mt-8">
          <button
            onClick={() => onOpenSheet("calculator")}
            className="apex-button-primary cursor-pointer"
          >
            Launch ROI Calculator <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 05: THE SUMMIT */}
      {/* ---------------------------------------------------- */}
      <div
        style={summitStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-3xl mx-auto px-6 transition-all duration-300"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
          <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#d95f2d] font-medium">
            05 // The Summit
          </span>
          <span className="w-6 h-[1px] bg-[#d95f2d]" />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#111015] leading-[1.1]">
          30+ Verified Client Wins.
        </h2>
        <p className="text-base sm:text-lg text-[#4a4654] max-w-xl mt-6 leading-relaxed">
          40% to 60%+ close rates. Sub-15% no-show rates. Full turnkey delivery in 14 to 30 days without your team touching video editing software.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={() => onOpenSheet("evidence")}
            className="apex-button-secondary cursor-pointer"
          >
            Inspect Win Archive <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onOpenSheet("kickoff")}
            className="apex-button-primary cursor-pointer shadow-lg"
          >
            Initiate Architecture Sprint <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
