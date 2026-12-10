"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Calculator, Check, WhatsappLogo } from "@phosphor-icons/react";
import { CONTACT_CHANNELS } from "@/data/company";
import {
  calculateImplementationRoi,
  formatAed,
  SETUP_TIERS,
  type ScopeOfferKey,
  type SetupTierKey,
} from "@/lib/roi";

interface RoiInstrumentSectionProps {
  onSelectScope: (scope: ScopeOfferKey) => void;
}

interface TeamPreset {
  id: string;
  label: string;
  people: number;
  hours: number;
  rate: number;
  save: number;
  tier: SetupTierKey;
  ongoing: number;
}

const PRESETS: TeamPreset[] = [
  {
    id: "founder-team",
    label: "Founder + 3",
    people: 4,
    hours: 5,
    rate: 120,
    save: 30,
    tier: "start",
    ongoing: 300,
  },
  {
    id: "agency-sales",
    label: "Agency / Sales · 8",
    people: 8,
    hours: 6,
    rate: 150,
    save: 35,
    tier: "grow",
    ongoing: 750,
  },
  {
    id: "ops-scale",
    label: "UAE Ops Team · 15",
    people: 15,
    hours: 7,
    rate: 165,
    save: 35,
    tier: "run",
    ongoing: 1500,
  },
];

export function RoiInstrumentSection({ onSelectScope }: RoiInstrumentSectionProps) {
  const [people, setPeople] = useState(4);
  const [hoursPerWeek, setHoursPerWeek] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(120);
  const [savePercent, setSavePercent] = useState(30);
  const [setupTier, setSetupTier] = useState<SetupTierKey>("start");
  const [monthlyOngoing, setMonthlyOngoing] = useState(300);
  const [activePreset, setActivePreset] = useState<string>("founder-team");
  const [inspectedMonth, setInspectedMonth] = useState<number | null>(null);

  const roi = useMemo(
    () =>
      calculateImplementationRoi({
        people,
        hoursPerPersonPerWeek: hoursPerWeek,
        hourlyCostAed: hourlyRate,
        savePercent,
        setupTier,
        monthlyOngoingAed: monthlyOngoing,
      }),
    [people, hoursPerWeek, hourlyRate, savePercent, setupTier, monthlyOngoing]
  );

  const applyPreset = (preset: TeamPreset) => {
    setActivePreset(preset.id);
    setPeople(preset.people);
    setHoursPerWeek(preset.hours);
    setHourlyRate(preset.rate);
    setSavePercent(preset.save);
    setSetupTier(preset.tier);
    setMonthlyOngoing(preset.ongoing);
    setInspectedMonth(null);
  };

  const handleTierSwitch = (tier: SetupTierKey) => {
    setActivePreset("");
    setSetupTier(tier);
    setMonthlyOngoing(SETUP_TIERS[tier].defaultOngoingAed);
  };

  const maxAbsMonthly = useMemo(() => {
    const peak = Math.max(
      1,
      ...roi.monthlySeries.map((pt) => Math.abs(pt.cumulativeNetAed))
    );
    return peak;
  }, [roi.monthlySeries]);

  const activePoint =
    inspectedMonth !== null
      ? roi.monthlySeries[inspectedMonth - 1]
      : roi.monthlySeries.find((pt) => pt.isBreakEvenMonth) ?? roi.monthlySeries[11];

  const whatsappSummary = encodeURIComponent(
    `Hi David, I modelled our team on iMPLEMENTAi.ae:\n` +
      `- Team: ${people} people, ${hoursPerWeek} hrs/wk repetitive work at AED ${hourlyRate}/hr\n` +
      `- Target time saved: ${savePercent}% (${roi.annualHoursSaved} hrs/yr)\n` +
      `- Scope tier: ${roi.tierName} (AED ${roi.oneTimeSetupAed.toLocaleString("en-US")} setup)\n` +
      `- Est. Year 1 net benefit: ${formatAed(roi.firstYearNetBenefitAed)} (~${roi.paybackMonths} mo payback)\n` +
      `Can we review this in a free 30-min AI Implementation Session?`
  );

  return (
    <section
      id="roi"
      className="section-spacing border-t"
      style={{
        borderColor: "var(--tokens--border)",
        backgroundColor: "var(--tokens--background-base)",
      }}
    >
      <div className="imp-container">
        {/* Editorial Header */}
        <div className="grid-title mb-10">
          <div className="grid-title-container">
            <div className="paragraph-title">Interactive ROI Ledger</div>
            <h2 className="h4-style split-scrub">
              What is repetitive work
              <br />
              costing your team?
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p
              className="m-0 text-[15px] sm:text-right max-w-[44ch]"
              style={{ color: "var(--tokens--text-secondary)" }}
            >
              Adjust your team size, repetitive weekly hours, and UAE hourly cost to model
              first-year net return and exact payback month before committing to a build.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {PRESETS.map((preset) => {
                const selected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className="btn-tactile px-3 h-8 border text-[11.5px] font-semibold uppercase tracking-[0.08em] cursor-pointer"
                    style={{
                      borderColor: selected ? "var(--tokens--primary)" : "var(--tokens--border-strong)",
                      backgroundColor: selected
                        ? "var(--tokens--primary)"
                        : "var(--tokens--surface-alt)",
                      color: selected ? "var(--tokens--text-inverse)" : "var(--tokens--text-primary)",
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 2-Column Architectural Instrument */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 border"
          style={{ borderColor: "var(--tokens--border-strong)" }}
        >
          {/* Left Panel: Tactile Inputs */}
          <div
            className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-7 border-b lg:border-b-0 lg:border-r"
            style={{
              backgroundColor: "var(--tokens--surface-alt)",
              borderColor: "var(--tokens--border-strong)",
            }}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: "var(--tokens--border)" }}>
                <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em]" style={{ color: "var(--tokens--primary)" }}>
                  <Calculator size={15} weight="bold" aria-hidden="true" />
                  Operating Assumptions
                </span>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em]" style={{ color: "var(--tokens--text-tertiary)" }}>
                  Currency: AED
                </span>
              </div>

              {/* Slider 1: Team Size */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="roi-people" className="text-[13.5px] font-semibold" style={{ color: "var(--tokens--text-primary)" }}>
                    People doing repeat work
                  </label>
                  <span className="font-mono-meta text-[16px] font-bold" style={{ color: "var(--tokens--primary)" }}>
                    {people} {people === 1 ? "person" : "people"}
                  </span>
                </div>
                <input
                  id="roi-people"
                  type="range"
                  min={1}
                  max={40}
                  step={1}
                  value={people}
                  onChange={(e) => {
                    setActivePreset("");
                    setPeople(Number(e.target.value));
                  }}
                  className="roi-slider"
                />
              </div>

              {/* Slider 2: Weekly Repetitive Hours */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="roi-hours" className="text-[13.5px] font-semibold" style={{ color: "var(--tokens--text-primary)" }}>
                    Repetitive work per person
                  </label>
                  <span className="font-mono-meta text-[16px] font-bold" style={{ color: "var(--tokens--primary)" }}>
                    {hoursPerWeek} hrs / wk
                  </span>
                </div>
                <input
                  id="roi-hours"
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={hoursPerWeek}
                  onChange={(e) => {
                    setActivePreset("");
                    setHoursPerWeek(Number(e.target.value));
                  }}
                  className="roi-slider"
                />
              </div>

              {/* Slider 3: Hourly Team Cost */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="roi-rate" className="text-[13.5px] font-semibold" style={{ color: "var(--tokens--text-primary)" }}>
                    Loaded hourly team cost
                  </label>
                  <span className="font-mono-meta text-[16px] font-bold" style={{ color: "var(--tokens--primary)" }}>
                    AED {hourlyRate} / hr
                  </span>
                </div>
                <input
                  id="roi-rate"
                  type="range"
                  min={50}
                  max={400}
                  step={10}
                  value={hourlyRate}
                  onChange={(e) => {
                    setActivePreset("");
                    setHourlyRate(Number(e.target.value));
                  }}
                  className="roi-slider"
                />
              </div>

              {/* Slider 4: Conservative Time Saved */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label htmlFor="roi-save" className="text-[13.5px] font-semibold" style={{ color: "var(--tokens--text-primary)" }}>
                    Conservative time reclaimed
                  </label>
                  <span className="font-mono-meta text-[16px] font-bold" style={{ color: "var(--tokens--primary)" }}>
                    {savePercent}%
                  </span>
                </div>
                <input
                  id="roi-save"
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={savePercent}
                  onChange={(e) => {
                    setActivePreset("");
                    setSavePercent(Number(e.target.value));
                  }}
                  className="roi-slider"
                />
              </div>

              {/* Implementation Package Selector */}
              <div className="pt-4 border-t" style={{ borderColor: "var(--tokens--border)" }}>
                <span className="block text-[11.5px] font-bold uppercase tracking-[0.12em] mb-2.5" style={{ color: "var(--tokens--text-tertiary)" }}>
                  One-Time Implementation Scope
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(["start", "grow", "run"] as SetupTierKey[]).map((key) => {
                    const tier = SETUP_TIERS[key];
                    const active = setupTier === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleTierSwitch(key)}
                        className="btn-tactile p-2.5 border text-left cursor-pointer"
                        style={{
                          borderColor: active ? "var(--tokens--primary)" : "var(--tokens--border)",
                          backgroundColor: active
                            ? "var(--tokens--primary)"
                            : "var(--tokens--surface)",
                          color: active ? "var(--tokens--text-inverse)" : "var(--tokens--text-primary)",
                        }}
                      >
                        <span className="block text-[11px] font-bold uppercase tracking-[0.12em]">
                          {tier.name}
                        </span>
                        <span className="mt-0.5 block font-mono-meta text-[13.5px] font-semibold">
                          AED {tier.setupAed.toLocaleString("en-US")}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 mb-0 text-[12.5px]" style={{ color: "var(--tokens--text-tertiary)" }}>
                  {SETUP_TIERS[setupTier].capacity}. Includes AED {monthlyOngoing.toLocaleString("en-US")}/mo allowance for OpenAI seats or optional support.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: Light Luxury Sky-Mist Executive Yield Board (Zero Dark Blue) */}
          <div
            className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7"
            style={{
              backgroundColor: "var(--tokens--surface)",
              color: "var(--tokens--text-primary)",
            }}
          >
            {/* Top Primary Readout */}
            <div>
              <div
                className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b"
                style={{ borderColor: "var(--tokens--border)" }}
              >
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.18em] font-mono-meta"
                  style={{ color: "var(--tokens--primary)" }}
                >
                  Estimated First-Year Yield · {roi.tierName} Scope
                </span>
                <span className="px-3 py-1 bg-[#2b7fff] text-white font-mono-meta text-[12px] font-bold uppercase tracking-[0.08em]">
                  {roi.roiPercent > 0 ? `${roi.roiPercent}% First-Year ROI` : "Adjust Scope"}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span
                    className="block text-[11.5px] uppercase tracking-[0.14em] font-mono-meta"
                    style={{ color: "var(--tokens--text-tertiary)" }}
                  >
                    Estimated First-Year Net Benefit
                  </span>
                  <div
                    className="mt-1 font-mono-meta font-semibold tracking-[-0.03em] leading-none"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "clamp(36px, 5vw, 56px)",
                      color: "var(--tokens--text-primary)",
                    }}
                  >
                    {formatAed(roi.firstYearNetBenefitAed)}
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span
                    className="block text-[11px] uppercase tracking-[0.12em] font-mono-meta"
                    style={{ color: "var(--tokens--text-tertiary)" }}
                  >
                    Recommended Entry
                  </span>
                  <span
                    className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-semibold"
                    style={{ color: "var(--tokens--text-primary)" }}
                  >
                    <Check size={14} weight="bold" style={{ color: "var(--tokens--primary)" }} aria-hidden="true" />
                    {roi.recommendedOffer}
                  </span>
                </div>
              </div>

              {/* 3 Architectural Sub-Metrics */}
              <div
                className="mt-6 grid grid-cols-3 border divide-x"
                style={{
                  borderColor: "var(--tokens--border)",
                  backgroundColor: "var(--tokens--surface-alt)",
                }}
              >
                <div className="p-4" style={{ borderColor: "var(--tokens--border)" }}>
                  <span
                    className="block text-[10.5px] uppercase tracking-[0.14em] font-mono-meta"
                    style={{ color: "var(--tokens--text-tertiary)" }}
                  >
                    Setup Payback
                  </span>
                  <span
                    className="mt-1.5 block font-mono-meta text-[22px] sm:text-[26px] font-semibold"
                    style={{ color: "var(--tokens--primary)" }}
                  >
                    {roi.paybackMonths >= 24 ? "24+ mo" : `${roi.paybackMonths} mo`}
                  </span>
                </div>
                <div className="p-4" style={{ borderColor: "var(--tokens--border)" }}>
                  <span
                    className="block text-[10.5px] uppercase tracking-[0.14em] font-mono-meta"
                    style={{ color: "var(--tokens--text-tertiary)" }}
                  >
                    Hours Saved / Yr
                  </span>
                  <span
                    className="mt-1.5 block font-mono-meta text-[22px] sm:text-[26px] font-semibold"
                    style={{ color: "var(--tokens--text-primary)" }}
                  >
                    {roi.annualHoursSaved.toLocaleString("en-US")}
                  </span>
                </div>
                <div className="p-4" style={{ borderColor: "var(--tokens--border)" }}>
                  <span
                    className="block text-[10.5px] uppercase tracking-[0.14em] font-mono-meta"
                    style={{ color: "var(--tokens--text-tertiary)" }}
                  >
                    Net Gain / Mo
                  </span>
                  <span
                    className="mt-1.5 block font-mono-meta text-[22px] sm:text-[26px] font-semibold"
                    style={{ color: "var(--tokens--text-primary)" }}
                  >
                    {formatAed(roi.netMonthlyBenefitAed)}
                  </span>
                </div>
              </div>
            </div>

            {/* Flat Architectural 12-Month Cumulative Payback Timeline */}
            <div className="pt-5 border-t" style={{ borderColor: "var(--tokens--border)" }}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.14em] font-mono-meta"
                  style={{ color: "var(--tokens--text-tertiary)" }}
                >
                  12-Month Cumulative Cashflow Curve
                </span>
                {activePoint && (
                  <span
                    className="font-mono-meta text-[12px]"
                    style={{ color: "var(--tokens--text-secondary)" }}
                  >
                    Month {activePoint.month}:{" "}
                    <strong style={{ color: "var(--tokens--text-primary)" }}>
                      {formatAed(activePoint.cumulativeNetAed)}
                    </strong>
                    {activePoint.isBreakEvenMonth ? " (Break-Even)" : ""}
                  </span>
                )}
              </div>

              <div
                className="grid grid-cols-12 items-end gap-1.5 sm:gap-2 h-[124px] px-3 pt-4 pb-2 border"
                style={{
                  borderColor: "var(--tokens--border)",
                  backgroundColor: "var(--tokens--surface-alt)",
                }}
                onMouseLeave={() => setInspectedMonth(null)}
              >
                {roi.monthlySeries.map((pt) => {
                  const positive = pt.cumulativeNetAed >= 0;
                  const pct = Math.max(
                    10,
                    Math.round((Math.abs(pt.cumulativeNetAed) / maxAbsMonthly) * 100)
                  );
                  const isFocused = inspectedMonth === pt.month;
                  const barColor = pt.isBreakEvenMonth
                    ? "#2b7fff"
                    : positive
                    ? isFocused
                      ? "#2b7fff"
                      : "#7cc0ff"
                    : "#cbd5e1";

                  return (
                    <button
                      key={pt.month}
                      type="button"
                      onMouseEnter={() => setInspectedMonth(pt.month)}
                      onFocus={() => setInspectedMonth(pt.month)}
                      onClick={() => setInspectedMonth(pt.month)}
                      aria-label={`Month ${pt.month} cumulative return ${formatAed(pt.cumulativeNetAed)}`}
                      className="group relative h-full flex flex-col justify-end items-center bg-transparent border-0 p-0 cursor-pointer"
                    >
                      <span
                        className="w-full transition-all duration-200"
                        style={{
                          height: `${pct}%`,
                          backgroundColor: barColor,
                        }}
                      />
                      <span
                        className="mt-1.5 font-mono-meta text-[10px]"
                        style={{
                          color:
                            pt.isBreakEvenMonth || isFocused
                              ? "var(--tokens--primary)"
                              : "var(--tokens--text-tertiary)",
                          fontWeight: pt.isBreakEvenMonth ? 700 : 500,
                        }}
                      >
                        M{pt.month}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-meta"
                style={{ color: "var(--tokens--text-tertiary)" }}
              >
                <span>Setup Cost: {formatAed(roi.oneTimeSetupAed)} · Year 1 Total Cost: {formatAed(roi.firstYearCostAed)}</span>
                <span>Estimate only · Verified on real work before handover</span>
              </div>
            </div>

            {/* Direct Conversion Actions */}
            <div
              className="pt-5 border-t flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: "var(--tokens--border)" }}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={CONTACT_CHANNELS.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile inline-flex items-center gap-2 px-5 h-11 rounded-full bg-[#2b7fff] hover:bg-[#1c6ce8] text-white text-[13.5px] font-semibold no-underline"
                >
                  <span>Book Free 30-Min Session</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href={`${CONTACT_CHANNELS.whatsappUrl}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile inline-flex items-center gap-2 px-4 h-11 rounded-full border text-[13px] font-semibold no-underline"
                  style={{
                    borderColor: "var(--tokens--border-strong)",
                    backgroundColor: "var(--tokens--surface-alt)",
                    color: "var(--tokens--text-primary)",
                  }}
                >
                  <WhatsappLogo size={16} weight="fill" className="text-[#15803d]" aria-hidden="true" />
                  <span>Send Brief on WhatsApp</span>
                </a>
              </div>

              <a
                href="#contact"
                onClick={() => onSelectScope(setupTier)}
                className="text-[12px] font-semibold uppercase tracking-[0.1em] underline underline-offset-4"
                style={{ color: "var(--tokens--primary)" }}
              >
                Jump to contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
