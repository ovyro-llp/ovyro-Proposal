"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, ShieldCheck, MessageCircle, ExternalLink, Sparkles } from "lucide-react";

export function ProposalCalculator() {
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "audit",
    "funnel_deploy",
    "youtube_engine",
    "client_conveyor",
  ]);

  const [companyName, setCompanyName] = useState("");
  const [revenueRange, setRevenueRange] = useState("₹3,00,000 - ₹10,00,000/mo ($4K - $15K)");

  const modules = [
    {
      id: "audit",
      name: "Comprehensive 5-Layer Funnel Audit",
      description: "Technical crawl of existing messaging, landing pages, tracking pixels, and conversion leaks.",
      mandatory: true,
      time: "Week 1",
    },
    {
      id: "funnel_deploy",
      name: "Bespoke Funnel & Multi-Step Qualifier Setup",
      description: "Custom Notion-minimalist lander, VSL setup, qualification logic, and scheduling calendar.",
      mandatory: true,
      time: "Week 2-3",
    },
    {
      id: "youtube_engine",
      name: "OVYRO YouTube Binge Engine Setup & Scripts",
      description: "Top 10 high-intent topic roadmaps, thumbnail frameworks, and 'Transfer-of-Trust' greeting video scripts.",
      mandatory: false,
      time: "Week 3-4",
    },
    {
      id: "client_conveyor",
      name: "Client Conveyor System™ & Delivery Ops",
      description: "Private client Slack channel setup, onboarding automation, and KPI tracking to prevent delivery breakdown.",
      mandatory: false,
      time: "Week 4+",
    },
  ];

  const toggleModule = (id: string) => {
    if (id === "audit" || id === "funnel_deploy") return; // mandatory core
    if (selectedModules.includes(id)) {
      setSelectedModules(selectedModules.filter((m) => m !== id));
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  // Build prefilled WhatsApp message for 7875920111
  const rawMessage = `Hi Hrushi, I reviewed the OVYRO Method proposal and funnel architecture. I want to schedule an Architecture Kickoff session for my business.

${companyName.trim() ? `Business: ${companyName.trim()}\n` : ""}${revenueRange ? `Current Cash Flow: ${revenueRange}\n` : ""}
Looking forward to connecting!`.trim();

  const whatsappUrl = `https://wa.me/917875920111?text=${encodeURIComponent(rawMessage)}`;

  return (
    <section id="proposal-calculator" className="py-24 sm:py-32 relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <span>Proposal Engagement Scope</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Deployment Scope &amp; Architecture Kickoff
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            We onboard a limited cohort of clients each month for direct execution. Select your required deployment modules below and message founder Hrushi directly on WhatsApp to coordinate kickoff.
          </p>
        </div>

        {/* Qualification Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2 font-medium text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] shrink-0 animate-pulse" />
            <span>Eligibility: Offers of ≥ ₹50,000 / $2,500 with at least ₹3,00,000 / $4,000/mo existing cash flow.</span>
          </div>
          <span className="text-slate-400 font-mono shrink-0">Bespoke SLA Guaranteed</span>
        </div>

        {/* 2-Column: Module Selector + Direct WhatsApp Kickoff Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Module Selector (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
              Select Deployment Modules:
            </div>

            {modules.map((mod) => {
              const isSelected = selectedModules.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  onClick={() => toggleModule(mod.id)}
                  className={`p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer backdrop-blur-md ${
                    isSelected
                      ? "bg-white/[0.08] border-indigo-400/50 shadow-[0_0_20px_rgba(99,102,241,0.2)] text-white"
                      : "bg-white/[0.02] border-white/10 opacity-70 hover:opacity-100 text-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? "bg-indigo-600 text-white shadow-[0_0_8px_rgba(99,102,241,0.8)]" : "border border-white/30 bg-white/5"
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-sm sm:text-base text-white">{mod.name}</h4>
                          {mod.mandatory && (
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/30 text-amber-300">
                              MANDATORY CORE
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                          {mod.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-400 font-mono shrink-0">
                      {mod.time}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Support Callout */}
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm text-emerald-200 backdrop-blur-md flex items-start gap-3.5">
              <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold mb-1 text-white">
                  Private Agency Slack Channel &amp; Strategic Advisory Included
                </strong>
                Direct daily communication with founder Hrushi and senior strategists throughout the entire deployment and launch cycle.
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Action Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0e111a]/95 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-mono font-bold uppercase tracking-wider mb-2">
                  <MessageCircle className="w-3.5 h-3.5 fill-[#25D366]" />
                  <span>Direct Founder Access</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Schedule Architecture Kickoff
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  Connect with founder Hrushi Sharma on WhatsApp at <strong className="text-white font-semibold">+91 78759 20111</strong> to coordinate your session.
                </p>
              </div>

              {/* Optional Quick Context Inputs */}
              <div className="space-y-3 pt-2 border-t border-white/10 text-xs sm:text-sm">
                <div>
                  <label className="block font-medium text-slate-300 mb-1 font-mono text-xs">
                    Company Website / Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. yourcompany.com"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-white/[0.04] border border-white/15 text-white text-sm focus:border-[#25D366] focus:outline-none transition placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label className="block font-medium text-slate-300 mb-1 font-mono text-xs">
                    Current Monthly Cash Collected
                  </label>
                  <select
                    value={revenueRange}
                    onChange={(e) => setRevenueRange(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0e111a] border border-white/15 text-white text-sm focus:border-[#25D366] focus:outline-none transition"
                  >
                    <option value="Under ₹3,00,000/mo (< $4K)">Under ₹3,00,000/mo (&lt; $4K)</option>
                    <option value="₹3,00,000 - ₹10,00,000/mo ($4K - $15K)">₹3,00,000 - ₹10,00,000/mo ($4K - $15K)</option>
                    <option value="₹10,00,000 - ₹25,00,000/mo ($15K - $30K)">₹10,00,000 - ₹25,00,000/mo ($15K - $30K)</option>
                    <option value="₹25,00,000+/mo ($30K+)">₹25,00,000+/mo ($30K+)</option>
                  </select>
                </div>
              </div>

              {/* Prefilled Message Bubble */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 shadow-inner text-xs space-y-1.5">
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                  <span>Prefilled WhatsApp Message</span>
                  <span className="text-[#25D366] font-semibold">Ready to Send</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#060608] border border-emerald-500/30 text-emerald-300 font-mono text-[11px] whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto">
                  {rawMessage}
                </div>
              </div>

              {/* Direct WhatsApp CTA Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold py-4 px-6 rounded-xl shadow-[0_0_25px_rgba(37,211,102,0.4)] transition flex items-center justify-center gap-2.5 text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Message on WhatsApp (7875920111)</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>

              <div className="text-[11px] text-slate-400 text-center space-y-0.5 font-mono">
                <div>Direct line: <strong className="text-white">+91 78759 20111</strong> · Hrushi Sharma</div>
                <div>Typical response time: under 15 minutes during business hours.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
