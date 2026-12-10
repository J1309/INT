"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Pause,
  Play,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { CONTACT_CHANNELS } from "@/data/company";
import { STICKY_OFFERS, type OfferDeckId } from "@/data/offers";
import type { ScopeOfferKey } from "@/lib/roi";

interface MotionOffersShowcaseProps {
  onSelectScope: (scope: ScopeOfferKey) => void;
}

const OFFER_META: Record<
  OfferDeckId,
  { tag: string; metric: string; statLabel: string; shortNote: string }
> = {
  "skill-97": {
    tag: "24/7 SKILL DELIVERY",
    metric: "AED 97",
    statLabel: "30-day refund guarantee",
    shortNote: "One portable SKILL.md built in hours",
  },
  "chatgpt-business": {
    tag: "ACCEPTANCE TESTED",
    metric: "AED 3.5K-15K",
    statLabel: "One-time fixed build",
    shortNote: "START, GROW & RUN company setups",
  },
  "build-with-you": {
    tag: "CONCIERGE CADENCE",
    metric: "AED 3,700/mo",
    statLabel: "2x45m live + WhatsApp",
    shortNote: "Monthly hands-on builds with David",
  },
  folderdesk: {
    tag: "DURABLE AI MEMORY",
    metric: "80.4% Faster",
    statLabel: "13 active org AI roles",
    shortNote: "Multi-agent workspace & GitHub canon",
  },
};

const CYCLE_MS = 6000;

export function MotionOffersShowcase({ onSelectScope }: MotionOffersShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, { stiffness: 170, damping: 24 });
  const ry = useSpring(rawRy, { stiffness: 170, damping: 24 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || paused || hovered || !inView) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % STICKY_OFFERS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused, hovered, inView]);

  const selectOffer = (nextIdx: number) => {
    if (nextIdx === activeIdx) return;
    setDirection(nextIdx > activeIdx ? 1 : -1);
    setActiveIdx(nextIdx);
  };

  const stepOffer = (delta: number) => {
    setDirection(delta >= 0 ? 1 : -1);
    setActiveIdx((prev) => (prev + delta + STICKY_OFFERS.length) % STICKY_OFFERS.length);
  };

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    rawRx.set(-ny * 7);
    rawRy.set(nx * 9);
  };

  const resetStageTilt = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  const activeOffer = STICKY_OFFERS[activeIdx];
  const activeMeta = OFFER_META[activeOffer.id];

  const whatsappOfferHref = `${CONTACT_CHANNELS.whatsappUrl}?text=${encodeURIComponent(
    `Hi David, I would like to discuss ${activeOffer.title} (${activeOffer.priceBadge}) from iMPLEMENTAi.ae.`
  )}`;

  return (
    <section
      id="offers"
      ref={sectionRef}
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
            <div className="paragraph-title">Flagship Offers</div>
            <h2 className="h4-style split-scrub">
              Start small. Expand only where
              <br />
              AI earns its place.
            </h2>
          </div>

          <div className="flex flex-col lg:items-end gap-3">
            <p
              className="m-0 max-w-[46ch] lg:text-right"
              style={{ color: "var(--tokens--text-secondary)" }}
            >
              Select any stage below to explore its live workflow diagram, fixed pricing, and
              deliverables. Zero software lock-in and OpenAI seats billed separately.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepOffer(-1)}
                aria-label="Previous offer"
                className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft size={15} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => stepOffer(1)}
                aria-label="Next offer"
                className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
              >
                <ArrowRight size={15} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume offer showcase auto-cycle" : "Pause offer showcase auto-cycle"}
                className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
              >
                {paused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="bold" />}
              </button>
              <span
                className="ml-1 font-mono-meta text-[12px] font-bold uppercase tracking-[0.12em]"
                style={{ color: "var(--tokens--text-tertiary)" }}
              >
                0{activeIdx + 1} / 0{STICKY_OFFERS.length}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Wrapper (pauses auto-cycle on hover) */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            resetStageTilt();
          }}
          className="space-y-4"
        >
          {/* Top 4-Card Kinetic Path Selector Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STICKY_OFFERS.map((offer, idx) => {
              const isActive = idx === activeIdx;
              const meta = OFFER_META[offer.id];

              return (
                <motion.button
                  key={offer.id}
                  type="button"
                  onClick={() => selectOffer(idx)}
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="relative overflow-hidden border text-left p-5 cursor-pointer flex flex-col justify-between gap-3"
                  style={{
                    borderColor: isActive
                      ? "var(--tokens--primary)"
                      : "var(--tokens--border)",
                    backgroundColor: isActive
                      ? "var(--tokens--accent-soft)"
                      : "var(--tokens--surface-alt)",
                  }}
                >
                  {/* Animated Auto-Cycle Top Progress Bar on Active Card */}
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-transparent overflow-hidden">
                    {isActive && (
                      <motion.div
                        key={`${offer.id}-${paused ? "p" : "r"}-${hovered ? "h" : "i"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration:
                            prefersReduced || paused || hovered || !inView
                              ? 0.22
                              : CYCLE_MS / 1000,
                          ease: "linear",
                        }}
                        style={{
                          transformOrigin: "left center",
                          backgroundColor: "var(--tokens--primary)",
                        }}
                        className="h-full w-full"
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.14em]"
                      style={{
                        color: isActive
                          ? "var(--tokens--primary)"
                          : "var(--tokens--text-tertiary)",
                      }}
                    >
                      0{idx + 1} · {offer.cadence}
                    </span>
                    <span
                      className="px-2 py-0.5 font-mono-meta text-[11px] font-bold"
                      style={{
                        backgroundColor: isActive
                          ? "var(--tokens--primary)"
                          : "var(--tokens--surface)",
                        color: isActive ? "#ffffff" : "var(--tokens--text-primary)",
                      }}
                    >
                      {meta.metric}
                    </span>
                  </div>

                  <div>
                    <span
                      className="block text-[18px] font-semibold tracking-[-0.02em] leading-snug"
                      style={{
                        fontFamily: "var(--font-heading)",
                        color: "var(--tokens--text-primary)",
                      }}
                    >
                      {offer.title}
                    </span>
                    <span
                      className="mt-1 block text-[13px] leading-snug"
                      style={{ color: "var(--tokens--text-secondary)" }}
                    >
                      {meta.shortNote}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Center High-Contrast Animated Spotlight Stage (Pure Light Porcelain + Sky Mist) */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12 border overflow-hidden"
            style={{
              borderColor: "var(--tokens--border-strong)",
              backgroundColor: "var(--tokens--surface-alt)",
            }}
          >
            {/* Left Animated Offer Dossier */}
            <div
              className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r"
              style={{ borderColor: "var(--tokens--border)" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeOffer.id}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 24 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -18 }
                  }
                  transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-2 px-3 py-1 font-mono-meta text-[11px] font-bold uppercase tracking-[0.14em]"
                      style={{
                        backgroundColor: "var(--tokens--accent-soft)",
                        color: "var(--tokens--primary)",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: "var(--tokens--primary)" }}
                      />
                      {activeMeta.tag}
                    </span>
                    <span
                      className="font-mono-meta text-[12px] font-semibold"
                      style={{ color: "var(--tokens--text-tertiary)" }}
                    >
                      {activeMeta.statLabel}
                    </span>
                  </div>

                  <h3
                    className="mt-5 mb-2 text-[28px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.08]"
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "var(--tokens--text-primary)",
                    }}
                  >
                    {activeOffer.title}
                  </h3>

                  <p
                    className="m-0 text-[15.5px] leading-relaxed max-w-[48ch]"
                    style={{ color: "var(--tokens--text-secondary)" }}
                  >
                    {activeOffer.detail}
                  </p>

                  <ul className="mt-6 mb-0 p-0 list-none space-y-2.5">
                    {activeOffer.bullets.map((bullet, bIdx) => (
                      <motion.li
                        key={bullet}
                        initial={
                          prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: 0.05 + bIdx * 0.05,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        className="flex items-start gap-3 px-3.5 py-2.5 border text-[14px]"
                        style={{
                          borderColor: "var(--tokens--border)",
                          backgroundColor: "var(--tokens--surface)",
                          color: "var(--tokens--text-primary)",
                        }}
                      >
                        <span className="w-5 h-5 mt-0.5 shrink-0 flex items-center justify-center bg-[#2b7fff] text-white">
                          <Check size={12} weight="bold" aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div
                className="pt-5 border-t space-y-3.5"
                style={{ borderColor: "var(--tokens--border)" }}
              >
                <div
                  className="font-mono-meta text-[11.5px] font-bold uppercase tracking-[0.09em]"
                  style={{ color: "var(--tokens--primary)" }}
                >
                  {activeOffer.priceBadge}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeOffer.ctaUrl.startsWith("#") ? (
                    <a
                      href={activeOffer.ctaUrl}
                      className="btn-tactile inline-flex items-center gap-2 px-5 h-11 rounded-full bg-[#2b7fff] hover:bg-[#1c6ce8] text-white text-[13.5px] font-semibold no-underline"
                    >
                      <span>{activeOffer.ctaLabel}</span>
                      <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={activeOffer.ctaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-tactile inline-flex items-center gap-2 px-5 h-11 rounded-full bg-[#2b7fff] hover:bg-[#1c6ce8] text-white text-[13.5px] font-semibold no-underline"
                    >
                      <span>{activeOffer.ctaLabel}</span>
                      <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={whatsappOfferHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex items-center gap-1.5 px-4 h-11 rounded-full border text-[13px] font-semibold no-underline"
                    style={{
                      borderColor: "var(--tokens--border-strong)",
                      backgroundColor: "var(--tokens--surface-alt)",
                      color: "var(--tokens--text-primary)",
                    }}
                  >
                    <WhatsappLogo
                      size={16}
                      weight="fill"
                      className="text-[#15803d]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp David</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectScope(activeOffer.scopeKey);
                      const el = document.getElementById("roi");
                      if (el) {
                        window.scrollTo({
                          top: el.getBoundingClientRect().top + window.scrollY,
                          behavior: prefersReduced ? "auto" : "smooth",
                        });
                      }
                    }}
                    className="text-[12px] font-semibold uppercase tracking-[0.08em] underline underline-offset-4 bg-transparent border-0 cursor-pointer ml-auto"
                    style={{ color: "var(--tokens--primary)" }}
                  >
                    Model ROI
                  </button>
                </div>
              </div>
            </div>

            {/* Right Floating Animated Blueprint Viewport (Crisp Ice-Mist Stage) */}
            <div
              onPointerMove={handleStageMove}
              onPointerLeave={resetStageTilt}
              className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-4"
              style={{
                backgroundColor: "var(--tokens--surface)",
                perspective: "1100px",
              }}
            >
              <div
                className="flex items-center justify-between text-[11px] font-mono-meta font-bold uppercase tracking-[0.14em]"
                style={{ color: "var(--tokens--primary)" }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkle size={14} weight="fill" aria-hidden="true" />
                  <span>Interactive Architecture Preview</span>
                </span>
                <span style={{ color: "var(--tokens--text-tertiary)" }}>
                  {activeMeta.metric}
                </span>
              </div>

              <motion.div
                animate={
                  prefersReduced
                    ? undefined
                    : { y: [0, -5, 0] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
                }
                style={
                  prefersReduced
                    ? undefined
                    : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }
                }
                className="relative min-h-[280px] sm:min-h-[340px] flex-1 w-full bg-white border overflow-hidden"
              >
                <div
                  className="absolute inset-0 border pointer-events-none z-10"
                  style={{ borderColor: "var(--tokens--border)" }}
                />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeOffer.image}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.94, y: 12 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.97, y: -10 }
                    }
                    transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 p-4 sm:p-6"
                  >
                    <Image
                      src={activeOffer.image}
                      alt={activeOffer.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 92vw, 46vw"
                      className="object-contain p-4"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <div
                className="flex items-center justify-between text-[11.5px] font-mono-meta"
                style={{ color: "var(--tokens--text-tertiary)" }}
              >
                <span>OpenAI product subscription billed separately</span>
                <span>Move pointer to tilt blueprint</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
