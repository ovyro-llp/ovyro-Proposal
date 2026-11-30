"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { FunnelArchitecture } from "./funnel-architecture";
import { Rule7114Simulator } from "./rule-7114-simulator";
import { AcquisitionRoiCalculator } from "./acquisition-roi-calculator";
import { ProofGallery } from "./proof-gallery";
import { TestimonialsVault } from "./testimonials-vault";
import { DeliverySystem } from "./delivery-system";
import { FortressPillars } from "./fortress-pillars";
import { TrustGapSection } from "./trust-gap-section";
import { YoutubeMoat } from "./youtube-moat";

export type SheetType =
  | "architecture"
  | "simulator"
  | "trust-gap"
  | "moat"
  | "calculator"
  | "evidence"
  | "delivery"
  | "kickoff"
  | null;

interface SheetDrawerProps {
  activeSheet: SheetType;
  onClose: () => void;
  onOpenSheet: (sheet: SheetType) => void;
}

export function SheetDrawer({ activeSheet, onClose, onOpenSheet }: SheetDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (activeSheet) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeSheet, onClose]);

  if (!activeSheet) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-300">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#08070a]/80 backdrop-blur-md cursor-pointer transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in Sheet Container */}
      <div className="relative w-full max-w-5xl h-full bg-[#100e13] border-l border-[#232028] shadow-2xl flex flex-col z-10 overflow-hidden">
        {/* Sheet Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232028] bg-[#08070a]/90 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#e0794f] shadow-[0_0_8px_#e0794f]" />
            <span className="font-mono-apex text-xs uppercase tracking-[0.25em] text-[#bfb8c1]">
              OVYRO DEEP DIVE //{" "}
              {activeSheet === "architecture" && "Funnel Architecture"}
              {activeSheet === "simulator" && "7-11-4 Simulator"}
              {activeSheet === "trust-gap" && "The Trust Gap"}
              {activeSheet === "moat" && "YouTube Organic Moat"}
              {activeSheet === "calculator" && "ROI & Economics Model"}
              {activeSheet === "evidence" && "Client Proof & Win Vault"}
              {activeSheet === "delivery" && "Roadmap & Delivery"}
              {activeSheet === "kickoff" && "Initiate Architecture Call"}
            </span>
          </div>

          <button
            onClick={onClose}
            className="flex items-center gap-2 font-mono-apex text-xs text-[#bfb8c1] hover:text-[#edeae6] bg-[#18151f] hover:bg-[#232028] px-3 py-1.5 rounded-full border border-[#232028] transition-all cursor-pointer"
          >
            <span>ESC</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Sheet Content Body */}
        <div className="flex-1 overflow-y-auto px-6 py-8 md:px-12 md:py-12 space-y-12">
          {activeSheet === "trust-gap" && (
            <div className="space-y-8">
              <TrustGapSection />
              <div className="p-6 rounded-xl border border-[#232028] bg-[#14111a] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-semibold text-[#edeae6]">Next: Explore the Solution</h4>
                  <p className="text-sm text-[#bfb8c1]">See how the Google 7-11-4 rule resolves the Trust Gap.</p>
                </div>
                <button
                  onClick={() => onOpenSheet("simulator")}
                  className="apex-button-primary cursor-pointer text-xs"
                >
                  Test 7-11-4 Model ↗
                </button>
              </div>
            </div>
          )}

          {activeSheet === "simulator" && (
            <div className="space-y-8">
              <Rule7114Simulator />
              <div className="p-6 rounded-xl border border-[#232028] bg-[#14111a] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-semibold text-[#edeae6]">Next: Review Topologies</h4>
                  <p className="text-sm text-[#bfb8c1]">Examine the 5-layer funnel architecture mapped to your model.</p>
                </div>
                <button
                  onClick={() => onOpenSheet("architecture")}
                  className="apex-button-primary cursor-pointer text-xs"
                >
                  Inspect Architecture ↗
                </button>
              </div>
            </div>
          )}

          {activeSheet === "architecture" && (
            <div className="space-y-8">
              <FunnelArchitecture />
              <div className="p-6 rounded-xl border border-[#232028] bg-[#14111a] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-semibold text-[#edeae6]">Next: Calculate Pipeline Return</h4>
                  <p className="text-sm text-[#bfb8c1]">Model your customer lifetime value and client acquisition return.</p>
                </div>
                <button
                  onClick={() => onOpenSheet("calculator")}
                  className="apex-button-primary cursor-pointer text-xs"
                >
                  Launch ROI Calculator ↗
                </button>
              </div>
            </div>
          )}

          {activeSheet === "moat" && (
            <div className="space-y-8">
              <YoutubeMoat />
              <FortressPillars />
            </div>
          )}

          {activeSheet === "calculator" && (
            <div className="space-y-8">
              <AcquisitionRoiCalculator />
              <div className="p-6 rounded-xl border border-[#232028] bg-[#14111a] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-semibold text-[#edeae6]">Ready to deploy this engine?</h4>
                  <p className="text-sm text-[#bfb8c1]">Kickoff your tailored architecture sprint directly with Hrushi.</p>
                </div>
                <button
                  onClick={() => onOpenSheet("kickoff")}
                  className="apex-button-primary cursor-pointer text-xs"
                >
                  Kickoff via WhatsApp ↗
                </button>
              </div>
            </div>
          )}

          {activeSheet === "evidence" && (
            <div className="space-y-12">
              <ProofGallery />
              <TestimonialsVault />
            </div>
          )}

          {activeSheet === "delivery" && (
            <div className="space-y-12">
              <DeliverySystem />
              <FortressPillars />
            </div>
          )}

          {activeSheet === "kickoff" && (
            <div className="max-w-xl mx-auto py-8 text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#18151f] border border-[#232028]">
                <span className="w-2 h-2 rounded-full bg-[#e0794f] animate-ping" />
                <span className="font-mono-apex text-xs uppercase tracking-[0.2em] text-[#edeae6]">
                  DIRECT FOUNDER ACCESS
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#edeae6]">
                  Initiate Your Architecture Sprint
                </h3>
                <p className="text-sm md:text-base text-[#bfb8c1] max-w-md mx-auto leading-relaxed">
                  Connect directly with founder Hrushi Sharma. We review your current acquisition math, map your custom 7-11-4 topology, and verify fit.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-[#232028] bg-[#18151f]/80 text-left space-y-4">
                <div className="flex items-center justify-between text-xs font-mono-apex text-[#bfb8c1] border-b border-[#232028] pb-3">
                  <span>DEPLOYMENT LEAD</span>
                  <span className="text-[#edeae6] font-semibold">Hrushi Sharma</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono-apex text-[#bfb8c1] border-b border-[#232028] pb-3">
                  <span>COMMUNICATION CHANNEL</span>
                  <span className="text-[#25D366] font-semibold">WhatsApp Direct (+91 7875920111)</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono-apex text-[#bfb8c1]">
                  <span>RESPONSE WINDOW</span>
                  <span className="text-[#edeae6]">Under 2 hours (Business days)</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/917875920111?text=${encodeURIComponent(
                    "Hi Hrushi, I reviewed the OVYRO client acquisition architecture and would like to discuss deploying this for our business."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apex-button-primary text-sm py-4 px-8 w-full justify-center shadow-[0_0_30px_rgba(224,121,79,0.3)] hover:shadow-[0_0_45px_rgba(224,121,79,0.5)]"
                >
                  Open WhatsApp Chat (+91 7875920111) ↗
                </a>
                <p className="mt-3 text-xs font-mono-apex text-[#bfb8c1]">
                  Zero sales pressure. Direct technical and strategic architecture review.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
