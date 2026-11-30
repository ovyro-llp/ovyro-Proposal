"use client";

import React from "react";
import { FORTRESS_PILLARS } from "@/data/proposal-content";
import { Shield, AlertTriangle, TrendingUp, Repeat, BookOpen, Users } from "lucide-react";

export function FortressPillars() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Shield":
        return <Shield className="w-5 h-5 text-amber-400" />;
      case "AlertTriangle":
        return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      case "TrendingUp":
        return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case "Repeat":
        return <Repeat className="w-5 h-5 text-sky-400" />;
      case "BookOpen":
        return <BookOpen className="w-5 h-5 text-purple-400" />;
      case "Users":
        return <Users className="w-5 h-5 text-indigo-400" />;
      default:
        return <Shield className="w-5 h-5 text-cyan-400" />;
    }
  };

  const getPillarDiagram = (pillarId: string) => {
    switch (pillarId) {
      case "margins":
        return (
          <div className="mt-4 p-2.5 rounded-lg bg-[#0a0d14] border border-emerald-500/30 shadow-inner">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 mb-1">
              Pricing Gap · Price vs. 8x Perceived Value
            </div>
            <img
              src="/images/gdoc/img_18.png"
              alt="The Golden Gap Diagram"
              className="w-full h-24 object-contain rounded"
            />
          </div>
        );
      case "education":
        return (
          <div className="mt-4 p-2.5 rounded-lg bg-[#0a0d14] border border-purple-500/30 shadow-inner">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-400 mb-1">
              Content Pipeline Kanban
            </div>
            <img
              src="/images/gdoc/img_20.png"
              alt="Content Creation System Kanban Board"
              className="w-full h-24 object-cover rounded"
            />
          </div>
        );
      case "salesperson":
        return (
          <div className="mt-4 p-2.5 rounded-lg bg-[#0a0d14] border border-indigo-500/30 shadow-inner">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-400 mb-1">
              Productization vs. Bespoke Hours
            </div>
            <img
              src="/images/gdoc/img_21.png"
              alt="Productization: Experience vs Product"
              className="w-full h-20 object-contain rounded"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="pillars" className="py-24 sm:py-32 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <span>The Fortress Effect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            The 6 Fortress Pillars
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Six structural competitive advantages an owned YouTube acquisition system creates for your business.
          </p>
        </div>

        {/* 6 Feature Cards with Generous Spacing and Embedded Google Doc Diagrams */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FORTRESS_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className={`p-6 sm:p-8 rounded-2xl border ${pillar.tint} bg-white/[0.03] backdrop-blur-md transition-all hover:bg-white/[0.06] hover:border-cyan-500/40 flex flex-col justify-between`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 shadow-sm flex items-center justify-center mb-4">
                  {getIcon(pillar.iconName)}
                </div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {pillar.subtitle}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              {/* Embedded diagram if available */}
              {getPillarDiagram(pillar.id)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
