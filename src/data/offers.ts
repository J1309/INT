export type OfferDeckId = "skill-97" | "chatgpt-business" | "build-with-you" | "folderdesk";

export interface StickyOfferItem {
  id: OfferDeckId;
  title: string;
  priceBadge: string;
  cadence: string;
  detail: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaUrl: string;
  scopeKey: "skill-97" | "start" | "grow" | "run" | "build-with-you" | "folderdesk";
}

export interface EvidenceCardItem {
  id: string;
  quote: string;
  label: string;
  sublabel: string;
  thumb: string;
  thumbAlt: string;
}

/**
 * 4 simplified flagship offers in the obsidian-navy sticky architectural deck.
 * Secondary items (Workshops, Fractional CAIO, Jobs) stay cleanly in drawers/footer.
 */
export const STICKY_OFFERS: StickyOfferItem[] = [
  {
    id: "skill-97",
    title: "Custom Skill",
    priceBadge: "AED 97 Promo (97/97) / Regular AED 597 / 30-Day Refund",
    cadence: "Delivered in hours",
    detail:
      "Send one repeated business job by WhatsApp message or voice note. We build a portable SKILL.md agent capability and email it back within hours, 24/7.",
    bullets: [
      "Portable SKILL.md format (not locked to one chat interface)",
      "Ideal first jobs: client follow-up, proposal draft, management brief",
      "Full 30-day any-reason money-back guarantee after delivery",
    ],
    image: "/images/implementai/hero-operating-layer.webp",
    imageAlt: "Custom ChatGPT Skill operating layer architecture diagram",
    ctaLabel: "Order AED 97 Skill",
    ctaUrl: "https://implementai.ae/custom-chatgpt-skill",
    scopeKey: "skill-97",
  },
  {
    id: "chatgpt-business",
    title: "ChatGPT Business Setup",
    priceBadge: "START AED 3,500 / GROW AED 7,500 / RUN AED 15,000 One-Time",
    cadence: "Fixed-scope build",
    detail:
      "Configure ChatGPT around your approved company context, live tools, custom Skills, permissions, and human approvals, tested on real work before handover.",
    bullets: [
      "START: up to 3 connections, 3 workflows, 2 Skills, 3 acceptance tests",
      "GROW: up to 6 connections, 6 workflows, 5 Skills, team training",
      "RUN: up to 10 connections, 10 workflows, 8 Skills, 60-day roadmap",
    ],
    image: "/images/implementai/operating-architecture.webp",
    imageAlt: "Governed ChatGPT Business implementation architecture",
    ctaLabel: "Model ROI & Scope",
    ctaUrl: "#roi",
    scopeKey: "grow",
  },
  {
    id: "build-with-you",
    title: "AI Build With You",
    priceBadge: "AED 3,700 / Month / Done-With-You Concierge",
    cadence: "Monthly cadence",
    detail:
      "Audit, optimize, then automate with David every month. Built for founders who want steady operational leverage without hiring an internal AI team.",
    bullets: [
      "Two 45-minute live Google Meet working sessions per month with David",
      "Direct async WhatsApp access between sessions (voice notes, docs, screens)",
      "Private Notion hub tracking backlog, transcripts, and live Skill inventory",
    ],
    image: "/images/implementai/meeting-to-action.webp",
    imageAlt: "AI Build With You collaborative execution workflow",
    ctaLabel: "Book Free 30-Min Session",
    ctaUrl: "https://bookings.implementai.ae/david",
    scopeKey: "build-with-you",
  },
  {
    id: "folderdesk",
    title: "FolderDesk AI OS",
    priceBadge: "MAP -> ROUTE -> LOAD -> ACT -> WRITE -> VERIFY",
    cadence: "Deeper operating layer",
    detail:
      "When operations span tasks, teams, and weeks, FolderDesk unites persistent AI roles, GitHub canon, and live CRM/file systems so AI never starts from zero.",
    bullets: [
      "Benchmarked 80.4% faster routing (92s / 20 tool calls -> 18s / 5 calls)",
      "Powers 13 active AI roles and 124+ authored Skills across two businesses",
      "Anti-overbuy principle: adopt only once single workflows prove their place",
    ],
    image: "/images/implementai/folderdesk-light.webp",
    imageAlt: "FolderDesk organised business AI operations workspace",
    ctaLabel: "Book Live FolderDesk Demo",
    ctaUrl: "https://bookings.implementai.ae/david",
    scopeKey: "folderdesk",
  },
];

/**
 * 8 Proof, Team & Governance cards under the repeating iMPLEMENTAi.ae wordmark.
 * Transparent first-party evidence + real identifiable operators (zero fake testimonials).
 */
export const EVIDENCE_CARDS: EvidenceCardItem[] = [
  {
    id: "david-potgieter",
    quote:
      "17 years in the UAE, 20+ years in hands-on tech, 10,000+ interviews, and 124+ authored AI Skills. Built from running real recruitment and advisory operations, not slideware.",
    label: "David Potgieter",
    sublabel: "Founder & AI Solutions Architect",
    thumb: "/images/implementai/team-david.webp",
    thumbAlt: "Portrait of David Potgieter, founder of iMPLEMENTAi.ae",
  },
  {
    id: "jan-de-wachter",
    quote:
      "AI tools fail when organisations ignore people change. We design named internal ownership, team governance, and adoption habits so capability actually sticks across the business.",
    label: "Jan de Wachter",
    sublabel: "Organisational & People Transformation",
    thumb: "/images/implementai/team-jan.webp",
    thumbAlt: "Portrait of Jan de Wachter, organisational transformation lead",
  },
  {
    id: "dann-mangahas",
    quote:
      "From repeatable Skill packages to connected API workflows and acceptance testing, every automation ships documented, portable, and ready for real daily team volume.",
    label: "Dann Gabriel Mangahas",
    sublabel: "AI & Automation Delivery",
    thumb: "/images/implementai/team-dann.webp",
    thumbAlt: "Portrait of Dann Gabriel Mangahas, AI and automation support",
  },
  {
    id: "proof-sourcing",
    quote:
      "First-party Talent Bridge batch: sourcing capacity rose from ~80 to 119 active candidates (+49%) after QC across 21 recruitment stages, with recruiters keeping final approval.",
    label: "CASE-001 · +49% Pool",
    sublabel: "Talent Bridge Operating Evidence",
    thumb: "/images/implementai/candidate-submission.webp",
    thumbAlt: "Talent Bridge governed candidate submission diagram",
  },
  {
    id: "proof-inhouse",
    quote:
      "First-party iMPLEMENTAi build: strategy, brand, copy, code, 68-page SEO/GEO audit, and 33 active pages built in-house across a AED 21K-103K Dubai market-equivalent scope.",
    label: "CASE-002 · In-House",
    sublabel: "AED 21K-103K Equivalent Scope",
    thumb: "/images/implementai/operating-architecture.webp",
    thumbAlt: "In-house implemented ChatGPT operating architecture",
  },
  {
    id: "proof-folderdesk",
    quote:
      "FolderDesk benchmark (27 Aug-4 Sep 2026): targeted routing and status tasks dropped from 92 seconds and 20 tool calls down to 18 seconds and 5 tool calls (80.4% faster).",
    label: "80.4% Faster Routing",
    sublabel: "FolderDesk Benchmark Proof",
    thumb: "/images/implementai/folderdesk-light.webp",
    thumbAlt: "FolderDesk light operating workspace diagram",
  },
  {
    id: "proof-governance",
    quote:
      "Keep the CRM, accounting, and file systems that already own the truth. Sensitive financial, legal, and client-facing actions stay behind explicit human review and approval.",
    label: "Human-In-The-Loop",
    sublabel: "Permissions & Approval Control",
    thumb: "/images/implementai/ordinary-vs-implemented.webp",
    thumbAlt: "Ordinary versus implemented business ChatGPT governance diagram",
  },
  {
    id: "proof-transparency",
    quote:
      "OpenAI provides your subscription separately. We test every build against real business inputs and agreed acceptance criteria before handover, with zero lock-in.",
    label: "Proof Before Promises",
    sublabel: "Acceptance-Tested Handover",
    thumb: "/images/implementai/proposal-workflow.webp",
    thumbAlt: "Governed proposal workflow diagram",
  },
];
