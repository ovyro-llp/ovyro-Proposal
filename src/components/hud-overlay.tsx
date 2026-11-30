"use client";

import React, { useEffect, useState } from "react";
import { useScrollContext } from "./smooth-scroll-provider";

const STAGES = [
  { id: "hero", label: "01 // OVERVIEW", target: "hero" },
  { id: "trust-gap", label: "02 // 1-HR GAP", target: "trust-gap" },
  { id: "simulator", label: "03 // 7-11-4 RULE", target: "simulator" },
  { id: "interactive-funnel", label: "04 // ARCHITECTURE", target: "interactive-funnel" },
  { id: "youtube-moat", label: "05 // YOUTUBE MOAT", target: "youtube-moat" },
  { id: "pillars", label: "06 // 6 PILLARS", target: "pillars" },
  { id: "roi-calculator", label: "07 // ROI FORECAST", target: "roi-calculator" },
  { id: "delivery-system", label: "08 // 14-30D ROADMAP", target: "delivery-system" },
  { id: "proof-archive", label: "09 // PROOF VAULT", target: "proof-archive" },
  { id: "proposal-calculator", label: "10 // APPLICATION", target: "proposal-calculator" },
];

export function HudOverlay() {
  const { scrollProgress } = useScrollContext();
  const [activeStage, setActiveStage] = useState(0);

  // Compute active stage based on scroll progress
  useEffect(() => {
    const index = Math.min(
      STAGES.length - 1,
      Math.floor(scrollProgress * STAGES.length)
    );
    setActiveStage(index);
  }, [scrollProgress]);

  const depthPercent = Math.round(scrollProgress * 100);

  return (
    <>
      {/* Quick Jump Altitude Rail (Hidden on small mobile, visible on desktop) */}
      <nav aria-label="Pipeline Stages" className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-2 pointer-events-auto">
        <div className="text-[9px] font-mono uppercase text-slate-400 px-2 mb-1 tracking-widest text-right">
          Altitude
        </div>
        {STAGES.map((stage, idx) => {
          const isActive = idx === activeStage;
          return (
            <a
              key={stage.id}
              href={`#${stage.target}`}
              className={`group flex items-center justify-end gap-2.5 py-1 px-2 rounded transition-all ${
                isActive
                  ? "text-cyan-400 font-bold bg-white/[0.04]"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                {stage.label}
              </span>
              <span
                className={`w-1.5 transition-all duration-300 rounded-full ${
                  isActive
                    ? "h-5 bg-gradient-to-b from-cyan-400 to-indigo-500 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                    : "h-1.5 bg-slate-700 group-hover:bg-slate-500"
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* Bottom Floating Telemetry Capsule */}
      <aside aria-label="Telemetry Overlay" className="fixed bottom-4 left-4 right-4 sm:left-8 sm:right-8 z-40 pointer-events-none flex items-center justify-between">
        <div className="px-3.5 py-1.5 rounded-full bg-[#060608]/85 backdrop-blur-xl border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center gap-3 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">DEPTH:</span>
            <span className="text-cyan-400 font-bold w-7">{depthPercent}%</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 hidden sm:inline">STAGE:</span>
            <span className="text-indigo-300 uppercase font-semibold">
              {STAGES[activeStage]?.label.replace(/^\d+\s*\/\/\s*/, "")}
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#060608]/85 backdrop-blur-xl border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)] text-[10px] font-mono text-slate-400">
          <span className="text-slate-500">CORE:</span>
          <span className="text-slate-300">THREE.JS / WEBGL</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-1" />
        </div>
      </aside>
    </>
  );
}
