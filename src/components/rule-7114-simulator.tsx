"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle } from "lucide-react";

export function Rule7114Simulator() {
  const [exposureHours, setExposureHours] = useState<number>(7);

  // Dynamic calculations based on exposure hours (1 to 7+)
  const trustScore = Math.min(96, Math.round(15 + (exposureHours / 7) * 81));
  const noShowRate = Math.max(10, Math.round(55 - (exposureHours / 7) * 43));
  const closeRate = Math.min(58, Math.round(12 + (exposureHours / 7) * 44));
  const callDuration = Math.max(20, Math.round(65 - (exposureHours / 7) * 45));

  return (
    <section id="simulator" className="py-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#d95f2d]/10 border border-[#d95f2d]/30 text-[#d95f2d] text-xs font-mono-apex font-medium uppercase tracking-wider mb-3">
            <span>Behavioral Science Benchmark</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#111015] tracking-tight">
            The Google 7-11-4 Rule
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5c5866] leading-relaxed">
            Google consumer research verified that high-ticket buyers require an average of{" "}
            <strong className="text-[#111015]">7 hours of content</strong> across{" "}
            <strong className="text-[#111015]">11 touchpoints</strong> in{" "}
            <strong className="text-[#111015]">4 locations</strong> before purchasing.
          </p>
        </div>

        {/* Interactive Simulator Box */}
        <div className="bg-white rounded-2xl border border-[#e6e3dd] shadow-sm p-6 sm:p-10 mb-12">
          {/* Slider Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#e6e3dd]">
            <div>
              <div className="text-xs uppercase font-mono-apex font-bold text-[#8c8896] tracking-wider">
                Pre-Call Content Exposure
              </div>
              <div className="text-2xl sm:text-3xl font-semibold text-[#111015] mt-1 flex flex-wrap items-center gap-2.5">
                <span>{exposureHours} {exposureHours === 1 ? "Hour" : "Hours"} Consumed</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono-apex font-bold ${
                  exposureHours >= 5
                    ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-700"
                    : exposureHours >= 3
                    ? "bg-amber-500/10 border border-amber-500/30 text-amber-700"
                    : "bg-red-500/10 border border-red-500/30 text-red-700"
                }`}>
                  {exposureHours >= 5 ? "OVYRO Method Mode" : exposureHours >= 3 ? "Transitioning" : "Traditional Funnel"}
                </span>
              </div>
            </div>

            {/* Current Preset Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setExposureHours(1)}
                className={`text-xs font-mono-apex px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                  exposureHours === 1
                    ? "bg-[#111015] text-white"
                    : "bg-[#f8f7f5] text-[#5c5866] border border-[#e6e3dd] hover:text-[#111015]"
                }`}
              >
                1 Hr (Old Funnel)
              </button>
              <button
                onClick={() => setExposureHours(4)}
                className={`text-xs font-mono-apex px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                  exposureHours === 4
                    ? "bg-[#111015] text-white"
                    : "bg-[#f8f7f5] text-[#5c5866] border border-[#e6e3dd] hover:text-[#111015]"
                }`}
              >
                4 Hrs (Mid)
              </button>
              <button
                onClick={() => setExposureHours(7)}
                className={`text-xs font-mono-apex px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                  exposureHours === 7
                    ? "bg-[#d95f2d] text-white shadow-sm"
                    : "bg-[#f8f7f5] text-[#5c5866] border border-[#e6e3dd] hover:text-[#111015]"
                }`}
              >
                7 Hrs (OVYRO Target)
              </button>
            </div>
          </div>

          {/* Range Slider */}
          <div className="py-6 border-b border-[#e6e3dd]">
            <input
              type="range"
              min="1"
              max="7"
              step="1"
              value={exposureHours}
              onChange={(e) => setExposureHours(parseInt(e.target.value))}
              className="w-full h-2.5 bg-[#f0ede6] rounded-lg appearance-none cursor-pointer accent-[#d95f2d]"
            />
            <div className="flex justify-between text-xs text-[#8c8896] mt-3 font-mono-apex">
              <span>1 Hour (Ad to Squeeze Page to 60m Discovery Call)</span>
              <span className="hidden sm:inline">4 Hours (Ad to Video Letter to Email Followups)</span>
              <span className="text-[#d95f2d] font-bold">7+ Hours (OVYRO YouTube Engine)</span>
            </div>
          </div>

          {/* Real-Time Conversion Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            <div className="p-4 sm:p-5 rounded-xl bg-[#f8f7f5] border border-[#e6e3dd]">
              <div className="text-[11px] font-mono-apex uppercase font-bold text-[#8c8896]">Trust Index</div>
              <div className="text-2xl sm:text-3xl font-semibold text-[#111015] mt-1 flex items-baseline gap-1.5">
                <span>{trustScore}%</span>
                <span className="text-[11px] text-[#5c5866] font-medium">
                  {exposureHours >= 5 ? "Pre-Sold" : "Guarded"}
                </span>
              </div>
              <div className="w-full bg-[#e6e3dd] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div
                  className="bg-[#d95f2d] h-full rounded-full transition-all duration-300"
                  style={{ width: `${trustScore}%` }}
                />
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#f8f7f5] border border-[#e6e3dd]">
              <div className="text-[11px] font-mono-apex uppercase font-bold text-[#8c8896]">No-Show Rate</div>
              <div className="text-2xl sm:text-3xl font-semibold text-[#111015] mt-1 flex items-baseline gap-1.5">
                <span>{noShowRate}%</span>
                <span className={`text-[11px] font-bold ${noShowRate > 30 ? "text-red-600" : "text-emerald-600"}`}>
                  {noShowRate > 30 ? "High Ghosting" : "Shows Up Primed"}
                </span>
              </div>
              <div className="w-full bg-[#e6e3dd] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    noShowRate > 30 ? "bg-red-500" : "bg-emerald-500"
                  }`}
                  style={{ width: `${noShowRate}%` }}
                />
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#f8f7f5] border border-[#e6e3dd]">
              <div className="text-[11px] font-mono-apex uppercase font-bold text-[#8c8896]">Close Rate</div>
              <div className="text-2xl sm:text-3xl font-semibold text-[#111015] mt-1 flex items-baseline gap-1.5">
                <span>{closeRate}%</span>
                <span className={`text-[11px] font-bold ${closeRate > 35 ? "text-emerald-600" : "text-amber-600"}`}>
                  {closeRate > 35 ? "Order Confirmation" : "Hard Pitch"}
                </span>
              </div>
              <div className="w-full bg-[#e6e3dd] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${closeRate}%` }}
                />
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#f8f7f5] border border-[#e6e3dd]">
              <div className="text-[11px] font-mono-apex uppercase font-bold text-[#8c8896]">Sales Call Duration</div>
              <div className="text-2xl sm:text-3xl font-semibold text-[#111015] mt-1 flex items-baseline gap-1.5">
                <span>{callDuration} Min</span>
                <span className="text-[11px] text-[#5c5866] font-medium">
                  {callDuration <= 30 ? "Order Confirmation" : "60m Pitch"}
                </span>
              </div>
              <div className="w-full bg-[#e6e3dd] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div
                  className="bg-sky-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(callDuration / 65) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Cards: The Old Way vs The OVYRO Method */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Old Way Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#e6e3dd] shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#e6e3dd]">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h3 className="font-semibold text-[#111015]">1-Hour Arbitrage Funnel</h3>
              </div>
              <span className="text-xs font-mono-apex font-semibold px-2 py-0.5 rounded bg-red-500/10 border border-red-500/30 text-red-700">
                Fragile
              </span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#5c5866]">
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-red-500 font-bold">✕</span>
                <span><strong>Ad to Squeeze Page:</strong> Captures cold contacts who immediately forget you.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-red-500 font-bold">✕</span>
                <span><strong>45-Minute Pitch Grind:</strong> Closers spend 45 minutes proving basic legitimacy.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-red-500 font-bold">✕</span>
                <span><strong>45-60% No-Shows:</strong> Zero emotional or time investment beforehand.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-red-500 font-bold">✕</span>
                <span><strong>10-15% Close Rates:</strong> Requires aggressive closing techniques.</span>
              </li>
            </ul>
          </div>

          {/* OVYRO Way Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#d95f2d] shadow-md relative">
            <div className="absolute -top-3 right-5 px-2.5 py-0.5 bg-[#d95f2d] text-white text-[10px] font-mono-apex font-bold rounded shadow-sm">
              RECOMMENDED SPECIFICATION
            </div>
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#e6e3dd]">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <h3 className="font-semibold text-[#111015]">The OVYRO Method (7+ Hours)</h3>
              </div>
              <span className="text-xs font-mono-apex font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-700">
                Compounding
              </span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#5c5866]">
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-emerald-600 font-bold">✓</span>
                <span><strong>YouTube Binge Engine:</strong> Prospects consume 7+ hours of deep teardowns.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-emerald-600 font-bold">✓</span>
                <span><strong>Pre-Sold Trust:</strong> They arrive already understanding your exact framework.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-emerald-600 font-bold">✓</span>
                <span><strong>&gt;85% Show-Up Rate:</strong> Prospects show up eager because they respect your authority.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono-apex text-emerald-600 font-bold">✓</span>
                <span><strong>40-60%+ Close Rates:</strong> 20-minute order confirmation calls to finalize onboarding.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
