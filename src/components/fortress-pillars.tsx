"use client";

import React from "react";
import { FORTRESS_PILLARS } from "@/data/proposal-content";
import { Shield, AlertTriangle, TrendingUp, Repeat, BookOpen, Users } from "lucide-react";

export function FortressPillars() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Shield":
        return <Shield className="w-5 h-5 text-amber-700" />;
      case "AlertTriangle":
        return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      case "TrendingUp":
        return <TrendingUp className="w-5 h-5 text-emerald-700" />;
      case "Repeat":
        return <Repeat className="w-5 h-5 text-sky-400" />;
      case "BookOpen":
        return <BookOpen className="w-5 h-5 text-purple-400" />;
      case "Users":
        return <Users className="w-5 h-5 text-indigo-400" />;
      default:
        return <Shield className="w-5 h-5 text-[#d95f2d]" />;
    }
  };

  const getPillarDiagram = (pillarId: string) => {
    switch (pillarId) {
      case "margins":
        return (
          <div className="mt-4 p-2.5 rounded-lg bg-[#f8f7f5] border border-emerald-500/30 shadow-inner">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 mb-1">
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
          <div className="mt-4 p-2.5 rounded-lg bg-[#f8f7f5] border border-purple-500/30 shadow-inner">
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
          <div className="mt-4 p-2.5 rounded-lg bg-[#f8f7f5] border border-indigo-500/30 shadow-inner">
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
    <section id="pillars" className="py-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#d95f2d]/10 border border-[#d95f2d]/30 text-[#d95f2d] text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <span>The Fortress Effect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111015] tracking-tight">
            The 6 Fortress Pillars
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5c5866] leading-relaxed">
            Six structural competitive advantages an owned YouTube acquisition system creates for your business.
          </p>
        </div>

        {/* 6 Feature Cards with Generous Spacing and Embedded Google Doc Diagrams */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FORTRESS_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className={`p-6 sm:p-8 rounded-2xl border ${pillar.tint} bg-white backdrop-blur-md transition-all hover:bg-[#f3f1ec] hover:border-cyan-500/40 flex flex-col justify-between`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#e6e3dd] shadow-sm flex items-center justify-center mb-4">
                  {getIcon(pillar.iconName)}
                </div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8c8896] mb-1">
                  {pillar.subtitle}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#111015] mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c5866] leading-relaxed">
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
