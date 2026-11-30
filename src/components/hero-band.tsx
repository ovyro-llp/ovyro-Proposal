"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Play, Sparkles } from "lucide-react";

export function HeroBand() {
  return (
    <section className="relative text-white pt-24 pb-28 md:pt-36 md:pb-40 overflow-hidden">
      {/* Subtle radial background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(99,102,241,0.15)_0%,transparent_65%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
        {/* Nurturing Document Tag */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] sm:text-xs font-mono font-medium text-slate-300 mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)] max-w-full">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
          <span>OVYRO Method™ · System Architecture &amp; Client Proposal</span>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-cyan-400 font-bold flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> WebGL 3D Pipeline
          </span>
        </div>

        {/* Display Title */}
        <h1 className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12] sm:leading-[1.08] mb-6">
          Pre-Sold Client Acquisition. <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-cyan-300">
            Engineered for High-Ticket B2B.
          </span>
        </h1>

        {/* Concise Proposal Description */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-10">
          A full-stack acquisition system replacing cold pitches with the{" "}
          <strong className="text-white font-semibold">Google 7-11-4 Rule</strong> and an owned{" "}
          <strong className="text-white font-semibold">YouTube trust engine</strong>. Prospects arrive on 20-minute calls pre-sold, qualified, and ready to buy.
        </p>

        {/* Navigation CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12 w-full sm:w-auto">
          <a
            href="#interactive-funnel"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 via-primary to-cyan-500 hover:brightness-110 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-all"
          >
            <span>Review Funnel Architecture</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#simulator"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg backdrop-blur-md transition-all"
          >
            <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Test 7-11-4 Rule Model</span>
          </a>
        </div>

        {/* Executive Benchmark Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-slate-300 font-medium max-w-xl mx-auto">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>40%-60%+ Close Rate</span>
          </div>
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>&lt;15% No-Show Rate</span>
          </div>
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>20-Min Order Calls</span>
          </div>
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Zero Platform Dependency</span>
          </div>
        </div>

        {/* Wide Full-Width Pipeline Visualizer Card */}
        <div className="mt-14 sm:mt-18 relative rounded-2xl border border-white/10 bg-[#0e111a]/85 text-left shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl overflow-hidden w-full max-w-full">
          <div className="bg-white/[0.03] px-4 sm:px-6 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block shrink-0" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block shrink-0" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block shrink-0" />
              <span className="ml-2 font-bold text-white text-xs sm:text-sm font-mono tracking-wide truncate">
                OVYRO Funnel Architecture Pipeline
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                ● Active 24/7
              </span>
              <span className="hidden sm:inline">Google 7-11-4 Engine</span>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-transparent">
            {/* Step 1 */}
            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex justify-between">
                  <span>1. Multi-Traffic</span>
                  <span className="text-cyan-400 font-bold">12.4K/mo</span>
                </div>
                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-200">
                    Meta Problem Ads
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Targeted cold curiosity</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-200">
                    Google High-Intent Search
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Active solution seekers</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white/[0.03] p-4 rounded-xl border-2 border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.15)] relative flex flex-col justify-between">
              <div className="absolute -top-2.5 right-3 px-2 py-0.5 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-[9px] font-bold rounded shadow">
                CORE ANCHOR
              </div>
              <div>
                <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex justify-between">
                  <span>2. YouTube Binge</span>
                  <span className="text-emerald-400 font-bold">7.2h Avg</span>
                </div>
                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-200">
                    Deep Breakdowns
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Prospects watch 4+ videos</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-200">
                    Case Proof &amp; Teardowns
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Zero skepticism remains</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex justify-between">
                  <span>3. Qualification</span>
                  <span className="text-amber-400 font-bold">Revenue Gate</span>
                </div>
                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-200">
                    Revenue Gate
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Filters unqualified leads</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-rose-200">
                    Transfer-of-Trust Video
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Founder introduces rep</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex justify-between">
                  <span>4. Pre-Sold Close</span>
                  <span className="text-emerald-400 font-bold">54% Close</span>
                </div>
                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-200">
                    20-Min Order Call
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Paid-in-full buyer</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-semibold text-slate-200">
                    Client Conveyor™
                    <div className="text-[11px] text-slate-400 font-normal mt-0.5">Instant Slack onboarding</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
