"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { EVIDENCE_CARDS } from "@/data/offers";

const DWELL_MS = 5600;

/**
 * Unboxed, editorial one-by-one proof & operator spotlight:
 * - Zero card borders or filled boxes: pure typography over open canvas
 * - Smooth AnimatePresence cross-slide with hairline progress indicator & avatar attribution
 */
export function EvidenceSpotlight() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || hovered || !inView) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % EVIDENCE_CARDS.length);
    }, DWELL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced, hovered, inView]);

  const go = (delta: number) => {
    setDirection(delta >= 0 ? 1 : -1);
    setIndex((prev) => (prev + delta + EVIDENCE_CARDS.length) % EVIDENCE_CARDS.length);
  };

  const jumpTo = (next: number) => {
    if (next === index) return;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  const active = EVIDENCE_CARDS[index];

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative z-10 mx-auto max-w-[920px] pt-8 sm:pt-12 pb-4 px-2 sm:px-6 text-center"
    >
      {/* Top hairline counter + live dwell stroke */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <span
          className="font-mono-meta text-[11.5px] font-bold uppercase tracking-[0.18em]"
          style={{ color: "var(--tokens--primary)" }}
        >
          {String(index + 1).padStart(2, "0")} / {String(EVIDENCE_CARDS.length).padStart(2, "0")}
        </span>
        <span
          className="relative block w-28 sm:w-40 h-[1.5px] overflow-hidden"
          style={{ backgroundColor: "var(--tokens--border)" }}
          aria-hidden="true"
        >
          <motion.span
            key={`${active.id}-${hovered ? "h" : "r"}-${inView ? "v" : "o"}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReduced || hovered || !inView ? 0.2 : DWELL_MS / 1000,
              ease: "linear",
            }}
            style={{
              transformOrigin: "left center",
              backgroundColor: "var(--tokens--primary)",
            }}
            className="block w-full h-full"
          />
        </span>
        <span
          className="font-mono-meta text-[11.5px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: "var(--tokens--text-tertiary)" }}
        >
          {active.sublabel}
        </span>
      </div>

      {/* Unboxed Pull-Quote & Minimal Attribution */}
      <div className="min-h-[240px] sm:min-h-[250px] flex flex-col justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={active.id}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: direction * 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: direction * -14 }
            }
            transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
            className="m-0 flex flex-col items-center"
          >
            <blockquote
              className="m-0 max-w-[34ch] font-medium tracking-[-0.022em] leading-[1.34]"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(21px, 2.75vw, 35px)",
                color: "var(--tokens--text-primary)",
              }}
            >
              &ldquo;{active.quote}&rdquo;
            </blockquote>

            <figcaption className="mt-8 inline-flex items-center gap-3.5 text-left">
              <img
                src={active.thumb}
                alt={active.thumbAlt}
                width={52}
                height={52}
                className="w-[50px] h-[50px] rounded-full object-cover shrink-0 border"
                style={{ borderColor: "var(--tokens--border-strong)" }}
              />
              <div>
                <div
                  className="text-[15px] font-semibold tracking-[-0.01em] leading-tight"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--tokens--text-primary)",
                  }}
                >
                  {active.label}
                </div>
                <div
                  className="mt-0.5 text-[13px]"
                  style={{ color: "var(--tokens--text-tertiary)" }}
                >
                  {active.sublabel}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Minimal Navigation Rail: Quiet Arrows + Tactile Pip Selectors */}
      <div className="mt-9 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous note"
          className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
        >
          <ArrowLeft size={15} weight="bold" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Select proof or team note">
          {EVIDENCE_CARDS.map((item, i) => {
            const current = i === index;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={current}
                aria-label={`${item.label}: ${item.sublabel}`}
                onClick={() => jumpTo(i)}
                className="h-2 rounded-full border-0 p-0 cursor-pointer transition-all duration-300"
                style={{
                  width: current ? "28px" : "8px",
                  backgroundColor: current
                    ? "var(--tokens--primary)"
                    : "var(--tokens--border)",
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next note"
          className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
        >
          <ArrowRight size={15} weight="bold" />
        </button>
      </div>
    </div>
  );
}
