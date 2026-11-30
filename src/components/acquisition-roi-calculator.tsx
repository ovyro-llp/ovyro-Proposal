"use client";

import React, { useState, useMemo } from "react";
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Users,
  Target,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  RotateCcw,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface CurrencyBaseline {
  defaultBudget: number;
  budgetPresets: number[];
  budgetMin: number;
  budgetMax: number;
  budgetStep: number;
  defaultCpl: number;
  cplPresets: number[];
  cplMin: number;
  cplMax: number;
  cplStep: number;
  defaultAov: number;
  aovPresets: number[];
  aovMin: number;
  aovMax: number;
  aovStep: number;
  sensitivityCpls: number[];
}

interface IndustryConfig {
  id: string;
  name: string;
  badge: string;
  leadLabel: string;
  callLabel: string;
  dealLabel: string;
  dealValueLabel: string;
  defaultQual: number;
  preBookRate: number; // % of pre-educated leads booking a call
  coldBookRate: number; // % of raw/cold leads booking a call
  defaultShowup: number; // % of pre-educated booked calls attending
  coldShowup: number; // % of raw booked calls attending
  defaultCloseRate: number; // % of pre-educated attended calls closing
  coldCloseRate: number; // % of raw attended calls closing
  defaultMargin: number;
  inr: CurrencyBaseline;
  usd: CurrencyBaseline;
}

const INDUSTRIES: IndustryConfig[] = [
  {
    id: "b2b",
    name: "B2B Agency & Consulting",
    badge: "HIGH-TICKET B2B",
    leadLabel: "Targeted Inquiries",
    callLabel: "Strategy Sessions",
    dealLabel: "Retainer Clients",
    dealValueLabel: "Average Client LTV / Retainer",
    defaultQual: 50,
    preBookRate: 25,
    coldBookRate: 5,
    defaultShowup: 80,
    coldShowup: 50,
    defaultCloseRate: 35,
    coldCloseRate: 12,
    defaultMargin: 65,
    inr: {
      defaultBudget: 150000,
      budgetPresets: [50000, 100000, 150000, 250000, 500000],
      budgetMin: 25000,
      budgetMax: 1000000,
      budgetStep: 25000,
      defaultCpl: 500,
      cplPresets: [250, 400, 500, 750, 1000],
      cplMin: 100,
      cplMax: 2000,
      cplStep: 50,
      defaultAov: 250000,
      aovPresets: [100000, 150000, 250000, 400000, 600000],
      aovMin: 50000,
      aovMax: 1500000,
      aovStep: 25000,
      sensitivityCpls: [350, 500, 750],
    },
    usd: {
      defaultBudget: 2500,
      budgetPresets: [1000, 2500, 5000, 10000, 20000],
      budgetMin: 500,
      budgetMax: 30000,
      budgetStep: 500,
      defaultCpl: 25,
      cplPresets: [15, 20, 25, 40, 60],
      cplMin: 10,
      cplMax: 150,
      cplStep: 5,
      defaultAov: 5000,
      aovPresets: [2500, 5000, 8000, 12000, 20000],
      aovMin: 1000,
      aovMax: 50000,
      aovStep: 1000,
      sensitivityCpls: [18, 25, 40],
    },
  },
  {
    id: "saas",
    name: "Enterprise SaaS & Tech",
    badge: "SOFTWARE & TECH",
    leadLabel: "Demo Requests",
    callLabel: "Product Demos",
    dealLabel: "Enterprise ACV Deals",
    dealValueLabel: "Annual Contract Value (ACV)",
    defaultQual: 55,
    preBookRate: 30,
    coldBookRate: 8,
    defaultShowup: 85,
    coldShowup: 55,
    defaultCloseRate: 30,
    coldCloseRate: 10,
    defaultMargin: 80,
    inr: {
      defaultBudget: 250000,
      budgetPresets: [100000, 200000, 250000, 500000, 1000000],
      budgetMin: 50000,
      budgetMax: 2000000,
      budgetStep: 50000,
      defaultCpl: 800,
      cplPresets: [400, 600, 800, 1200, 1800],
      cplMin: 200,
      cplMax: 3000,
      cplStep: 100,
      defaultAov: 400000,
      aovPresets: [200000, 350000, 400000, 800000, 1500000],
      aovMin: 100000,
      aovMax: 3000000,
      aovStep: 50000,
      sensitivityCpls: [600, 800, 1200],
    },
    usd: {
      defaultBudget: 4000,
      budgetPresets: [2000, 4000, 8000, 15000, 30000],
      budgetMin: 1000,
      budgetMax: 50000,
      budgetStep: 1000,
      defaultCpl: 45,
      cplPresets: [25, 35, 45, 75, 120],
      cplMin: 15,
      cplMax: 250,
      cplStep: 5,
      defaultAov: 8000,
      aovPresets: [4000, 8000, 15000, 25000, 50000],
      aovMin: 2000,
      aovMax: 100000,
      aovStep: 1000,
      sensitivityCpls: [30, 45, 70],
    },
  },
  {
    id: "coaching",
    name: "Coaching & Masterminds",
    badge: "EDUCATION & ADVISORY",
    leadLabel: "Application Inquiries",
    callLabel: "Enrollment Calls",
    dealLabel: "Program Enrollees",
    dealValueLabel: "Program Tuition / Ticket Size",
    defaultQual: 60,
    preBookRate: 35,
    coldBookRate: 10,
    defaultShowup: 85,
    coldShowup: 55,
    defaultCloseRate: 40,
    coldCloseRate: 15,
    defaultMargin: 85,
    inr: {
      defaultBudget: 100000,
      budgetPresets: [35000, 75000, 100000, 200000, 400000],
      budgetMin: 20000,
      budgetMax: 800000,
      budgetStep: 20000,
      defaultCpl: 350,
      cplPresets: [180, 250, 350, 500, 800],
      cplMin: 80,
      cplMax: 1500,
      cplStep: 25,
      defaultAov: 150000,
      aovPresets: [60000, 100000, 150000, 250000, 500000],
      aovMin: 30000,
      aovMax: 1000000,
      aovStep: 15000,
      sensitivityCpls: [250, 350, 500],
    },
    usd: {
      defaultBudget: 2000,
      budgetPresets: [750, 1500, 2000, 5000, 10000],
      budgetMin: 500,
      budgetMax: 20000,
      budgetStep: 250,
      defaultCpl: 18,
      cplPresets: [10, 14, 18, 28, 45],
      cplMin: 5,
      cplMax: 100,
      cplStep: 2,
      defaultAov: 3500,
      aovPresets: [1500, 3000, 3500, 6000, 10000],
      aovMin: 800,
      aovMax: 25000,
      aovStep: 250,
      sensitivityCpls: [12, 18, 28],
    },
  },
  {
    id: "ecom_services",
    name: "High-Ticket Services & Health",
    badge: "SERVICES & CLINICAL",
    leadLabel: "Patient / Client Requests",
    callLabel: "Clinical Consultations",
    dealLabel: "Retained Clients",
    dealValueLabel: "Package / Case Value",
    defaultQual: 50,
    preBookRate: 28,
    coldBookRate: 7,
    defaultShowup: 80,
    coldShowup: 50,
    defaultCloseRate: 35,
    coldCloseRate: 14,
    defaultMargin: 70,
    inr: {
      defaultBudget: 125000,
      budgetPresets: [40000, 80000, 125000, 250000, 500000],
      budgetMin: 25000,
      budgetMax: 1000000,
      budgetStep: 25000,
      defaultCpl: 450,
      cplPresets: [200, 320, 450, 650, 950],
      cplMin: 100,
      cplMax: 2000,
      cplStep: 50,
      defaultAov: 200000,
      aovPresets: [80000, 140000, 200000, 350000, 600000],
      aovMin: 40000,
      aovMax: 1200000,
      aovStep: 20000,
      sensitivityCpls: [320, 450, 650],
    },
    usd: {
      defaultBudget: 2200,
      budgetPresets: [800, 1500, 2200, 4500, 9000],
      budgetMin: 500,
      budgetMax: 20000,
      budgetStep: 250,
      defaultCpl: 22,
      cplPresets: [12, 18, 22, 35, 55],
      cplMin: 8,
      cplMax: 120,
      cplStep: 2,
      defaultAov: 4000,
      aovPresets: [1800, 3000, 4000, 7500, 15000],
      aovMin: 1000,
      aovMax: 30000,
      aovStep: 500,
      sensitivityCpls: [15, 22, 35],
    },
  },
];

export function AcquisitionRoiCalculator() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("b2b");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [showFormulas, setShowFormulas] = useState<boolean>(false);

  const activeInd = useMemo(
    () => INDUSTRIES.find((ind) => ind.id === selectedIndustry) || INDUSTRIES[0],
    [selectedIndustry]
  );

  const isUSD = currency === "USD";
  const baseline = isUSD ? activeInd.usd : activeInd.inr;

  // Form State
  const [budget, setBudget] = useState<number>(baseline.defaultBudget);
  const [cpl, setCpl] = useState<number>(baseline.defaultCpl);
  const [qualPct, setQualPct] = useState<number>(activeInd.defaultQual);
  const [showupRate, setShowupRate] = useState<number>(activeInd.defaultShowup);
  const [closeRate, setCloseRate] = useState<number>(activeInd.defaultCloseRate);
  const [aov, setAov] = useState<number>(baseline.defaultAov);
  const [marginPct, setMarginPct] = useState<number>(activeInd.defaultMargin);

  // Switch Industry helper
  const handleIndustryChange = (indId: string) => {
    const next = INDUSTRIES.find((i) => i.id === indId);
    if (!next) return;
    const nextBaseline = isUSD ? next.usd : next.inr;
    setSelectedIndustry(indId);
    setBudget(nextBaseline.defaultBudget);
    setCpl(nextBaseline.defaultCpl);
    setQualPct(next.defaultQual);
    setShowupRate(next.defaultShowup);
    setCloseRate(next.defaultCloseRate);
    setAov(nextBaseline.defaultAov);
    setMarginPct(next.defaultMargin);
  };

  // Switch Currency helper
  const handleCurrencyChange = (newCurr: "INR" | "USD") => {
    if (newCurr === currency) return;
    setCurrency(newCurr);
    const nextBaseline = newCurr === "USD" ? activeInd.usd : activeInd.inr;
    setBudget(nextBaseline.defaultBudget);
    setCpl(nextBaseline.defaultCpl);
    setAov(nextBaseline.defaultAov);
  };

  // Reset to current Industry baseline
  const handleResetBaseline = () => {
    setBudget(baseline.defaultBudget);
    setCpl(baseline.defaultCpl);
    setQualPct(activeInd.defaultQual);
    setShowupRate(activeInd.defaultShowup);
    setCloseRate(activeInd.defaultCloseRate);
    setAov(baseline.defaultAov);
    setMarginPct(activeInd.defaultMargin);
  };

  // Mathematically airtight funnel calculator engine
  const runFunnel = (
    inBudget: number,
    inCpl: number,
    inQualPct: number,
    inShowup: number,
    inClose: number,
    inAov: number,
    inMargin: number
  ) => {
    const safeCpl = Math.max(1, inCpl);
    const totalLeads = inBudget / safeCpl;

    // Two-stream decomposition
    const preLeads = totalLeads * (inQualPct / 100);
    const coldLeads = totalLeads * (1 - inQualPct / 100);

    // Booked & Attended calls
    const preCalls = preLeads * (activeInd.preBookRate / 100) * (inShowup / 100);
    const coldCalls = coldLeads * (activeInd.coldBookRate / 100) * (activeInd.coldShowup / 100);
    const totalCalls = preCalls + coldCalls;

    // Closed deals
    const preDeals = preCalls * (inClose / 100);
    const coldDeals = coldCalls * (activeInd.coldCloseRate / 100);
    const totalDeals = preDeals + coldDeals;

    // Financial calculations
    const grossRevenue = totalDeals * inAov;
    const grossContribution = grossRevenue * (inMargin / 100);
    const netProfit = grossContribution - inBudget;
    const roas = inBudget > 0 ? grossRevenue / inBudget : 0;
    const cac = totalDeals > 0 ? inBudget / totalDeals : 0;
    const perDealContribution = inAov * (inMargin / 100);
    const breakEvenDeals = perDealContribution > 0 ? inBudget / perDealContribution : 0;

    // Baseline comparison (Old 1-hour cold funnel baseline)
    const oldCalls = totalLeads * (activeInd.coldBookRate / 100) * (activeInd.coldShowup / 100);
    const oldDeals = oldCalls * (activeInd.coldCloseRate / 100);
    const oldGrossRevenue = oldDeals * inAov;
    const oldGrossContribution = oldGrossRevenue * (inMargin / 100);
    const oldNetProfit = oldGrossContribution - inBudget;
    const profitLift = netProfit - oldNetProfit;

    return {
      totalLeads,
      preLeads,
      coldLeads,
      totalCalls,
      preCalls,
      coldCalls,
      totalDeals,
      preDeals,
      coldDeals,
      grossRevenue,
      grossContribution,
      netProfit,
      roas,
      cac,
      perDealContribution,
      breakEvenDeals,
      profitLift,
    };
  };

  // Live Metrics
  const metrics = useMemo(
    () => runFunnel(budget, cpl, qualPct, showupRate, closeRate, aov, marginPct),
    [budget, cpl, qualPct, showupRate, closeRate, aov, marginPct, activeInd]
  );

  // Sensitivity scenarios table
  const sensitivityScenarios = useMemo(() => {
    const scnCpls = baseline.sensitivityCpls;
    const tiers = [
      { label: "1. Optimized Scale", cplVal: scnCpls[0] },
      { label: "2. Target Baseline", cplVal: scnCpls[1] },
      { label: "3. Conservative Buffer", cplVal: scnCpls[2] },
    ];

    return tiers.map((tier) => {
      const scenarioMetrics = runFunnel(
        budget,
        tier.cplVal,
        qualPct,
        showupRate,
        closeRate,
        aov,
        marginPct
      );
      return {
        tierLabel: tier.label,
        cpl: tier.cplVal,
        ...scenarioMetrics,
      };
    });
  }, [budget, qualPct, showupRate, closeRate, aov, marginPct, baseline, activeInd]);

  // Currency Formatter
  const formatMoney = (val: number, options?: { forceSign?: boolean; full?: boolean }) => {
    const abs = Math.abs(val);
    const sign = val < 0 ? "-" : options?.forceSign && val > 0 ? "+" : "";

    if (!isUSD) {
      if (!options?.full) {
        if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
        if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)}L`;
        if (abs >= 1000) return `${sign}₹${(abs / 1000).toFixed(1)}k`;
      }
      return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
    } else {
      if (!options?.full) {
        if (abs >= 1000000) return `${sign}$${(abs / 1000000).toFixed(2)}M`;
        if (abs >= 1000) return `${sign}$${(abs / 1000).toFixed(1)}k`;
      }
      return `${sign}$${Math.round(abs).toLocaleString("en-US")}`;
    }
  };

  const isProfitable = metrics.netProfit >= 0;

  return (
    <section id="roi-calculator" className="py-24 sm:py-32 relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider mb-3">
              <Calculator className="w-3.5 h-3.5" />
              <span>Financial Economics · Interactive Model</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Acquisition &amp; ROI Forecast Calculator
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
              Model client volume, consultation flow, gross revenue, and net contribution based on your industry economics and OVYRO 7-11-4 conversion mechanics.
            </p>
          </div>

          {/* Action Strip: Currency Switcher & Reset Button */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-auto">
            <button
              onClick={handleResetBaseline}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white text-xs font-mono font-bold transition shadow-sm backdrop-blur-md"
              title="Reset to industry standard baseline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Baseline</span>
            </button>

            <div className="flex items-center gap-1 p-1 bg-white/[0.04] rounded-lg border border-white/10 backdrop-blur-md">
              <button
                onClick={() => handleCurrencyChange("INR")}
                className={`px-3 py-1.5 rounded text-xs font-mono font-bold transition ${
                  currency === "INR" ? "bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]" : "text-slate-400 hover:text-white"
                }`}
              >
                INR (₹)
              </button>
              <button
                onClick={() => handleCurrencyChange("USD")}
                className={`px-3 py-1.5 rounded text-xs font-mono font-bold transition ${
                  currency === "USD" ? "bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]" : "text-slate-400 hover:text-white"
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>
        </div>

        {/* Industry Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {INDUSTRIES.map((ind) => (
            <button
              key={ind.id}
              onClick={() => handleIndustryChange(ind.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedIndustry === ind.id
                  ? "bg-white/[0.12] border-indigo-400/60 shadow-[0_0_20px_rgba(99,102,241,0.25)] ring-1 ring-indigo-400/40 text-white"
                  : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06] text-slate-400 hover:text-white"
              }`}
            >
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">
                {ind.badge}
              </div>
              <div className="font-bold text-xs sm:text-sm text-white leading-snug">
                {ind.name}
              </div>
            </button>
          ))}
        </div>

        {/* Main Calculator Grid (Input Sliders + Real-Time Result Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 bg-[#0e111a]/90 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-bold text-base sm:text-lg text-white">
                Model Inputs ({activeInd.name})
              </h3>
              <span className="text-xs font-mono font-semibold text-slate-400">
                Adjust sliders or click presets
              </span>
            </div>

            {/* Monthly Media Budget */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                <span>Monthly Media &amp; Ad Budget</span>
                <span className="text-cyan-400 font-mono text-sm sm:text-base">
                  {formatMoney(budget)}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {baseline.budgetPresets.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setBudget(preset)}
                    className={`text-xs font-mono px-2.5 py-1 rounded-md font-semibold border transition ${
                      budget === preset
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                        : "bg-white/[0.04] border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    {formatMoney(preset)}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={baseline.budgetMin}
                max={baseline.budgetMax}
                step={baseline.budgetStep}
                value={budget}
                onChange={(e) => setBudget(parseInt(e.target.value) || 0)}
                className="w-full h-2.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
                <span>{formatMoney(baseline.budgetMin)} (Test)</span>
                <span>{formatMoney(Math.round((baseline.budgetMin + baseline.budgetMax) / 2))} (Scale)</span>
                <span>{formatMoney(baseline.budgetMax)} (Aggressive)</span>
              </div>
            </div>

            {/* Cost Per Lead (CPL) */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                <span>Cost Per Lead ({activeInd.leadLabel})</span>
                <span className="text-cyan-400 font-mono text-sm sm:text-base">
                  {formatMoney(cpl)}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {baseline.cplPresets.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setCpl(preset)}
                    className={`text-xs font-mono px-2.5 py-1 rounded-md font-semibold border transition ${
                      cpl === preset
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                        : "bg-white/[0.04] border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    {formatMoney(preset)}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={baseline.cplMin}
                max={baseline.cplMax}
                step={baseline.cplStep}
                value={cpl}
                onChange={(e) => setCpl(parseInt(e.target.value) || baseline.cplMin)}
                className="w-full h-2.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
                <span>{formatMoney(baseline.cplMin)}</span>
                <span>Baseline Target: {formatMoney(baseline.defaultCpl)}</span>
                <span>{formatMoney(baseline.cplMax)}</span>
              </div>
            </div>

            {/* 7-11-4 Pre-Education & Show-up Rates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                  <span>7-11-4 YouTube Binge %</span>
                  <span className="text-emerald-400 font-mono font-bold">{qualPct}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  step={5}
                  value={qualPct}
                  onChange={(e) => setQualPct(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  % of leads consuming 3+ hours of authority content
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                  <span>Pre-Sold Call Show-Up %</span>
                  <span className="text-emerald-400 font-mono font-bold">{showupRate}%</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={95}
                  step={5}
                  value={showupRate}
                  onChange={(e) => setShowupRate(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  Show-up rate for pre-educated candidates
                </span>
              </div>
            </div>

            {/* Close Rate & Deal Value */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                  <span>Consultation Close Rate</span>
                  <span className="text-cyan-400 font-mono font-bold">{closeRate}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={70}
                  step={5}
                  value={closeRate}
                  onChange={(e) => setCloseRate(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  Pre-educated 20-min enrollment close
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                  <span>{activeInd.dealValueLabel}</span>
                  <span className="text-cyan-400 font-mono font-bold">{formatMoney(aov)}</span>
                </div>
                <input
                  type="range"
                  min={baseline.aovMin}
                  max={baseline.aovMax}
                  step={baseline.aovStep}
                  value={aov}
                  onChange={(e) => setAov(parseInt(e.target.value) || baseline.aovMin)}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  Contract / Client average value
                </span>
              </div>
            </div>

            {/* Operating Margin */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
                <span>Gross Operating Margin %</span>
                <span className="text-slate-400 font-mono font-bold">{marginPct}%</span>
              </div>
              <input
                type="range"
                min={25}
                max={95}
                step={5}
                value={marginPct}
                onChange={(e) => setMarginPct(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <span className="text-[10px] text-slate-400 block mt-1">
                Gross margin before customer acquisition costs
              </span>
            </div>
          </div>

          {/* Results Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Hero ROI Banner */}
            <div
              className={`p-6 sm:p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl relative overflow-hidden transition-colors border ${
                isProfitable
                  ? "bg-gradient-to-br from-indigo-950/80 to-[#0e111a] border-indigo-500/30 text-white"
                  : "bg-red-950/80 border-red-500/30 text-white"
              }`}
            >
              <div className="text-xs uppercase font-mono font-bold tracking-wider mb-1 flex items-center gap-1.5">
                {isProfitable ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Projected Net Return</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                    <span className="text-rose-400">Projected Net Deficit</span>
                  </>
                )}
              </div>

              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-2 font-mono">
                {formatMoney(metrics.netProfit, { forceSign: true })}
              </div>

              <div className="text-xs text-slate-300">
                {isProfitable
                  ? `Net profit after deducting ${formatMoney(budget)} media spend.`
                  : `Ad spend exceeds gross contribution by ${formatMoney(Math.abs(metrics.netProfit))}.`}
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/10">
                <div>
                  <div className="text-[11px] font-mono uppercase font-bold text-slate-400">
                    Gross Return (ROAS)
                  </div>
                  <div
                    className={`text-2xl font-black mt-0.5 font-mono ${
                      metrics.roas >= 2.0
                        ? "text-emerald-400"
                        : metrics.roas >= 1.0
                        ? "text-amber-300"
                        : "text-rose-400"
                    }`}
                  >
                    {metrics.roas.toFixed(1)}×
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    Gross revenue / media spend
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase font-bold text-slate-400">
                    Break-Even Volume
                  </div>
                  <div className="text-2xl font-black text-amber-300 mt-0.5 font-mono">
                    {metrics.breakEvenDeals.toFixed(1)}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {activeInd.dealLabel} needed
                  </div>
                </div>
              </div>
            </div>

            {/* Volume Throughput Card */}
            <div className="p-6 rounded-2xl bg-[#0e111a]/90 backdrop-blur-xl border border-white/10 shadow-lg space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 pb-2 border-b border-white/10 flex items-center justify-between">
                <span>Monthly Funnel Throughput</span>
                <span className="text-[10px] text-slate-500 font-normal">Calibrated Model</span>
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300">{activeInd.leadLabel}:</span>
                <span className="font-extrabold text-white font-mono text-base">
                  {Math.round(metrics.totalLeads).toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300">{activeInd.callLabel} Attended:</span>
                <span className="font-extrabold text-cyan-400 font-mono text-base">
                  {metrics.totalCalls.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300">{activeInd.dealLabel} Closed:</span>
                <span className="font-extrabold text-emerald-400 font-mono text-base">
                  {metrics.totalDeals.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm pt-2 border-t border-white/10">
                <span className="font-bold text-white">Projected Gross Revenue:</span>
                <span className="font-black text-white font-mono text-base sm:text-lg">
                  {formatMoney(metrics.grossRevenue)}
                </span>
              </div>
            </div>

            {/* Break-Even Intelligence Card */}
            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-xs text-slate-300">
              <div className="font-bold text-sm text-white mb-1.5 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  Break-Even Threshold: {metrics.breakEvenDeals.toFixed(1)} {activeInd.dealLabel}
                </span>
              </div>
              <p className="leading-relaxed text-slate-300">
                At an average deal value of{" "}
                <strong className="text-white">{formatMoney(aov, { full: true })}</strong> and a{" "}
                <strong className="text-white">{marginPct}%</strong> contribution margin (
                <strong className="text-white">
                  {formatMoney(metrics.perDealContribution, { full: true })}
                </strong>{" "}
                net contribution per deal), just{" "}
                <strong className="text-cyan-400 font-bold">
                  {metrics.breakEvenDeals.toFixed(1)} {activeInd.dealLabel.toLowerCase()}
                </strong>{" "}
                cover your entire {formatMoney(budget)} media spend. Every acquisition beyond that generates pure business surplus.
              </p>
            </div>

            {/* The 7-11-4 Compounding Edge */}
            <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 backdrop-blur-md">
              <div className="font-bold text-sm text-emerald-300 mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>The 7-11-4 Authority Compounding Edge:</span>
              </div>
              <p className="leading-relaxed text-slate-200">
                Because prospects consume 7+ hours of YouTube content before the sales interaction, you capture{" "}
                <strong className="text-emerald-400 font-bold font-mono">
                  {formatMoney(metrics.profitLift, { forceSign: true })} additional net contribution
                </strong>{" "}
                compared to a traditional 1-hour cold ad funnel with the exact same media spend.
              </p>
            </div>
          </div>
        </div>

        {/* Live CPL Sensitivity Matrix Table */}
        <div className="mt-12 bg-[#0e111a]/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
            <div>
              <h3 className="font-bold text-lg text-white">
                Cost Per Lead (CPL) Sensitivity Matrix
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Evaluates volume, consultation capacity, and net financial return across 3 acquisition cost scenarios for {activeInd.name}.
              </p>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 bg-white/[0.04] rounded border border-white/10 text-slate-300 shrink-0 self-start sm:self-auto">
              Live Scenarios
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-3">Acquisition Scenario</th>
                  <th className="py-3 px-3">Cost / Lead</th>
                  <th className="py-3 px-3">Inquiries</th>
                  <th className="py-3 px-3">{activeInd.callLabel}</th>
                  <th className="py-3 px-3">{activeInd.dealLabel}</th>
                  <th className="py-3 px-3">Gross Revenue</th>
                  <th className="py-3 px-3">Net Profit</th>
                  <th className="py-3 px-3">ROAS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {sensitivityScenarios.map((row) => {
                  const rowProfitable = row.netProfit >= 0;
                  return (
                    <tr key={row.tierLabel} className="hover:bg-white/[0.03] transition">
                      <td className="py-3.5 px-3 font-semibold text-white">
                        {row.tierLabel}
                      </td>
                      <td className="py-3.5 px-3 font-mono font-bold text-cyan-400">
                        {formatMoney(row.cpl)}
                      </td>
                      <td className="py-3.5 px-3 font-mono text-slate-300">
                        {Math.round(row.totalLeads).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-3 font-mono text-slate-300">
                        {row.totalCalls.toFixed(1)}
                      </td>
                      <td className="py-3.5 px-3 font-mono font-bold text-white">
                        {row.totalDeals.toFixed(1)}
                      </td>
                      <td className="py-3.5 px-3 font-mono font-semibold text-white">
                        {formatMoney(row.grossRevenue)}
                      </td>
                      <td
                        className={`py-3.5 px-3 font-mono font-black ${
                          rowProfitable ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {formatMoney(row.netProfit, { forceSign: true })}
                      </td>
                      <td className="py-3.5 px-3 font-mono font-bold text-slate-400">
                        {row.roas.toFixed(1)}×
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mathematical Model & Formula Transparency Toggle */}
        <div className="mt-8">
          <button
            onClick={() => setShowFormulas(!showFormulas)}
            className="w-full flex items-center justify-between p-4 bg-white/[0.03] backdrop-blur-md rounded-xl border border-white/10 text-left text-xs font-mono font-semibold text-slate-300 hover:text-white transition shadow-sm"
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>Inspect Mathematical Model &amp; Conversion Logic</span>
            </div>
            {showFormulas ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showFormulas && (
            <div className="mt-3 p-6 bg-[#0a0d14] rounded-xl border border-white/10 shadow-xl text-xs text-slate-300 space-y-4">
              <div className="font-bold text-sm text-white pb-2 border-b border-white/10 font-mono">
                Formula Specifications &amp; Unit Economics Audit
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[11px]">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="font-bold text-cyan-400">1. Volume Generation:</div>
                  <div>Inquiries = Budget ÷ Cost Per Lead</div>
                  <div>Pre-Sold Leads = Inquiries × (Binge% ÷ 100)</div>
                  <div>Cold Leads = Inquiries × (1 - Binge% ÷ 100)</div>
                </div>

                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="font-bold text-cyan-400">2. Consultation Flow:</div>
                  <div>Pre-Sold Calls = Pre-Sold Leads × {activeInd.preBookRate}% booking × Show-Up%</div>
                  <div>Cold Calls = Cold Leads × {activeInd.coldBookRate}% booking × {activeInd.coldShowup}% show-up</div>
                  <div>Total Attended = Pre-Sold Calls + Cold Calls</div>
                </div>

                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="font-bold text-cyan-400">3. Conversions &amp; Revenue:</div>
                  <div>Deals Closed = (Pre-Sold Calls × Close%) + (Cold Calls × {activeInd.coldCloseRate}%)</div>
                  <div>Gross Revenue = Deals Closed × Average Deal Value</div>
                </div>

                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                  <div className="font-bold text-cyan-400">4. Net Profit &amp; Break-Even:</div>
                  <div>Gross Contribution = Gross Revenue × Margin%</div>
                  <div>Net Profit = Gross Contribution - Media Budget</div>
                  <div>Break-Even Deals = Media Budget ÷ (Average Deal Value × Margin%)</div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed pt-2">
                Note: Cold conversion parameters reflect standard uneducated paid traffic baselines ({activeInd.coldBookRate}% booking rate, {activeInd.coldShowup}% show-up, {activeInd.coldCloseRate}% close rate). The OVYRO 7-11-4 engine elevates prospects into the pre-sold stream before human contact, generating higher show-up and closing efficiency.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
