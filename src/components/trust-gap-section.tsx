"use client";

import React from "react";
import { TrendingDown, Users, ShieldX } from "lucide-react";

export function TrustGapSection() {
  return (
    <section id="trust-gap" className="py-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#d95f2d]/10 border border-[#d95f2d]/30 text-[#d95f2d] text-xs font-mono-apex font-medium uppercase tracking-wider mb-3">
            <span>The Core Problem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#111015] tracking-tight leading-tight">
            The 1-Hour Funnel Failure. <br />
            <span className="text-[#8c8896] font-normal text-2xl sm:text-3xl lg:text-4xl">
              Why cold ads to discovery calls no longer convert.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5c5866] leading-relaxed">
            Running ads to a landing page to capture contact details for a 60-minute pitch call fails with high-ticket buyers. Zero trust beforehand creates high friction, defensive calls, and dismal close rates.
          </p>
        </div>

        {/* 3 Core Failure Points with Authentic Google Doc Diagrams */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {/* Card 1: The 1-Hour Exposure Illusion + Authentic Diagram */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#e6e3dd] shadow-sm flex flex-col justify-between hover:border-[#d95f2d]/50 transition-all">
            <div>
              <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 flex items-center justify-center mb-5">
                <TrendingDown className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#111015] mb-2">
                Shallow Exposure (&lt; 1 Hour)
              </h3>
              <p className="text-xs sm:text-sm text-[#5c5866] leading-relaxed mb-6">
                2 minutes on a lander + a 45-minute discovery call equals less than 1 hour total brand exposure. Prospects remain guarded strangers.
              </p>
            </div>
            {/* Embedded Diagram from Google Doc */}
            <div className="p-3 rounded-xl bg-[#f8f7f5] border border-[#e6e3dd] shadow-inner overflow-hidden">
              <div className="text-[10px] font-mono-apex font-bold uppercase tracking-wider text-[#8c8896] mb-2">
                Exposure Breakdown · The Old Way
              </div>
              <img
                src="/images/gdoc/img_2.png"
                alt="The Old Way: Exposure = ~1 Hour"
                className="w-full h-auto rounded border border-[#e6e3dd] object-contain hover:scale-105 transition duration-200"
              />
            </div>
          </div>

          {/* Card 2: Closer Bottlenecks */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#e6e3dd] shadow-sm flex flex-col justify-between hover:border-[#d95f2d]/50 transition-all">
            <div>
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center mb-5">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#111015] mb-2">
                Closer Burnout &amp; Ghosting
              </h3>
              <p className="text-xs sm:text-sm text-[#5c5866] leading-relaxed mb-6">
                Zero pre-established trust forces closers into defensive objection handling, leading to 50%+ no-shows and low 15% close rates.
              </p>
            </div>
            {/* Authentic Calendly Metric Proof */}
            <div className="p-3 sm:p-4 rounded-xl bg-[#f8f7f5] border border-[#e6e3dd] shadow-inner">
              <div className="text-[10px] font-mono-apex font-bold uppercase tracking-wider text-[#8c8896] mb-2">
                Verified OVYRO Pipeline Output
              </div>
              <img
                src="/images/gdoc/img_1.png"
                alt="Calendly Pipeline Volume Proof"
                className="w-full h-auto rounded border border-[#e6e3dd] object-contain hover:scale-105 transition duration-200"
              />
            </div>
          </div>

          {/* Card 3: The Commoditization Trap */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#e6e3dd] shadow-sm flex flex-col justify-between hover:border-[#d95f2d]/50 transition-all">
            <div>
              <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 flex items-center justify-center mb-5">
                <ShieldX className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#111015] mb-2">
                Price Resistance &amp; Skepticism
              </h3>
              <p className="text-xs sm:text-sm text-[#5c5866] leading-relaxed mb-6">
                When prospects have not experienced your thought leadership, your offer is judged as a commodity. Price slashing becomes your only lever.
              </p>
            </div>
            {/* Authentic Pipeline Proof Diagram */}
            <div className="p-3 rounded-xl bg-[#f8f7f5] border border-[#e6e3dd] shadow-inner">
              <div className="text-[10px] font-mono-apex font-bold uppercase tracking-wider text-[#8c8896] mb-2">
                Predictable Deal Velocity
              </div>
              <img
                src="/images/gdoc/img_0.png"
                alt="Verified Pipeline Proof Diagram"
                className="w-full h-auto rounded border border-[#e6e3dd] object-contain hover:scale-105 transition duration-200"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
