"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Menu, X, Sparkles } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(timer);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Cyber Telemetry Ribbon */}
      <div className="w-full bg-[#030305]/95 border-b border-white/5 px-4 sm:px-6 lg:px-12 py-1.5 flex items-center justify-between text-[10px] font-mono tracking-wider text-slate-400">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>SYS: OPTIMAL</span>
          </span>
          <span className="hidden md:inline text-slate-600">//</span>
          <span className="hidden md:inline text-slate-300">OVYRO CLIENT ACQUISITION ENGINE v2.4</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 hidden sm:inline">PROTOCOL:</span>
            <span className="text-cyan-400 font-semibold">GOOGLE 7-11-4</span>
          </div>
          <span className="hidden sm:inline text-slate-600">|</span>
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="text-slate-500">LOCAL:</span>
            <span className="text-white font-bold">{time || "00:00:00"}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <nav
        className={`w-full transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#060608]/90 backdrop-blur-xl border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
            : "bg-[#060608]/70 backdrop-blur-md border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 sm:h-18 flex items-center justify-between gap-2">
          {/* Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-black text-sm tracking-tighter shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:brightness-110 transition-all shrink-0">
                OV
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5">
                  OVYRO
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 uppercase tracking-wider">
                    Method™
                  </span>
                </span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 tracking-wide uppercase font-semibold truncate max-w-[160px] sm:max-w-none">
                  Client Acquisition Blueprint
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium text-slate-300">
            <a href="#trust-gap" className="hover:text-white transition-colors">
              Core Problem
            </a>
            <a href="#simulator" className="hover:text-white transition-colors flex items-center gap-1.5">
              7-11-4 Rule
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            </a>
            <a href="#interactive-funnel" className="hover:text-white transition-colors">
              Architecture
            </a>
            <a href="#youtube-moat" className="hover:text-white transition-colors">
              YouTube Moat
            </a>
            <a href="#roi-calculator" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors flex items-center gap-1">
              <span>ROI Forecast</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            </a>
            <a href="#delivery-system" className="hover:text-white transition-colors">
              Delivery Scope
            </a>
            <a href="#proof-archive" className="hover:text-white transition-colors">
              Client Wins (30)
            </a>
          </div>

          {/* CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#proposal-calculator"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-indigo-600 to-primary hover:from-indigo-500 hover:to-indigo-600 text-white text-[13.5px] font-semibold px-4 sm:px-5 py-2.5 rounded-lg shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all transform active:scale-95 border border-indigo-400/30"
            >
              <span>Review Scope &amp; Apply</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0a0d14]/95 backdrop-blur-xl border-b border-white/10 px-6 pt-3 pb-6 space-y-3 shadow-2xl">
            <a
              href="#trust-gap"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-1.5"
            >
              Core Problem
            </a>
            <a
              href="#simulator"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-1.5"
            >
              7-11-4 Rule
            </a>
            <a
              href="#interactive-funnel"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-1.5"
            >
              Funnel Architecture
            </a>
            <a
              href="#youtube-moat"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-1.5"
            >
              YouTube Moat
            </a>
            <a
              href="#roi-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold text-cyan-400 py-1.5"
            >
              ROI Forecast Calculator
            </a>
            <a
              href="#delivery-system"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-1.5"
            >
              Scope &amp; Delivery
            </a>
            <a
              href="#proof-archive"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-300 hover:text-white py-1.5"
            >
              Client Wins (30 Records)
            </a>
            <a
              href="#proposal-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold py-3 rounded-lg mt-3 shadow-lg"
            >
              Review Scope &amp; Apply
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
