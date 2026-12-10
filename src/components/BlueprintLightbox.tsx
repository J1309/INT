"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck, X } from "@phosphor-icons/react";
import { BLUEPRINTS, type BlueprintItem } from "@/data/blueprints";

interface BlueprintLightboxProps {
  blueprint: BlueprintItem | null;
  onClose: () => void;
  onSelectBlueprint: (item: BlueprintItem) => void;
}

export function BlueprintLightbox({
  blueprint,
  onClose,
  onSelectBlueprint,
}: BlueprintLightboxProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!blueprint) return;

    const currentIdx = BLUEPRINTS.findIndex((item) => item.id === blueprint.id);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        const next = BLUEPRINTS[(currentIdx + 1) % BLUEPRINTS.length];
        onSelectBlueprint(next);
      } else if (event.key === "ArrowLeft") {
        const prev = BLUEPRINTS[(currentIdx - 1 + BLUEPRINTS.length) % BLUEPRINTS.length];
        onSelectBlueprint(prev);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [blueprint, onClose, onSelectBlueprint]);

  const currentIdx = blueprint ? BLUEPRINTS.findIndex((item) => item.id === blueprint.id) : -1;

  const goRelative = (delta: number) => {
    if (currentIdx < 0) return;
    const nextIdx = (currentIdx + delta + BLUEPRINTS.length) % BLUEPRINTS.length;
    onSelectBlueprint(BLUEPRINTS[nextIdx]);
  };

  return (
    <AnimatePresence>
      {blueprint && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect blueprint: ${blueprint.client} ${blueprint.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          style={{
            backgroundColor: "rgba(17, 18, 20, 0.72)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1080px] max-h-[90dvh] border overflow-hidden flex flex-col"
            style={{
              backgroundColor: "var(--tokens--background-base)",
              borderColor: "var(--tokens--border-strong)",
              boxShadow: "0 32px 96px rgba(17, 18, 20, 0.36)",
            }}
          >
            {/* Top metadata bar */}
            <div
              className="px-5 py-4 border-b flex items-center justify-between gap-4 shrink-0"
              style={{
                borderColor: "var(--tokens--border)",
                backgroundColor: "var(--tokens--surface-alt)",
              }}
            >
              <div className="min-w-0">
                <p
                  className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.16em] m-0"
                  style={{ color: "var(--tokens--primary)" }}
                >
                  {blueprint.code} · {blueprint.categoryLabel} · {blueprint.metricBadge}
                </p>
                <p
                  className="mt-0.5 mb-0 text-[16px] sm:text-[18px] font-semibold truncate"
                  style={{ color: "var(--tokens--text-primary)" }}
                >
                  {blueprint.client}: {blueprint.title}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => goRelative(-1)}
                  aria-label="Previous blueprint"
                  className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft size={16} weight="regular" />
                </button>
                <button
                  type="button"
                  onClick={() => goRelative(1)}
                  aria-label="Next blueprint"
                  className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight size={16} weight="regular" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close blueprint dossier"
                  className="rail-icon-btn btn-tactile w-9 h-9 rounded-full border flex items-center justify-center ml-1 cursor-pointer"
                >
                  <X size={16} weight="bold" />
                </button>
              </div>
            </div>

            {/* Body: Architecture Diagram + High-Contrast Light Proof Dossier */}
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
              <div
                className="lg:col-span-7 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: "var(--tokens--surface)",
                  borderColor: "var(--tokens--border)",
                }}
              >
                <div
                  className="relative aspect-[16/11] w-full overflow-hidden bg-white border"
                  style={{ borderColor: "var(--tokens--border)" }}
                >
                  <Image
                    src={blueprint.imageUrl}
                    alt={blueprint.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 92vw, 600px"
                    className="object-contain p-3"
                  />
                </div>

                {/* Governed Flow Strip */}
                <div>
                  <span
                    className="block font-mono-meta text-[10.5px] font-bold uppercase tracking-[0.14em] mb-2"
                    style={{ color: "var(--tokens--primary)" }}
                  >
                    Governed Operating Sequence
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {blueprint.governedFlow.map((step, i) => (
                      <span
                        key={step}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 border text-[12px] font-medium"
                        style={{
                          backgroundColor: "var(--tokens--surface-alt)",
                          borderColor: "var(--tokens--border)",
                          color: "var(--tokens--text-primary)",
                        }}
                      >
                        <span
                          className="font-mono-meta text-[10.5px] font-bold"
                          style={{ color: "var(--tokens--primary)" }}
                        >
                          0{i + 1}
                        </span>
                        {step}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5"
                style={{ backgroundColor: "var(--tokens--surface-alt)" }}
              >
                <div className="space-y-4">
                  <div>
                    <span
                      className="block font-mono-meta text-[10.5px] font-bold uppercase tracking-[0.16em]"
                      style={{ color: "var(--tokens--primary)" }}
                    >
                      Operating Bottleneck
                    </span>
                    <p
                      className="mt-1.5 mb-0 text-[14px] leading-relaxed"
                      style={{ color: "var(--tokens--text-secondary)" }}
                    >
                      {blueprint.problem}
                    </p>
                  </div>

                  <div className="pt-3 border-t" style={{ borderColor: "var(--tokens--border)" }}>
                    <span
                      className="block font-mono-meta text-[10.5px] font-bold uppercase tracking-[0.16em]"
                      style={{ color: "var(--tokens--primary)" }}
                    >
                      Measured Evidence
                    </span>
                    <p
                      className="mt-1.5 mb-0 text-[14px] leading-relaxed"
                      style={{ color: "var(--tokens--text-primary)" }}
                    >
                      {blueprint.evidence}
                    </p>
                  </div>

                  <div
                    className="p-3.5 border"
                    style={{
                      borderColor: "var(--tokens--border)",
                      backgroundColor: "var(--tokens--surface)",
                    }}
                  >
                    <span
                      className="inline-flex items-center gap-1.5 font-mono-meta text-[10.5px] font-bold uppercase tracking-[0.14em]"
                      style={{ color: "var(--tokens--primary)" }}
                    >
                      <ShieldCheck size={14} weight="bold" aria-hidden="true" />
                      Scope &amp; Evidence Boundary
                    </span>
                    <p
                      className="mt-1.5 mb-0 text-[12.5px] leading-relaxed"
                      style={{ color: "var(--tokens--text-secondary)" }}
                    >
                      {blueprint.scopeLimit}
                    </p>
                  </div>
                </div>

                <div
                  className="pt-4 border-t flex flex-col gap-3"
                  style={{ borderColor: "var(--tokens--border)" }}
                >
                  <div
                    className="font-mono-meta text-[11px] uppercase tracking-[0.1em]"
                    style={{ color: "var(--tokens--text-tertiary)" }}
                  >
                    {blueprint.deliverables}
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    {blueprint.ctaUrl.startsWith("#") ? (
                      <a
                        href={blueprint.ctaUrl}
                        onClick={onClose}
                        className="btn-tactile inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#2b7fff] hover:bg-[#1c6ce8] text-white text-[13px] font-semibold no-underline"
                      >
                        <span>{blueprint.ctaLabel}</span>
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={blueprint.ctaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-tactile inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#2b7fff] hover:bg-[#1c6ce8] text-white text-[13px] font-semibold no-underline"
                      >
                        <span>{blueprint.ctaLabel}</span>
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                      </a>
                    )}
                    <span
                      className="font-mono-meta text-[11px]"
                      style={{ color: "var(--tokens--text-tertiary)" }}
                    >
                      {currentIdx + 1} / {BLUEPRINTS.length} · ← / →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
