"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Buildings,
  CheckCircle,
  Cpu,
  FlowArrow,
  Package,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react";
import { PROOF_METRICS, type ProofMetric } from "@/data/company";

type TileGroup = "all" | "layers" | "industries";

interface SystemTile {
  id: string;
  group: Exclude<TileGroup, "all">;
  label: string;
  metric: string;
  note: string;
  icon: typeof Cpu;
}

const SYSTEM_TILES: SystemTile[] = [
  {
    id: "context",
    group: "layers",
    label: "Company Context",
    metric: "Layer 01 & 02",
    note: "Give ChatGPT approved terminology, rate cards, and operating rules while keeping existing CRMs and accounting systems authoritative.",
    icon: Cpu,
  },
  {
    id: "skills",
    group: "layers",
    label: "Reusable Skills",
    metric: "Portable SKILL.md",
    note: "Turn proven weekly work into reusable Skill packages and repeatable multi-step workflows that never lock you into one chat window.",
    icon: FlowArrow,
  },
  {
    id: "governance",
    group: "layers",
    label: "Human Control",
    metric: "Permissions & Gates",
    note: "Preserve user permissions and source-system boundaries. Financial, legal, and client-facing outputs stay behind explicit human sign-off.",
    icon: ShieldCheck,
  },
  {
    id: "testing",
    group: "layers",
    label: "Acceptance Tests",
    metric: "Named Owner",
    note: "Every implementation is verified against real business inputs and agreed pass criteria before handover to a named internal owner.",
    icon: CheckCircle,
  },
  {
    id: "recruitment",
    group: "industries",
    label: "Recruitment",
    metric: "21-Stage Proof",
    note: "Flagship first-party vertical built inside Talent Bridge Dubai: sourcing pool grew from ~80 to 119 active candidates (+49%) with recruiter approval gates.",
    icon: UsersThree,
  },
  {
    id: "logistics",
    group: "industries",
    label: "Cargo & Logistics",
    metric: "Multilingual Quotes",
    note: "Rate-card WhatsApp quotes, tracking replies, packing lists from photos, and restricted-item checks across English, Arabic, and Hinglish.",
    icon: Package,
  },
  {
    id: "events",
    group: "industries",
    label: "Events & Sports",
    metric: "Dubai & GCC",
    note: "Client-brief proposals, supplier comparisons, sponsor ROI packs, and crew briefings translated into Hindi, Urdu, Tagalog, or Arabic.",
    icon: Buildings,
  },
  {
    id: "advisory",
    group: "industries",
    label: "PRO, Legal & Tax",
    metric: "UAE SME Ops",
    note: "Free-zone setup quotes, VAT document chasing, precedent first drafts, and Arabic-English working drafts with strict review boundaries.",
    icon: Briefcase,
  },
];

function CountUpStat({ metric, active }: { metric: ProofMetric; active: boolean }) {
  const [val, setVal] = useState(metric.target);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(metric.target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 950;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.max(1, Math.round(metric.target * eased)));
      if (p < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [active, metric.target]);

  return (
    <div className="about-stat-cell">
      <div
        className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-none font-mono-meta"
        style={{ fontFamily: "var(--font-heading)", color: "var(--tokens--text-primary)" }}
      >
        {metric.prefix ?? ""}
        {val}
        <span
          className="inline-block ml-1 px-1.5 py-0.5 text-[16px] sm:text-[20px] align-baseline font-semibold"
          style={{
            backgroundColor: "var(--tokens--accent-soft)",
            color: "var(--tokens--primary)",
          }}
        >
          {metric.suffix.trim()}
        </span>
      </div>
      <p
        className="mt-3 mb-0 text-[14px] font-semibold"
        style={{ color: "var(--tokens--text-primary)" }}
      >
        {metric.label}
      </p>
      <p className="mt-0.5 mb-0 text-[13px]" style={{ color: "var(--tokens--text-tertiary)" }}>
        {metric.sublabel}
      </p>
    </div>
  );
}

/**
 * Kinetic Operating System Architecture & UAE Industry Matrix for iMPLEMENTAi.ae
 */
export function AboutStudioSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [group, setGroup] = useState<TileGroup>("all");
  const [activeTileId, setActiveTileId] = useState<string>(SYSTEM_TILES[0].id);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStatsVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const visibleTiles =
    group === "all" ? SYSTEM_TILES : SYSTEM_TILES.filter((t) => t.group === group);

  const activeTile =
    visibleTiles.find((t) => t.id === activeTileId) ?? visibleTiles[0] ?? SYSTEM_TILES[0];

  return (
    <section
      id="system"
      className="section-spacing"
      style={{ backgroundColor: "var(--tokens--background-base)" }}
    >
      <div className="imp-container">
        <div className="imp-rule mb-14" />

        <div className="flex flex-col gap-12">
          {/* Header with scrubbed SplitText headline + filter pills */}
          <div className="grid-title">
            <div className="grid-title-container">
              <div className="paragraph-title">The Operating Layer</div>
              <h2 className="h4-style split-scrub">
                Keep the systems that already work. Turn ChatGPT into your governed operating
                layer.
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-4">
              <p
                className="m-0 text-[15px] sm:text-right max-w-[42ch]"
                style={{ color: "var(--tokens--text-secondary)" }}
              >
                Your team can have ChatGPT seats and still repeat manual work every week. We
                implement approved context, reusable Skills, and human approvals across Dubai SMEs.
              </p>
              <div
                className="inline-flex p-1 border gap-1"
                style={{
                  borderColor: "var(--tokens--border-strong)",
                  backgroundColor: "var(--tokens--surface)",
                }}
              >
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "layers", label: "Operating Layers" },
                    { id: "industries", label: "UAE Verticals" },
                  ] as const
                ).map((tab) => {
                  const selected = group === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setGroup(tab.id);
                        const first =
                          tab.id === "all"
                            ? SYSTEM_TILES[0]
                            : SYSTEM_TILES.find((t) => t.group === tab.id);
                        if (first) setActiveTileId(first.id);
                      }}
                      className="btn-tactile px-3.5 h-8 text-[12px] font-semibold uppercase tracking-[0.06em] cursor-pointer border-0"
                      style={{
                        backgroundColor: selected ? "var(--tokens--primary)" : "transparent",
                        color: selected ? "var(--tokens--text-inverse)" : "var(--tokens--text-primary)",
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Animated Tabular Telemetry Strip */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 border-y divide-y lg:divide-y-0 lg:divide-x about-stats-strip"
          >
            {PROOF_METRICS.map((metric) => (
              <CountUpStat key={metric.id} metric={metric} active={statsVisible} />
            ))}
          </div>

          {/* Kinetic Interactive Operating Layer & Industry Grid */}
          <div className="about-kinetic-grid">
            {visibleTiles.map((tile) => {
              const Icon = tile.icon;
              const isActive = tile.id === activeTile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onMouseEnter={() => setActiveTileId(tile.id)}
                  onFocus={() => setActiveTileId(tile.id)}
                  onClick={() => setActiveTileId(tile.id)}
                  className={`about-kinetic-tile partner-animate ${isActive ? "is-active" : ""}`}
                >
                  <span className="about-tile-fill" aria-hidden="true" />
                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span className="about-tile-icon">
                      <Icon size={20} weight="regular" aria-hidden="true" />
                    </span>
                    <span className="about-tile-arrow" aria-hidden="true">
                      <ArrowUpRight size={15} weight="bold" />
                    </span>
                  </div>

                  <div className="relative z-10 text-left mt-7">
                    <span
                      className="about-tile-label block text-[19px] font-semibold tracking-[-0.02em] leading-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {tile.label}
                    </span>
                    <span className="about-tile-metric mt-1 block text-[12px] font-medium uppercase tracking-[0.08em] font-mono-meta">
                      {tile.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Contextual Signal Bar */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border"
            style={{
              borderColor: "var(--tokens--border-strong)",
              backgroundColor: "var(--tokens--surface)",
            }}
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="px-2.5 py-0.5 bg-[#2b7fff] text-white text-[11px] font-bold uppercase tracking-[0.12em]">
                {activeTile.label}
              </span>
              <p className="m-0 text-[14.5px]" style={{ color: "var(--tokens--text-primary)" }}>
                {activeTile.note}
              </p>
            </div>
            <a
              href="#roi"
              className="shrink-0 text-[12px] font-bold uppercase tracking-[0.1em] underline underline-offset-4 hover:opacity-75 transition-opacity"
              style={{ color: "var(--tokens--primary)" }}
            >
              Calculate your ROI
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
