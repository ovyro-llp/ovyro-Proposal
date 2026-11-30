"use client";

import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#060608] border-t border-white/10 pt-20 pb-14 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 sm:gap-10 mb-14">
          {/* Column 1: Brand */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-black text-xs shadow-[0_0_12px_rgba(99,102,241,0.5)]">
                OV
              </div>
              <span className="font-extrabold text-base tracking-tight text-white">
                OVYRO LLP
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              We audit, engineer, and deploy high-converting client acquisition funnels powered by YouTube and the Google 7-11-4 Rule for B2B founders and scaling brands.
            </p>
            <div className="text-[11px] text-slate-500 font-mono pt-2">
              © {new Date().getFullYear()} OVYRO LLP. All rights reserved.
            </div>
          </div>

          {/* Column 2: The Method */}
          <div>
            <div className="font-mono font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              The Method
            </div>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#trust-gap" className="hover:text-white transition">The Core Problem</a></li>
              <li><a href="#simulator" className="hover:text-white transition">Google 7-11-4 Rule</a></li>
              <li><a href="#youtube-moat" className="hover:text-white transition">YouTube Trust Moat</a></li>
              <li><a href="#delivery-system" className="hover:text-white transition">Client Conveyor™</a></li>
              <li><a href="#delivery-system" className="hover:text-white transition">Transfer of Trust</a></li>
            </ul>
          </div>

          {/* Column 3: Funnel Verticals */}
          <div>
            <div className="font-mono font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Funnels
            </div>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#interactive-funnel" className="hover:text-white transition">B2B Consultation</a></li>
              <li><a href="#interactive-funnel" className="hover:text-white transition">Automated Webinars</a></li>
              <li><a href="#interactive-funnel" className="hover:text-white transition">Lead Magnet / Tripwire</a></li>
              <li><a href="#interactive-funnel" className="hover:text-white transition">Hybrid B2B + B2C</a></li>
            </ul>
          </div>

          {/* Column 4: Economics & Scope */}
          <div>
            <div className="font-mono font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Economics &amp; Scope
            </div>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#roi-calculator" className="text-cyan-400 hover:text-cyan-300 transition font-bold">ROI Forecast Calculator</a></li>
              <li><a href="#proof-gallery" className="hover:text-white transition">Client Case Studies</a></li>
              <li><a href="#delivery-system" className="hover:text-white transition">DFY 4-Phase Roadmap</a></li>
              <li><a href="#proposal-calculator" className="hover:text-white transition">Engagement Proposal</a></li>
            </ul>
          </div>

          {/* Column 5: Compliance */}
          <div>
            <div className="font-mono font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Compliance &amp; Legal
            </div>
            <ul className="space-y-2 text-slate-400">
              <li><span className="hover:text-white transition cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-white transition cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-white transition cursor-pointer">Earnings Disclaimer</span></li>
              <li><span className="hover:text-white transition cursor-pointer">DPDP Act 2023</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-8 border-t border-white/10 text-[11px] sm:text-xs text-slate-500 leading-relaxed font-mono">
          <p>
            <strong className="text-slate-400">Disclaimer:</strong> Results and case metrics cited are from verified past client engagements. Client outcomes depend heavily on market demand, offer quality, pricing structure, founder commitment to content production, and ad spend capitalization. OVYRO does not guarantee specific revenue figures; we provide institutional sales systems, technical funnel infrastructure, and strategic consulting.
          </p>
        </div>
      </div>
    </footer>
  );
}
