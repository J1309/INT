"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Info,
  Pause,
  Play,
  Stack,
} from "@phosphor-icons/react";
import {
  FEATURED_BLUEPRINTS,
  UAE_INDUSTRIES,
  WORKFLOW_PATTERNS,
  type BlueprintItem,
} from "@/data/blueprints";

interface PictureRailGalleryProps {
  onInspectBlueprint: (blueprint: BlueprintItem) => void;
  onOpenArchive: () => void;
}

interface RailPhysicsNode {
  x: number;
  targetX: number;
  vx: number;
  angle: number;
  va: number;
  tiltX: number;
  tiltY: number;
  targetTiltX: number;
  targetTiltY: number;
  wireLength: number;
  dragging: boolean;
  dirty: boolean;
}

const WIRE_LENGTHS = [72, 108, 82, 118, 76, 100];

/**
 * Interactive Blueprint & Case Study Picture Rail Gallery for iMPLEMENTAi.ae:
 * - Frame-rate-independent silky pendulum & drag inertia driven via direct DOM refs
 * - Zero React re-renders on pointermove (3D tilt + swing run in one unified rAF loop)
 * - Auto-sleeps DOM writes when settled so page scrolling stays locked at 60/120fps
 */
export function PictureRailGallery({
  onInspectBlueprint,
  onOpenArchive,
}: PictureRailGalleryProps) {
  const items = FEATURED_BLUEPRINTS;
  const railTrackRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wireRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);
  const physicsRef = useRef<RailPhysicsNode[]>(
    items.map((_, i) => ({
      x: 0,
      targetX: 0,
      vx: 0,
      angle: 0,
      va: 0,
      tiltX: 0,
      tiltY: 0,
      targetTiltX: 0,
      targetTiltY: 0,
      wireLength: WIRE_LENGTHS[i % WIRE_LENGTHS.length],
      dragging: false,
      dirty: false,
    }))
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const flippedIdRef = useRef<string | null>(null);
  flippedIdRef.current = flippedId;

  const sectionRef = useRef<HTMLElement>(null);
  const cardSlotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const dragStateRef = useRef<{
    idx: number;
    startX: number;
    originX: number;
    moved: boolean;
  } | null>(null);

  const activeItem = items[activeIndex];
  const litIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const anyLit = hoveredIndex !== null;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const centerCardOnRail = (index: number, instant = false) => {
    const track = railTrackRef.current;
    const slot = cardSlotRefs.current[index];
    if (!track || !slot) return;
    const targetLeft = slot.offsetLeft - (track.clientWidth - slot.clientWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: instant ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !autoPlay || !isVisible || hoveredIndex !== null || flippedId !== null) {
      return;
    }

    const timer = window.setInterval(() => {
      if (dragStateRef.current) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % items.length;
        centerCardOnRail(next);
        const node = physicsRef.current[next];
        if (node) {
          node.va += -0.011;
          node.dirty = true;
        }
        return next;
      });
    }, 2600);

    return () => window.clearInterval(timer);
  }, [autoPlay, isVisible, hoveredIndex, flippedId, items.length]);

  useEffect(() => {
    if (!isVisible) return;
    centerCardOnRail(activeIndex, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  // Unified frame-rate-independent silky pendulum + smooth 3D tilt loop
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const track = railTrackRef.current;
    if (!track) return;

    let raf = 0;
    let visible = true;
    let lastTime = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
        if (!visible) lastTime = 0;
      },
      { threshold: 0.05 }
    );
    io.observe(track);

    const step = (now: number) => {
      if (visible) {
        const dt = lastTime ? Math.min(2.0, (now - lastTime) / 16.6667) : 1;
        lastTime = now;

        const nodes = physicsRef.current;
        const pendulumDamp = Math.pow(0.964, dt);
        const slideDamp = Math.pow(0.885, dt);
        const dragLerp = 1 - Math.exp(-0.34 * dt);
        const tiltLerp = 1 - Math.exp(-0.22 * dt);

        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          const isFlipped = flippedIdRef.current === items[i]?.id;

          // Smooth horizontal tracking during drag (generates natural pendulum lag torque)
          if (n.dragging) {
            const prevX = n.x;
            n.x += (n.targetX - n.x) * dragLerp;
            const dragVx = (n.x - prevX) / Math.max(0.25, dt);
            n.vx = dragVx;
            // Weighty pendulum trails smoothly behind horizontal acceleration
            n.va += Math.max(-0.016, Math.min(0.016, -dragVx * 0.00145)) * dt;
            n.dirty = true;
          } else if (Math.abs(n.x) > 0.04 || Math.abs(n.vx) > 0.04) {
            const prevVx = n.vx;
            n.vx += -n.x * 0.042 * dt;
            n.vx *= slideDamp;
            n.x += n.vx * dt;
            // Smooth restoring sway proportional to horizontal acceleration
            const accel = (n.vx - prevVx) / Math.max(0.25, dt);
            n.va += -accel * 0.0022 * dt;
            n.dirty = true;
          } else {
            n.x = 0;
            n.vx = 0;
          }

          // Silky low-frequency damped harmonic pendulum (longer wires swing slower & heavier)
          if (Math.abs(n.angle) > 0.00025 || Math.abs(n.va) > 0.00025 || n.dragging) {
            const omegaSq = 4.2 / Math.max(60, n.wireLength);
            n.va += -omegaSq * n.angle * dt;
            n.va *= pendulumDamp;
            n.angle += n.va * dt;
            n.dirty = true;
          } else {
            n.angle = 0;
            n.va = 0;
          }

          // Smooth 3D pointer tilt without React state
          const goalTx = isFlipped ? 0 : n.targetTiltX;
          const goalTy = isFlipped ? 0 : n.targetTiltY;
          if (Math.abs(goalTx - n.tiltX) > 0.02 || Math.abs(goalTy - n.tiltY) > 0.02) {
            n.tiltX += (goalTx - n.tiltX) * tiltLerp;
            n.tiltY += (goalTy - n.tiltY) * tiltLerp;
            n.dirty = true;
          } else {
            n.tiltX = goalTx;
            n.tiltY = goalTy;
          }
        }

        // Gentle neighbor momentum bumps along the picture rail
        for (let i = 0; i < nodes.length - 1; i += 1) {
          const left = nodes[i];
          const right = nodes[i + 1];
          const overlap = left.x - right.x - 24;
          if (overlap > 0) {
            const impulse = overlap * 0.095 * dt;
            if (!left.dragging) left.vx -= impulse;
            if (!right.dragging) right.vx += impulse;
            left.va += impulse * 0.012;
            right.va -= impulse * 0.012;
            left.dirty = true;
            right.dirty = true;
          }
        }

        // Write GPU transforms only for frames with active motion
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          if (!n.dirty) continue;

          const deg = Math.max(-11, Math.min(11, n.angle * (180 / Math.PI)));
          const wireEl = wireRefs.current[i];
          const frameEl = frameRefs.current[i];
          const tiltEl = tiltRefs.current[i];
          const isFlipped = flippedIdRef.current === items[i]?.id;

          if (wireEl) {
            wireEl.style.transform = `translate3d(${n.x.toFixed(2)}px, 0, 0)`;
          }
          if (frameEl) {
            frameEl.style.transform = `translate3d(${n.x.toFixed(2)}px, 0, 0) rotate(${deg.toFixed(2)}deg)`;
          }
          if (tiltEl) {
            tiltEl.style.transform = isFlipped
              ? "rotateY(180deg)"
              : `rotateX(${n.tiltX.toFixed(2)}deg) rotateY(${n.tiltY.toFixed(2)}deg)`;
          }

          if (
            !n.dragging &&
            n.x === 0 &&
            n.vx === 0 &&
            n.angle === 0 &&
            n.va === 0 &&
            n.tiltX === (isFlipped ? 0 : n.targetTiltX) &&
            n.tiltY === (isFlipped ? 0 : n.targetTiltY)
          ) {
            n.dirty = false;
          }
        }
      }

      raf = window.requestAnimationFrame(step);
    };

    raf = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [items]);

  // Sync flip transform cleanly whenever flippedId changes
  useEffect(() => {
    items.forEach((item, idx) => {
      const n = physicsRef.current[idx];
      const tiltEl = tiltRefs.current[idx];
      if (!n || !tiltEl) return;
      if (flippedId === item.id) {
        n.targetTiltX = 0;
        n.targetTiltY = 0;
        tiltEl.style.transform = "rotateY(180deg)";
      } else {
        tiltEl.style.transform = `rotateX(${n.tiltX.toFixed(2)}deg) rotateY(${n.tiltY.toFixed(2)}deg)`;
      }
      n.dirty = true;
    });
  }, [flippedId, items]);

  const focusItem = (nextIndex: number) => {
    const wrapped = (nextIndex + items.length) % items.length;
    setActiveIndex(wrapped);
    const node = physicsRef.current[wrapped];
    if (node) {
      node.va += (wrapped % 2 === 0 ? 1 : -1) * 0.012;
      node.dirty = true;
    }
    centerCardOnRail(wrapped);
  };

  const handlePointerDown = (idx: number, event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const node = physicsRef.current[idx];
    if (!node) return;
    node.dragging = true;
    node.targetX = node.x;
    node.targetTiltX = 0;
    node.targetTiltY = 0;
    node.dirty = true;
    dragStateRef.current = {
      idx,
      startX: event.clientX,
      originX: node.x,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (idx: number, event: React.PointerEvent<HTMLDivElement>) => {
    const node = physicsRef.current[idx];
    if (!node) return;

    const drag = dragStateRef.current;
    if (drag && drag.idx === idx) {
      const dx = event.clientX - drag.startX;
      if (Math.abs(dx) > 6) drag.moved = true;
      if (drag.moved) {
        node.targetX = Math.max(-84, Math.min(84, drag.originX + dx));
        node.dirty = true;
      }
      return;
    }

    if (event.pointerType !== "mouse" || flippedIdRef.current === items[idx]?.id) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const relY = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    node.targetTiltX = -relY * 5;
    node.targetTiltY = relX * 6;
    node.dirty = true;
  };

  const handlePointerUp = (
    idx: number,
    event: React.PointerEvent<HTMLDivElement>,
    canceled = false
  ) => {
    const drag = dragStateRef.current;
    if (!drag || drag.idx !== idx) return;
    const wasClick = !canceled && !drag.moved;
    const node = physicsRef.current[idx];
    if (node) {
      node.dragging = false;
      node.targetX = 0;
      node.dirty = true;
    }
    dragStateRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const item = items[idx];
    if (wasClick && item && flippedId !== item.id) {
      onInspectBlueprint(item);
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative section-spacing border-t overflow-hidden rail-section"
      style={{ borderColor: "var(--tokens--border)" }}
    >
      {/* Flat gallery scrim when focusing a hanging blueprint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          backgroundColor: "rgba(17, 18, 20, 0.14)",
          opacity: anyLit ? 1 : 0,
        }}
      />

      {/* Editorial header */}
      <div className="imp-container relative z-20 mb-10">
        <div className="grid-title-container">
          <div className="paragraph-title">First-Party Proof &amp; Blueprints</div>
          <h2 className="h4-style split-scrub">
            Hung on the studio rail.
            <br />
            Tested on real operations.
          </h2>
        </div>
      </div>

      {/* Physical Architectural Rail Bar (Matte Charcoal + Sky Azure Hairline) */}
      <div className="relative z-20 w-full">
        <div
          aria-hidden="true"
          className="relative w-full h-[14px] border-y border-[#181a1e] bg-[#1c1f24]"
          style={{
            boxShadow: "0 6px 16px rgba(17, 18, 20, 0.12)",
          }}
        >
          <div className="absolute inset-x-0 top-[2px] h-[2px] bg-[#5aa7ff]" />
        </div>

        {/* Hanging Frames Track */}
        <div
          ref={railTrackRef}
          role="region"
          aria-label="iMPLEMENTAi case studies and operating blueprints rail gallery"
          className="relative flex items-start gap-7 sm:gap-10 overflow-x-auto px-[16vw] sm:px-[26vw] pb-12 pt-0 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => {
            const wireLength = WIRE_LENGTHS[idx % WIRE_LENGTHS.length];
            const isHovered = hoveredIndex === idx;
            const isActive = activeIndex === idx;
            const isLit = litIndex === idx;
            const isFlipped = flippedId === item.id;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardSlotRefs.current[idx] = el;
                }}
                className="relative flex-none snap-center flex flex-col items-center"
                style={{ width: "clamp(290px, 29vw, 385px)" }}
              >
                {/* Sliding Rail Hook & Twin Steel Suspension Wires */}
                <div
                  ref={(el) => {
                    wireRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="relative w-full flex justify-between px-12 will-change-transform"
                  style={{ height: `${wireLength}px` }}
                >
                  <div className="relative flex flex-col items-center">
                    <span className="w-[10px] h-[10px] -mt-[6px] rounded-b-full bg-[#1c1f24] border border-[#7cc4ff]" />
                    <span className="w-[1px] flex-1 bg-[#181a1e]/35" />
                  </div>
                  <div className="relative flex flex-col items-center">
                    <span className="w-[10px] h-[10px] -mt-[6px] rounded-b-full bg-[#1c1f24] border border-[#7cc4ff]" />
                    <span className="w-[1px] flex-1 bg-[#181a1e]/35" />
                  </div>
                </div>

                {/* Swinging Framed Blueprint Container */}
                <div
                  ref={(el) => {
                    frameRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    setHoveredIndex(idx);
                    setActiveIndex(idx);
                    const node = physicsRef.current[idx];
                    if (node) {
                      node.va += (idx % 2 === 0 ? 1 : -1) * 0.0055;
                      node.dirty = true;
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredIndex((prev) => (prev === idx ? null : prev));
                    const node = physicsRef.current[idx];
                    if (node) {
                      node.targetTiltX = 0;
                      node.targetTiltY = 0;
                      node.dirty = true;
                    }
                  }}
                  onPointerDown={(e) => handlePointerDown(idx, e)}
                  onPointerMove={(e) => handlePointerMove(idx, e)}
                  onPointerUp={(e) => handlePointerUp(idx, e, false)}
                  onPointerCancel={(e) => handlePointerUp(idx, e, true)}
                  className="relative w-full origin-top cursor-grab active:cursor-grabbing select-none will-change-transform"
                  style={{
                    zIndex: isHovered ? 30 : isActive ? 20 : 10,
                    opacity: anyLit ? (isHovered ? 1 : 0.68) : isActive ? 1 : 0.82,
                    transition: "opacity 240ms ease",
                  }}
                >
                  {/* Architectural Sky-Azure Lamp Bar */}
                  <div
                    aria-hidden="true"
                    className="relative mx-auto flex flex-col items-center mb-1.5"
                  >
                    <div
                      className="w-24 h-[5px] rounded-full transition-colors duration-250"
                      style={{
                        backgroundColor: isLit ? "#2b7fff" : "#7c94b8",
                      }}
                    />
                  </div>

                  {/* 3D Flip + Smooth Ref-Driven Tilt Frame */}
                  <div style={{ perspective: "1200px" }}>
                    <div
                      ref={(el) => {
                        tiltRefs.current[idx] = el;
                      }}
                      className="relative w-full will-change-transform"
                      style={{
                        transformStyle: "preserve-3d",
                        transition: isFlipped
                          ? "transform 480ms cubic-bezier(0.23, 1, 0.32, 1)"
                          : "none",
                      }}
                    >
                      {/* FRONT OF BLUEPRINT FRAME */}
                      <div
                        className="relative w-full bg-[#1c1f24] p-[10px] border border-[#181a1e]"
                        style={{
                          backfaceVisibility: "hidden",
                          boxShadow: isHovered
                            ? "0 28px 54px -18px rgba(17, 18, 20, 0.34)"
                            : "0 14px 30px -14px rgba(17, 18, 20, 0.2)",
                        }}
                      >
                        <div className="rail-mat p-3.5 sm:p-4">
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-white border border-[#d8e4f5]">
                            <Image
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              fill
                              unoptimized
                              sizes="(max-width: 768px) 84vw, 360px"
                              className="object-contain p-2 transition-transform duration-500"
                            />
                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                onInspectBlueprint(item);
                              }}
                              aria-label={`Inspect blueprint: ${item.client} - ${item.title}`}
                              className="group absolute inset-0 flex items-end justify-end p-2.5 bg-transparent hover:bg-black/8 transition-colors cursor-pointer border-0"
                            >
                              <span
                                className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full border text-[11px] font-bold uppercase tracking-[0.08em] transition-transform duration-200 group-hover:scale-105"
                                style={{
                                  backgroundColor: isHovered ? "#2b7fff" : "#181a1e",
                                  borderColor: isHovered ? "#2b7fff" : "#181a1e",
                                  color: "#ffffff",
                                }}
                              >
                                <span>Inspect</span>
                                <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                              </span>
                            </button>
                          </div>

                          {/* Placard Underneath Diagram */}
                          <div className="mt-3.5 flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p
                                className="m-0 text-[11px] font-bold uppercase tracking-[0.12em] font-mono-meta"
                                style={{ color: "var(--tokens--primary)" }}
                              >
                                {item.code} · {item.metricBadge}
                              </p>
                              <h3
                                className="mt-1 mb-0 text-[17px] font-semibold leading-snug truncate"
                                style={{
                                  fontFamily: "var(--font-heading)",
                                  color: "var(--tokens--text-primary)",
                                }}
                              >
                                {item.client}
                              </h3>
                              <p
                                className="mt-0.5 mb-0 text-[13px] truncate"
                                style={{ color: "var(--tokens--text-secondary)" }}
                              >
                                {item.title}
                              </p>
                            </div>

                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setFlippedId(item.id);
                              }}
                              aria-label={`Flip card for proof details: ${item.client}`}
                              title="Flip for proof & scope boundary"
                              className="rail-icon-btn shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Info size={15} weight="bold" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* BACK OF BLUEPRINT FRAME (Evidence & Scope Boundary Card) */}
                      <div
                        className="absolute inset-0 bg-[#1c1f24] p-[10px] border border-[#181a1e]"
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                      >
                        <div className="rail-mat h-full p-5 flex flex-col justify-between">
                          <div>
                            <div
                              className="flex items-center justify-between gap-2 pb-2.5 border-b"
                              style={{ borderColor: "var(--tokens--border)" }}
                            >
                              <span
                                className="text-[11px] font-bold uppercase tracking-[0.14em] font-mono-meta"
                                style={{ color: "var(--tokens--primary)" }}
                              >
                                {item.code} · Dossier
                              </span>
                              <span
                                className="text-[11px] font-semibold uppercase font-mono-meta"
                                style={{ color: "var(--tokens--text-tertiary)" }}
                              >
                                {item.metricBadge}
                              </span>
                            </div>

                            <h4
                              className="mt-3 mb-1 text-[17px] font-semibold leading-snug"
                              style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--tokens--text-primary)",
                              }}
                            >
                              {item.title}
                            </h4>
                            <p
                              className="mt-1.5 mb-0 text-[13px] leading-relaxed line-clamp-4"
                              style={{ color: "var(--tokens--text-secondary)" }}
                            >
                              {item.summary}
                            </p>

                            <div
                              className="mt-3.5 pt-3 border-t"
                              style={{ borderColor: "var(--tokens--border)" }}
                            >
                              <span
                                className="block text-[10px] font-bold uppercase tracking-[0.14em] font-mono-meta"
                                style={{ color: "var(--tokens--text-tertiary)" }}
                              >
                                Deliverables &amp; Governance
                              </span>
                              <span
                                className="mt-1 block text-[12.5px] font-semibold"
                                style={{ color: "var(--tokens--text-primary)" }}
                              >
                                {item.deliverables}
                              </span>
                            </div>
                          </div>

                          <div
                            className="flex items-center justify-between gap-2 pt-3 border-t"
                            style={{ borderColor: "var(--tokens--border)" }}
                          >
                            <button
                              type="button"
                              onClick={() => onInspectBlueprint(item)}
                              className="btn-tactile inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-[#2b7fff] text-white border border-[#2b7fff] text-[11.5px] font-semibold uppercase tracking-wide cursor-pointer hover:bg-[#1c6ce8]"
                            >
                              <span>Open Dossier</span>
                              <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setFlippedId(null)}
                              className="text-[12px] font-semibold uppercase underline underline-offset-4 bg-transparent border-0 cursor-pointer"
                              style={{ color: "var(--tokens--text-primary)" }}
                            >
                              Flip Front
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Gallery Bench Controls */}
      <div className="imp-container relative z-20 pt-2">
        <div
          className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t"
          style={{ borderColor: "var(--tokens--border)" }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => focusItem(activeIndex - 1)}
              aria-label="Previous blueprint"
              className="rail-icon-btn w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => focusItem(activeIndex + 1)}
              aria-label="Next blueprint"
              className="rail-icon-btn w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight size={16} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? "Pause automatic gallery rail" : "Resume automatic gallery rail"}
              className="rail-icon-btn w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
              title={autoPlay ? "Pause auto-rail" : "Resume auto-rail"}
            >
              {autoPlay ? <Pause size={15} weight="bold" /> : <Play size={15} weight="fill" />}
            </button>
            <div className="ml-2">
              <p
                className="m-0 text-[12px] font-bold tracking-[0.1em] font-mono-meta"
                style={{ color: "var(--tokens--text-primary)" }}
              >
                <span className="uppercase">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} ·{" "}
                </span>
                {activeItem.client}
              </p>
              <p className="m-0 text-[13px]" style={{ color: "var(--tokens--text-secondary)" }}>
                {activeItem.title}
              </p>
            </div>
          </div>

          <button type="button" onClick={onOpenArchive} className="imp-btn accent-cobalt">
            <span className="button-text-holder">
              <span className="button-text">
                Explore {WORKFLOW_PATTERNS.length} Workflows &amp; {UAE_INDUSTRIES.length} UAE Industries
              </span>
              <span className="button-text" aria-hidden="true">
                Explore {WORKFLOW_PATTERNS.length} Workflows &amp; {UAE_INDUSTRIES.length} UAE Industries
              </span>
            </span>
            <Stack size={17} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
