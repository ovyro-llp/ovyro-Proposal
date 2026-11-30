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
      transform: "translateY(20px)",
      pointerEvents: "none" as const,
      visibility: "hidden" as const,
    };
  }

  let opacity = 0;
  let translateY = 0;

  if (progress < peakStart) {
    const t = Math.max(0, Math.min(1, (progress - start) / (peakStart - start)));
    opacity = t;
    translateY = (1 - t) * 20;
  } else if (progress <= peakEnd) {
    opacity = 1;
    translateY = 0;
  } else {
    const t = Math.max(0, Math.min(1, (end - progress) / (end - peakEnd)));
    opacity = t;
    translateY = (1 - t) * -20;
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

  // Aligned directly to the 6 snap waypoints: 0.0, 0.2, 0.4, 0.6, 0.8, 1.0
  const baseStyle = calculateStageVisibility(p, -0.05, 0.0, 0.08, 0.14);
  const layer1Style = calculateStageVisibility(p, 0.12, 0.17, 0.23, 0.29);
  const layer2Style = calculateStageVisibility(p, 0.30, 0.36, 0.44, 0.50);
  const layer3Style = calculateStageVisibility(p, 0.50, 0.56, 0.64, 0.70);
  const layer4Style = calculateStageVisibility(p, 0.70, 0.76, 0.84, 0.90);
  const layer5Style = calculateStageVisibility(p, 0.90, 0.95, 1.05, 1.10);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center">
      {/* ---------------------------------------------------- */}
      {/* STAGE 0 (0.0): CENTERED HERO OVERVIEW */}
      {/* ---------------------------------------------------- */}
      <div
        style={baseStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-6 transition-all duration-300"
      >
        <div className="bg-[#f8f7f5]/75 backdrop-blur-md border border-[#e6e3dd]/70 rounded-3xl px-8 py-10 sm:px-12 sm:py-12 shadow-[0_20px_60px_rgba(0,0,0,0.04)]">
          <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#8c8896] block mb-4">
            OVYRO // CLIENT ACQUISITION PROPOSAL
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-[5.5rem] font-semibold tracking-[-0.04em] text-[#111015] leading-[0.98]">
            The OVYRO Method™
          </h1>
          <p className="font-mono-apex text-xs sm:text-sm uppercase tracking-[0.3em] text-[#d95f2d] mt-4 font-medium">
            5-Layer Pre-Sold Acquisition Architecture
          </p>
          <p className="text-base sm:text-lg text-[#4a4654] max-w-xl mx-auto mt-5 font-normal leading-relaxed text-balance">
            Scroll to fly through all 5 layers of the OVYRO Method™ and see how cold B2B traffic transforms into pre-sold 20-minute order calls.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={() => onOpenSheet("architecture")}
              className="apex-button-primary cursor-pointer"
            >
              Inspect Full Blueprint <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onOpenSheet("kickoff")}
              className="apex-button-secondary cursor-pointer"
            >
              Initiate Call <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 1 (0.2): LAYER 1 - TRAFFIC ENTRY & 1-HOUR TRAP */}
      {/* ---------------------------------------------------- */}
      <div
        style={layer1Style}
        className="absolute inset-0 flex flex-col justify-center items-center text-center lg:items-start lg:text-left px-6 md:px-12 lg:pl-20 xl:pl-28 transition-all duration-300"
      >
        <div className="max-w-lg bg-[#f8f7f5]/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-5 h-[1px] bg-[#d95f2d]" />
            <span className="font-mono-apex text-xs uppercase tracking-[0.28em] text-[#d95f2d] font-medium">
              Layer 01 // Top-of-Funnel Entry
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111015] leading-[1.08]">
            Why Cold Funnels Leak 85% of Buyers.
          </h2>
          <p className="text-base text-[#4a4654] mt-5 leading-relaxed">
            Sending Paid Ads, PR, or Search traffic straight to a 2-minute squeeze page leaves buyers with under 1 hour of exposure. Instead of pitching cold strangers, Layer 1 routes all 5 traffic streams into a unified trust engine.
          </p>

          {/* Live Stage Metric Strip */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-5 font-mono-apex text-[11px]">
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              OLD WAY: <strong className="text-red-600">&lt;1 HR EXPOSURE</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              ENTRY: <strong className="text-[#111015]">5 CHANNELS</strong>
            </span>
          </div>

          <div className="mt-7">
            <button
              onClick={() => onOpenSheet("trust-gap")}
              className="apex-button-secondary cursor-pointer"
            >
              Examine 1-Hour Failure Data <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 2 (0.4): LAYER 2 - GOOGLE 7-11-4 ORBITAL RINGS */}
      {/* ---------------------------------------------------- */}
      <div
        style={layer2Style}
        className="absolute inset-0 flex flex-col justify-center items-center text-center lg:items-start lg:text-left px-6 md:px-12 lg:pl-20 xl:pl-28 transition-all duration-300"
      >
        <div className="max-w-lg bg-[#f8f7f5]/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-5 h-[1px] bg-[#d95f2d]" />
            <span className="font-mono-apex text-xs uppercase tracking-[0.28em] text-[#d95f2d] font-medium">
              Layer 02 // Google 7-11-4 Protocol
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111015] leading-[1.08]">
            7 Hours. 11 Touchpoints. 4 Locations.
          </h2>
          <p className="text-base text-[#4a4654] mt-5 leading-relaxed">
            As leads spiral through these 7 concentric touchpoint rings and 11 orbiting touchpoints, cold skepticism turns into conviction. Prospects absorb your methodology across platforms before ever booking a call.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-5 font-mono-apex text-[11px]">
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              TRUST INDEX: <strong className="text-emerald-700">96% PRE-SOLD</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              NO-SHOWS: <strong className="text-[#111015]">&lt;15%</strong>
            </span>
          </div>

          <div className="mt-7">
            <button
              onClick={() => onOpenSheet("simulator")}
              className="apex-button-primary cursor-pointer"
            >
              Test Interactive 7-11-4 Simulator <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 3 (0.6): LAYER 3 - YOUTUBE BINGE ENGINE CORE */}
      {/* ---------------------------------------------------- */}
      <div
        style={layer3Style}
        className="absolute inset-0 flex flex-col justify-center items-center text-center lg:items-start lg:text-left px-6 md:px-12 lg:pl-20 xl:pl-28 transition-all duration-300"
      >
        <div className="max-w-lg bg-[#f8f7f5]/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-5 h-[1px] bg-[#d95f2d]" />
            <span className="font-mono-apex text-xs uppercase tracking-[0.28em] text-[#d95f2d] font-medium">
              Layer 03 // Owned Trust Anchor
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111015] leading-[1.08]">
            The YouTube Binge Engine.
          </h2>
          <p className="text-base text-[#4a4654] mt-5 leading-relaxed">
            At the center of the OVYRO Method™ sit your deep long-form video breakdowns. YouTube&apos;s algorithm retargets your exact buyers for free, turning every video into a compounding, unbannable acquisition asset.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-5 font-mono-apex text-[11px]">
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              RETARGETING: <strong className="text-[#d95f2d]">$0 MARGINAL COST</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              MOAT: <strong className="text-[#111015]">UNBANNABLE</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-7">
            <button
              onClick={() => onOpenSheet("architecture")}
              className="apex-button-primary cursor-pointer"
            >
              Explore 5-Layer Topologies <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onOpenSheet("moat")}
              className="apex-button-secondary cursor-pointer"
            >
              YouTube Moat Economics <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 4 (0.8): LAYER 4 - QUALIFICATION GATES & ROI */}
      {/* ---------------------------------------------------- */}
      <div
        style={layer4Style}
        className="absolute inset-0 flex flex-col justify-center items-center text-center lg:items-start lg:text-left px-6 md:px-12 lg:pl-20 xl:pl-28 transition-all duration-300"
      >
        <div className="max-w-lg bg-[#f8f7f5]/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-5 h-[1px] bg-[#d95f2d]" />
            <span className="font-mono-apex text-xs uppercase tracking-[0.28em] text-[#d95f2d] font-medium">
              Layer 04 // Precision Qualification
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111015] leading-[1.08]">
            Revenue Gates &amp; Calibrated ROI.
          </h2>
          <p className="text-base text-[#4a4654] mt-5 leading-relaxed">
            Automated qualification gates deflect low-budget noise outward before it ever reaches your calendar, while pre-sold buyers pass cleanly into your pipeline. Model your exact ROAS in INR (₹) or USD ($).
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-5 font-mono-apex text-[11px]">
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              OPERATING MARGINS: <strong className="text-emerald-700">50%+</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              CURRENCY: <strong className="text-[#111015]">INR ₹ / USD $</strong>
            </span>
          </div>

          <div className="mt-7">
            <button
              onClick={() => onOpenSheet("calculator")}
              className="apex-button-primary cursor-pointer"
            >
              Launch ROI Calculator <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* STAGE 5 (1.0): LAYER 5 - PRE-SOLD ORDER CALLS */}
      {/* ---------------------------------------------------- */}
      <div
        style={layer5Style}
        className="absolute inset-0 flex flex-col justify-center items-center text-center lg:items-start lg:text-left px-6 md:px-12 lg:pl-20 xl:pl-28 transition-all duration-300"
      >
        <div className="max-w-lg bg-[#f8f7f5]/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-5 h-[1px] bg-[#d95f2d]" />
            <span className="font-mono-apex text-xs uppercase tracking-[0.28em] text-[#d95f2d] font-medium">
              Layer 05 // Conversion Core
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111015] leading-[1.08]">
            20-Minute Order Calls.{" "}
            <span className="whitespace-nowrap text-[#d95f2d]">40-60%+</span> Close.
          </h2>
          <p className="text-base text-[#4a4654] mt-5 leading-relaxed">
            Backed by 30+ verified client wins and sub-15% no-show rates. We deploy your complete turnkey OVYRO Method™ in{" "}
            <span className="whitespace-nowrap font-medium text-[#111015]">14 to 30 days</span>.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-5 font-mono-apex text-[11px]">
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              CLOSE RATE: <strong className="text-emerald-700">40-60%+</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]">
              CLIENT WINS: <strong className="text-[#111015]">30+ VERIFIED</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-7">
            <button
              onClick={() => onOpenSheet("evidence")}
              className="apex-button-secondary cursor-pointer"
            >
              Inspect 30 Client Wins <ArrowUpRight className="w-3.5 h-3.5" />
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
    </div>
  );
}
