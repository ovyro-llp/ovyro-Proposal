"use client";

import React, { useState } from "react";
import { CLIENT_WINS, ClientWin } from "@/data/testimonials-data";
import { CheckCircle2, ShieldCheck, ZoomIn, X, ExternalLink } from "lucide-react";

export function TestimonialsVault() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activeModalWin, setActiveModalWin] = useState<ClientWin | null>(null);

  const filteredWins = activeFilter === "all"
    ? CLIENT_WINS
    : CLIENT_WINS.filter((w) => w.category === activeFilter);

  const counts = {
    all: CLIENT_WINS.length,
    revenue: CLIENT_WINS.filter((w) => w.category === "Revenue & Cash").length,
    feedback: CLIENT_WINS.filter((w) => w.category === "Client Feedback").length,
    pipeline: CLIENT_WINS.filter((w) => w.category === "Pipeline & Booking").length,
  };

  return (
    <section id="proof-archive" className="py-8 relative text-[#111015]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Client Results · 30 Primary Evidence Records</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111015] tracking-tight">
              Client Win Archive
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5c5866] leading-relaxed">
              Unfiltered Slack notifications, Stripe payouts, and calendar booking screenshots from client deployments. Tap any record to inspect full resolution.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#f8f7f5] border border-[#e6e3dd] rounded-xl shrink-0 backdrop-blur-md">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                activeFilter === "all"
                  ? "bg-[#d95f2d] text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]"
                  : "text-[#8c8896] hover:text-[#111015]"
              }`}
            >
              All Records ({counts.all})
            </button>
            <button
              onClick={() => setActiveFilter("Revenue & Cash")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                activeFilter === "Revenue & Cash"
                  ? "bg-[#d95f2d] text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]"
                  : "text-[#8c8896] hover:text-[#111015]"
              }`}
            >
              Revenue &amp; Cash ({counts.revenue})
            </button>
            <button
              onClick={() => setActiveFilter("Client Feedback")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                activeFilter === "Client Feedback"
                  ? "bg-[#d95f2d] text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]"
                  : "text-[#8c8896] hover:text-[#111015]"
              }`}
            >
              Slack Feedback ({counts.feedback})
            </button>
            <button
              onClick={() => setActiveFilter("Pipeline & Booking")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                activeFilter === "Pipeline & Booking"
                  ? "bg-[#d95f2d] text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]"
                  : "text-[#8c8896] hover:text-[#111015]"
              }`}
            >
              Pipeline ({counts.pipeline})
            </button>
          </div>
        </div>

        {/* 30-Item Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredWins.map((win, idx) => (
            <div
              key={win.id}
              onClick={() => setActiveModalWin(win)}
              className="group cursor-pointer p-4 sm:p-5 rounded-2xl bg-white border border-[#e6e3dd] hover:border-cyan-400/40 hover:bg-[#f3f1ec] backdrop-blur-md shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Zoom Overlay */}
                <div className="relative rounded-xl overflow-hidden border border-[#e6e3dd] bg-[#f8f7f5] mb-3.5 aspect-[16/10] flex items-center justify-center p-2 shadow-inner">
                  <img
                    src={win.file}
                    alt={win.title}
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-200"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#060608]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-[#111015] text-xs font-mono font-bold backdrop-blur-xs">
                    <ZoomIn className="w-4 h-4 text-[#d95f2d]" />
                    <span>Click to Enlarge</span>
                  </div>
                </div>

                {/* Card Meta */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8c8896]">
                    Record #{idx + 1 < 10 ? `0${idx + 1}` : idx + 1} · {win.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-[#111015] mb-1 group-hover:text-cyan-300 transition-colors">
                  {win.title}
                </h4>

                <p className="text-xs text-[#5c5866] leading-relaxed">
                  {win.highlight}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#e6e3dd] flex items-center justify-between text-[11px] font-mono text-[#8c8896]">
                <span>The OVYRO Method™</span>
                <span className="text-[#d95f2d] font-semibold flex items-center gap-1 group-hover:underline">
                  Inspect Record <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeModalWin && (
          <div
            className="fixed inset-0 z-50 bg-[#060608]/90 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center animate-fadeIn"
            onClick={() => setActiveModalWin(null)}
          >
            <div
              className="relative max-w-5xl w-full max-h-[90vh] bg-white rounded-2xl border border-[#e6e3dd] shadow-[0_25px_60px_rgba(0,0,0,0.8)] p-4 sm:p-6 flex flex-col justify-between overflow-hidden text-[#111015]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#e6e3dd] mb-4">
                <div>
                  <div className="text-[10px] font-mono uppercase font-bold text-[#8c8896] tracking-wider">
                    {activeModalWin.category} · Verified Proof
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#111015]">
                    {activeModalWin.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModalWin(null)}
                  className="w-8 h-8 rounded-full bg-[#f3f1ec] border border-[#e6e3dd] flex items-center justify-center text-[#5c5866] hover:text-[#111015] hover:bg-white/10 transition"
                  aria-label="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Full Image */}
              <div className="flex-1 overflow-auto flex items-center justify-center bg-[#f8f7f5] rounded-xl p-2 sm:p-4 border border-[#e6e3dd] min-h-[300px]">
                <img
                  src={activeModalWin.file}
                  alt={activeModalWin.title}
                  className="max-h-[65vh] w-auto object-contain rounded"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-3 border-t border-[#e6e3dd] mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5c5866] font-mono">
                <span>{activeModalWin.highlight}</span>
                <span className="text-[#d95f2d] font-bold">Documented Client Win</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
