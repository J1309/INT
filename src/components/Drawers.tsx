"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GraduationCap, LinkedinLogo, X } from "@phosphor-icons/react";
import {
  ARCHIVE_FILTERS,
  BLUEPRINTS,
  UAE_INDUSTRIES,
  WORKFLOW_PATTERNS,
  type BlueprintItem,
  type BlueprintTag,
} from "@/data/blueprints";
import {
  CONTACT_CHANNELS,
  FREE_COURSE_INFO,
  IMPLEMENTAI_FAQS,
  OPENAI_UAE_PRICING,
  TEAM_MEMBERS,
} from "@/data/company";

export type DrawerKind = "archive" | "faq" | "team" | null;

interface DrawersProps {
  activeDrawer: DrawerKind;
  onClose: () => void;
  onInspectBlueprint: (item: BlueprintItem) => void;
}

function DrawerShell({
  open,
  title,
  subtitle,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  subtitle: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex justify-end"
          style={{
            backgroundColor: "rgba(5, 9, 20, 0.72)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { transform: "translateX(100%)" }}
            animate={prefersReduced ? { opacity: 1 } : { transform: "translateX(0%)" }}
            exit={prefersReduced ? { opacity: 0 } : { transform: "translateX(100%)" }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] h-full border-l flex flex-col overflow-hidden"
            style={{
              backgroundColor: "var(--bg)",
              borderColor: "var(--border-strong)",
            }}
          >
            <div
              className="px-6 sm:px-8 py-5 border-b flex items-start justify-between gap-4 shrink-0"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <h2
                  className="m-0 text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em]"
                  style={{ color: "var(--fg-strong)" }}
                >
                  {title}
                </h2>
                <p className="mt-1 mb-0 text-[14px]" style={{ color: "var(--fg-muted)" }}>
                  {subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="btn-tactile w-10 h-10 rounded-full border flex items-center justify-center shrink-0 cursor-pointer"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--surface)",
                  color: "var(--fg-strong)",
                }}
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Drawers({ activeDrawer, onClose, onInspectBlueprint }: DrawersProps) {
  const [filter, setFilter] = useState<BlueprintTag>("all");

  const filteredBlueprints =
    filter === "all"
      ? BLUEPRINTS
      : BLUEPRINTS.filter((item) => item.tags.includes(filter));

  return (
    <>
      {/* 1. Complete Blueprints, 10 Workflows & 11 UAE Industries Library */}
      <DrawerShell
        open={activeDrawer === "archive"}
        title="Workflows, Proof & UAE Industries"
        subtitle="Inspect all 6 architecture blueprints, 10 repeatable business workflows, and 11 Dubai/UAE vertical playbooks."
        onClose={onClose}
      >
        <div
          className="flex flex-wrap gap-2 pb-5 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          {ARCHIVE_FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className="btn-tactile px-3.5 h-8 rounded-full border text-[12px] font-semibold cursor-pointer"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--accent)" : "transparent",
                  color: active ? "var(--accent-fg)" : "var(--fg-muted)",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Blueprint Cards */}
        {filter !== "industries" && (
          <div className="mt-6">
            <p
              className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.14em] mb-4"
              style={{ color: "var(--accent)" }}
            >
              Architecture Dossiers &amp; First-Party Cases
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filteredBlueprints.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onInspectBlueprint(item);
                  }}
                  className="group text-left flex flex-col border p-3.5 cursor-pointer transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-white border border-[#d5dce8]">
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 92vw, 320px"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span
                      className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.1em]"
                      style={{ color: "var(--accent)" }}
                    >
                      {item.code}
                    </span>
                    <span
                      className="font-mono-meta text-[11px] font-semibold"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {item.metricBadge}
                    </span>
                  </div>
                  <p
                    className="mt-1 mb-0 text-[15px] font-semibold leading-snug"
                    style={{ color: "var(--fg-strong)" }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="mt-1 mb-0 text-[13px] line-clamp-2"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {item.summary}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 10 Repeatable Workflows */}
        {(filter === "all" || filter === "workflow") && (
          <div className="mt-8 pt-6 border-t" style={{ borderColor: "var(--border)" }}>
            <p
              className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.14em] mb-4"
              style={{ color: "var(--accent)" }}
            >
              10 Core Repeatable Workflows
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WORKFLOW_PATTERNS.map((wf) => (
                <div
                  key={wf.number}
                  className="p-3.5 border"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-mono-meta text-[11px] font-bold"
                      style={{ color: "var(--accent)" }}
                    >
                      {wf.number}
                    </span>
                    <h3
                      className="m-0 text-[14.5px] font-semibold"
                      style={{ color: "var(--fg-strong)" }}
                    >
                      {wf.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 mb-0 text-[13px]" style={{ color: "var(--fg-muted)" }}>
                    {wf.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 11 UAE Industries */}
        {(filter === "all" || filter === "industries") && (
          <div className="mt-8 pt-6 border-t" style={{ borderColor: "var(--border)" }}>
            <p
              className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.14em] mb-4"
              style={{ color: "var(--accent)" }}
            >
              11 Dubai &amp; UAE Industry Playbooks
            </p>
            <div className="space-y-2.5">
              {UAE_INDUSTRIES.map((ind) => (
                <a
                  key={ind.id}
                  href={ind.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start justify-between gap-4 p-3.5 border no-underline transition-colors hover:border-[#2b7fff]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[14.5px] font-semibold"
                        style={{ color: "var(--fg-strong)" }}
                      >
                        {ind.name}
                      </span>
                      {ind.hasPdf && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase bg-[#2b7fff] text-white">
                          PDF Guide
                        </span>
                      )}
                    </div>
                    <p className="mt-1 mb-0 text-[13px]" style={{ color: "var(--fg-muted)" }}>
                      {ind.jobs}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    className="shrink-0 mt-0.5"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </DrawerShell>

      {/* 2. Governance, OpenAI Pricing Transparency & 9 Verbatim FAQs */}
      <DrawerShell
        open={activeDrawer === "faq"}
        title="Governance, Pricing & FAQ"
        subtitle="How iMPLEMENTAi separates OpenAI seats from implementation, enforces human control, and tests before handover."
        onClose={onClose}
      >
        {/* Governance Boundary Box */}
        <div
          className="border p-5 mb-6"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--bg-elevated)",
          }}
        >
          <p
            className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.16em] m-0"
            style={{ color: "var(--accent)" }}
          >
            Proof Before Promises · Operating Discipline
          </p>
          <p className="mt-2 mb-0 text-[14.5px] leading-relaxed" style={{ color: "var(--fg)" }}>
            OpenAI provides the ChatGPT product and subscription directly. iMPLEMENTAi is an
            independent implementation service operated by {CONTACT_CHANNELS.legalEntity}. Existing
            CRM, accounting, and file systems stay authoritative, and financial, legal, or
            client-facing outputs remain behind explicit human review.
          </p>
        </div>

        {/* OpenAI UAE Reference Table */}
        <div className="mb-8">
          <p
            className="font-mono-meta text-[11px] font-bold uppercase tracking-[0.14em] mb-3"
            style={{ color: "var(--accent)" }}
          >
            OpenAI UAE Subscription Reference (Paid Separately to OpenAI)
          </p>
          <div className="border divide-y" style={{ borderColor: "var(--border)" }}>
            {OPENAI_UAE_PRICING.map((row) => (
              <div
                key={row.plan}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                style={{ borderColor: "var(--border)" }}
              >
                <div>
                  <span className="text-[14px] font-semibold" style={{ color: "var(--fg-strong)" }}>
                    ChatGPT {row.plan}
                  </span>
                  <span className="block text-[12.5px]" style={{ color: "var(--fg-muted)" }}>
                    {row.notes}
                  </span>
                </div>
                <span
                  className="font-mono-meta text-[13px] font-bold shrink-0"
                  style={{ color: "var(--accent)" }}
                >
                  {row.uaePrice}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* All 9 Verbatim FAQs */}
        <div className="space-y-6">
          {IMPLEMENTAI_FAQS.map((item) => (
            <div
              key={item.question}
              className="pb-5 border-b last:border-b-0"
              style={{ borderColor: "var(--border)" }}
            >
              <h3 className="m-0 text-[16px] font-semibold" style={{ color: "var(--fg-strong)" }}>
                {item.question}
              </h3>
              <p className="mt-2 mb-0 text-[14px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </DrawerShell>

      {/* 3. Team, Founder Credentials & Free 17-Module Agentic AI Course */}
      <DrawerShell
        open={activeDrawer === "team"}
        title="People Behind iMPLEMENTAi & Free Course"
        subtitle="AI capability backed by identifiable operators in Dubai, plus our ungated 17-module Agentic AI curriculum."
        onClose={onClose}
      >
        <div className="space-y-4">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="p-5 border flex flex-col sm:flex-row gap-4 items-start"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#0a1022]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  unoptimized
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="m-0 text-[17px] font-semibold" style={{ color: "var(--fg-strong)" }}>
                    {member.name}
                  </h3>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-semibold no-underline"
                    style={{ color: "var(--accent)" }}
                  >
                    <LinkedinLogo size={15} weight="fill" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
                <p
                  className="mt-0.5 mb-0 text-[13px] font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  {member.role}
                </p>
                <p
                  className="mt-1 mb-0 font-mono-meta text-[11.5px]"
                  style={{ color: "var(--fg-faint)" }}
                >
                  {member.focus}
                </p>
                <p className="mt-2 mb-0 text-[13.5px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Free Public Agentic AI Course (Light High-Contrast Card, Zero Dark Blue) */}
        <div
          className="mt-8 p-6 border"
          style={{
            backgroundColor: "var(--tokens--surface)",
            borderColor: "var(--tokens--border-strong)",
          }}
        >
          <div
            className="flex items-center gap-2 font-mono-meta text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{ color: "var(--tokens--primary)" }}
          >
            <GraduationCap size={16} weight="bold" aria-hidden="true" />
            <span>Free Public Curriculum · Ungated</span>
          </div>
          <h3
            className="mt-2 mb-1 text-[20px] font-semibold"
            style={{ color: "var(--tokens--text-primary)" }}
          >
            {FREE_COURSE_INFO.title}
          </h3>
          <p className="m-0 text-[13.5px]" style={{ color: "var(--tokens--text-secondary)" }}>
            {FREE_COURSE_INFO.subtitle} ({FREE_COURSE_INFO.stats}).
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {FREE_COURSE_INFO.stages.map((stage) => (
              <div
                key={stage}
                className="px-3 py-2 border text-[12.5px] font-medium"
                style={{
                  borderColor: "var(--tokens--border)",
                  backgroundColor: "var(--tokens--surface-alt)",
                  color: "var(--tokens--text-primary)",
                }}
              >
                {stage}
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={FREE_COURSE_INFO.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-[#2b7fff] hover:bg-[#1c6ce8] text-white text-[12.5px] font-semibold no-underline"
            >
              <span>Open GitHub Curriculum</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_CHANNELS.workshopsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[12.5px] font-semibold underline underline-offset-4"
              style={{ color: "var(--tokens--primary)" }}
            >
              Executive Workshops
            </a>
            <a
              href={CONTACT_CHANNELS.fractionalCaioUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[12.5px] font-semibold underline underline-offset-4"
              style={{ color: "var(--tokens--primary)" }}
            >
              Fractional CAIO
            </a>
            <a
              href={CONTACT_CHANNELS.jobsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[12.5px] font-semibold underline underline-offset-4"
              style={{ color: "var(--tokens--primary)" }}
            >
              Dubai AI Careers
            </a>
          </div>
        </div>
      </DrawerShell>
    </>
  );
}
