"use client";

import React from "react";
import { SheetType } from "./sheet-drawer";
import { ArrowUpRight } from "lucide-react";

interface StatementsOverlayProps {
  scrollProgress: number;
  onOpenSheet: (sheet: SheetType) => void;
}

interface ChapterConfig {
  index: number;
  eyebrow: string;
  title: React.ReactNode;
  body: React.ReactNode;
  badges: { label: string; value: string; tone?: "ember" | "emerald" | "red" | "dark" }[];
  primaryCta: { label: string; sheet: SheetType };
  secondaryCta?: { label: string; sheet: SheetType };
}

const CHAPTERS: ChapterConfig[] = [
  {
    index: 1,
    eyebrow: "Topic 01 // The Core Problem",
    title: "The 1-Hour Funnel Failure.",
    body: "Cold ads into a 2-minute squeeze page leave high-ticket buyers with under 1 hour of brand exposure. Zero pre-call trust causes 50%+ no-shows, closer burnout, and defensive price resistance.",
    badges: [
      { label: "OLD WAY", value: "<1 HR EXPOSURE", tone: "red" },
      { label: "NO-SHOWS", value: "45-60%", tone: "red" },
    ],
    primaryCta: { label: "Examine Trust Gap Data", sheet: "trust-gap" },
  },
  {
    index: 2,
    eyebrow: "Topic 02 // Multi-Channel Entry",
    title: "5 High-Intent Traffic Streams.",
    body: "Instead of relying on one fragile ad account, we orchestrate PR collaborations, YouTube discovery ads, short-form hooks, direct Meta/Google ads, and high-intent Search into one unified collector.",
    badges: [
      { label: "CHANNELS", value: "5 UNIFIED STREAMS", tone: "dark" },
      { label: "INTENT", value: "PROBLEM-AWARE", tone: "ember" },
    ],
    primaryCta: { label: "Inspect Funnel Topologies", sheet: "architecture" },
  },
  {
    index: 3,
    eyebrow: "Topic 03 // Behavioral Science",
    title: "The Google 7-11-4 Rule.",
    body: "Google consumer research proves enterprise buyers require 7 hours of content across 11 touchpoints in 4 locations before committing. Our 7-layer trust gyroscope manufactures that conviction automatically.",
    badges: [
      { label: "TRUST INDEX", value: "96% PRE-SOLD", tone: "emerald" },
      { label: "CALL LENGTH", value: "20-MIN ORDER", tone: "dark" },
    ],
    primaryCta: { label: "Test Interactive 7-11-4 Model", sheet: "simulator" },
  },
  {
    index: 4,
    eyebrow: "Topic 04 // Owned Trust Anchor",
    title: "The YouTube Binge Engine.",
    body: "Deep long-form video breakdowns sit at the heart of The OVYRO Method™. YouTube's algorithm retargets your exact buyers for free, turning every video into compounding, unbannable equity.",
    badges: [
      { label: "RETARGETING", value: "$0 MARGINAL COST", tone: "ember" },
      { label: "ASSET CLASS", value: "OWNED MEDIA", tone: "dark" },
    ],
    primaryCta: { label: "Explore YouTube Moat", sheet: "moat" },
  },
  {
    index: 5,
    eyebrow: "Topic 05 // Competitive Defense",
    title: "The 6 Fortress Pillars.",
    body: "Competitors can clone your landing page overnight. They cannot copy your founder's voice, unbannable channel equity, 50%+ operating margins, and 60-to-20 minute sales cycle compression.",
    badges: [
      { label: "MARGINS", value: "50-65% OPERATING", tone: "emerald" },
      { label: "BAN RISK", value: "PLATFORM IMMUNE", tone: "dark" },
    ],
    primaryCta: { label: "Inspect All 6 Pillars", sheet: "pillars" },
  },
  {
    index: 6,
    eyebrow: "Topic 06 // Precision Qualification & ROI",
    title: "Revenue Gates & Calibrated ROI.",
    body: "Automated qualification gates deflect low-budget noise outward before it ever reaches your calendar. Model your exact pipeline throughput, break-even deals, and ROAS in INR (₹) or USD ($).",
    badges: [
      { label: "FILTER", value: "AUTO REVENUE GATE", tone: "ember" },
      { label: "CURRENCY", value: "INR ₹ / USD $", tone: "dark" },
    ],
    primaryCta: { label: "Launch ROI Calculator", sheet: "calculator" },
  },
  {
    index: 7,
    eyebrow: "Topic 07 // Turnkey Execution",
    title: (
      <>
        <span className="whitespace-nowrap">14-30 Day</span> Delivery Conveyor.
      </>
    ),
    body: "Four structured engineering sprints take you from positioning and YouTube studio scripting to full funnel launch and automated Client Conveyor operations with zero editing headaches.",
    badges: [
      { label: "TIMELINE", value: "14 TO 30 DAYS", tone: "ember" },
      { label: "EXECUTION", value: "DONE-FOR-YOU", tone: "emerald" },
    ],
    primaryCta: { label: "View 4-Phase Roadmap", sheet: "delivery" },
  },
  {
    index: 8,
    eyebrow: "Topic 08 // Verified Evidence",
    title: "30+ Verified Client Wins.",
    body: "Every claim is backed by real Calendly booking floods, Stripe cash collection screenshots, and 30 verified client win records across B2B agencies, SaaS, and high-ticket advisory firms.",
    badges: [
      { label: "ARCHIVE", value: "30 WIN RECORDS", tone: "dark" },
      { label: "NO-SHOWS", value: "<15% VERIFIED", tone: "emerald" },
    ],
    primaryCta: { label: "Inspect 30 Client Wins", sheet: "evidence" },
  },
  {
    index: 9,
    eyebrow: "Topic 09 // Conversion Core & Kickoff",
    title: (
      <>
        20-Minute Order Calls.{" "}
        <span className="whitespace-nowrap text-[#d95f2d]">40-60%+</span> Close.
      </>
    ),
    body: "Prospects arrive pre-sold on your methodology, ready to confirm scope and begin onboarding. Connect directly with founder Hrushi Sharma to map your tailored OVYRO Method™ deployment.",
    badges: [
      { label: "CLOSE RATE", value: "40-60%+", tone: "emerald" },
      { label: "FOUNDER ACCESS", value: "DIRECT WHATSAPP", tone: "ember" },
    ],
    primaryCta: { label: "Initiate Architecture Sprint", sheet: "kickoff" },
    secondaryCta: { label: "Inspect Blueprint", sheet: "architecture" },
  },
];

function calculateStageVisibility(
  progress: number,
  center: number,
  isFirst: boolean,
  isLast: boolean
) {
  const halfSpan = 0.056; // Smooth cross-fade around 1/9 (~0.111) step spacing
  const fadeWidth = 0.026;

  if (isFirst && progress <= center + halfSpan - fadeWidth) {
    return {
      opacity: 1,
      transform: "translateY(0px)",
      pointerEvents: "auto" as const,
      visibility: "visible" as const,
    };
  }
  if (isLast && progress >= center - halfSpan + fadeWidth) {
    return {
      opacity: 1,
      transform: "translateY(0px)",
      pointerEvents: "auto" as const,
      visibility: "visible" as const,
    };
  }

  const dist = Math.abs(progress - center);
  if (dist > halfSpan) {
    return {
      opacity: 0,
      transform: progress < center ? "translateY(18px)" : "translateY(-18px)",
      pointerEvents: "none" as const,
      visibility: "hidden" as const,
    };
  }

  const innerPlateau = halfSpan - fadeWidth;
  let opacity = 1;
  let translateY = 0;

  if (dist > innerPlateau) {
    const t = 1 - (dist - innerPlateau) / fadeWidth;
    opacity = Math.max(0, Math.min(1, t));
    translateY = (1 - opacity) * (progress < center ? 18 : -18);
  }

  return {
    opacity,
    transform: `translateY(${translateY}px)`,
    pointerEvents: opacity > 0.45 ? ("auto" as const) : ("none" as const),
    visibility: "visible" as const,
  };
}

export function StatementsOverlay({
  scrollProgress,
  onOpenSheet,
}: StatementsOverlayProps) {
  const p = scrollProgress;
  const baseStyle = calculateStageVisibility(p, 0, true, false);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center">
      {/* ---------------------------------------------------- */}
      {/* STAGE 0: CENTERED HERO OVERVIEW */}
      {/* ---------------------------------------------------- */}
      <div
        style={baseStyle}
        className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-6 transition-all duration-300"
      >
        <div className="bg-[#f8f7f5]/80 backdrop-blur-md border border-[#e6e3dd]/80 rounded-3xl px-8 py-10 sm:px-12 sm:py-12 shadow-[0_20px_60px_rgba(0,0,0,0.04)]">
          <span className="font-mono-apex text-xs uppercase tracking-[0.3em] text-[#8c8896] block mb-4">
            OVYRO // CLIENT ACQUISITION PROPOSAL
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-[5.25rem] font-semibold tracking-[-0.04em] text-[#111015] leading-[0.98]">
            The OVYRO Method™
          </h1>
          <p className="font-mono-apex text-xs sm:text-sm uppercase tracking-[0.28em] text-[#d95f2d] mt-4 font-medium">
            10-Stage Pre-Sold Acquisition Architecture
          </p>
          <p className="text-base sm:text-lg text-[#4a4654] max-w-xl mx-auto mt-5 font-normal leading-relaxed text-balance">
            Scroll to fly through every layer of The OVYRO Method™ from the 1-hour funnel flaw to 20-minute pre-sold order calls.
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
      {/* STAGES 01-09: ASYMMETRIC SPLIT-STAGE CHAPTERS */}
      {/* ---------------------------------------------------- */}
      {CHAPTERS.map((ch) => {
        const center = ch.index / 9;
        const style = calculateStageVisibility(p, center, false, ch.index === 9);

        return (
          <div
            key={ch.index}
            style={style}
            className="absolute inset-0 flex flex-col justify-center items-center text-center lg:items-start lg:text-left px-6 md:px-12 lg:pl-20 xl:pl-28 transition-all duration-300"
          >
            <div className="max-w-lg bg-[#f8f7f5]/85 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 lg:p-0 rounded-2xl">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-5 h-[1px] bg-[#d95f2d]" />
                <span className="font-mono-apex text-xs uppercase tracking-[0.26em] text-[#d95f2d] font-medium">
                  {ch.eyebrow}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111015] leading-[1.08]">
                {ch.title}
              </h2>

              <p className="text-base text-[#4a4654] mt-5 leading-relaxed">
                {ch.body}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-5 font-mono-apex text-[11px]">
                {ch.badges.map((b) => {
                  const toneClass =
                    b.tone === "emerald"
                      ? "text-emerald-700"
                      : b.tone === "red"
                      ? "text-red-600"
                      : b.tone === "ember"
                      ? "text-[#d95f2d]"
                      : "text-[#111015]";
                  return (
                    <span
                      key={b.label}
                      className="px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#5c5866]"
                    >
                      {b.label}: <strong className={toneClass}>{b.value}</strong>
                    </span>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-7">
                <button
                  onClick={() => onOpenSheet(ch.primaryCta.sheet)}
                  className="apex-button-primary cursor-pointer"
                >
                  {ch.primaryCta.label} <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                {ch.secondaryCta && (
                  <button
                    onClick={() => onOpenSheet(ch.secondaryCta!.sheet)}
                    className="apex-button-secondary cursor-pointer"
                  >
                    {ch.secondaryCta.label} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
