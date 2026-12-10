export type BlueprintTag =
  | "all"
  | "case-study"
  | "workflow"
  | "architecture"
  | "folderdesk"
  | "industries";

export interface BlueprintItem {
  id: string;
  code: string;
  client: string;
  title: string;
  categoryLabel: string;
  metricBadge: string;
  tags: Exclude<BlueprintTag, "all">[];
  imageUrl: string;
  imageAlt: string;
  summary: string;
  problem: string;
  governedFlow: string[];
  evidence: string;
  scopeLimit: string;
  deliverables: string;
  featured: boolean;
  ctaLabel: string;
  ctaUrl: string;
}

export interface WorkflowPattern {
  number: string;
  title: string;
  detail: string;
  tag: Exclude<BlueprintTag, "all">;
}

export interface UaeIndustryGuide {
  id: string;
  name: string;
  jobs: string;
  url: string;
  hasPdf?: boolean;
}

export const BLUEPRINTS: BlueprintItem[] = [
  {
    id: "case-001-talent-bridge",
    code: "CASE-001",
    client: "Talent Bridge Dubai",
    title: "Governed Recruitment Sourcing & Submission",
    categoryLabel: "First-Party Case",
    metricBadge: "+49% Active Pool",
    tags: ["case-study", "workflow"],
    imageUrl: "/images/implementai/candidate-submission.webp",
    imageAlt: "Candidate submission governed workflow diagram for Dubai recruitment",
    summary:
      "AI-supported operating capability across 21 recruitment stages, keeping recruiters in full review and client-submission control.",
    problem:
      "Recruiters repeat screening, enrichment, CV formatting, and submission briefs across dozens of live UAE vacancies while needing strict ATS accuracy.",
    governedFlow: [
      "Vacancy Brief & Role Context",
      "Sourcing & Enrichment",
      "Quality Control Checks",
      "Recruiter Approval Gate",
      "Controlled Client Submission",
    ],
    evidence:
      "Measured batch grew from ~80 to 119 active candidates (+49%) after QC; 100+ UAE vacancy signals reviewed, 12 deeply enriched, 10 qualified, 16+ controlled outreach emails. Capacity model covers workload equal to 2 recruiters (AED 50k-90k/mo payroll-equivalent capacity).",
    scopeLimit:
      "First-party related business (Talent Bridge HR Consultancy, snapshot 19 Sep 2026). Payroll-equivalent figure is a capacity model, not audited cash savings.",
    deliverables: "21-Stage Workflow / ATS Authority Kept / Recruiter Approval Gates",
    featured: true,
    ctaLabel: "Book Recruitment Scope Call",
    ctaUrl: "https://bookings.implementai.ae/david",
  },
  {
    id: "case-002-implementai-build",
    code: "CASE-002",
    client: "iMPLEMENTAi.ae",
    title: "Website, Brand Identity & SEO Built In-House",
    categoryLabel: "First-Party Case",
    metricBadge: "AED 21K-103K Scope",
    tags: ["case-study", "architecture"],
    imageUrl: "/images/implementai/operating-architecture.webp",
    imageAlt: "ChatGPT Business operating architecture connecting context, skills, and governance",
    summary:
      "Strategy, visual identity, copy, code, SEO/GEO audit, and multi-viewport QA shipped through our own implemented AI environment.",
    problem:
      "SMEs routinely pay external agencies AED 21K-103K in Dubai for disconnected brand, site, and search deliverables that stall on every content update.",
    governedFlow: [
      "Approved Brand Context",
      "Structured Copy & SEO Rules",
      "Reusable Build Skills",
      "68-Page SEO/GEO Audit",
      "15-Viewport QA Sign-Off",
    ],
    evidence:
      "Published Dubai market-equivalent scope of AED 21,000 to AED 103,000 produced internally; founder cancelled a commissioned logo invoice after approving the in-house identity; 33 active pages verified across 202 commits.",
    scopeLimit:
      "First-party operating case (snapshot 19 Sep 2026). Market-equivalent value reflects published Dubai agency ranges rather than cash invoiced to third parties.",
    deliverables: "Operating Context / 124+ Reusable Skills / Acceptance QA Suite",
    featured: true,
    ctaLabel: "Discuss ChatGPT Business Setup",
    ctaUrl: "https://bookings.implementai.ae/david",
  },
  {
    id: "blueprint-meeting-action",
    code: "WORKFLOW-02",
    client: "Operations Core",
    title: "Meeting to Accountable Action",
    categoryLabel: "Workflow Blueprint",
    metricBadge: "Zero Lost Follow-Ups",
    tags: ["workflow"],
    imageUrl: "/images/implementai/meeting-to-action.webp",
    imageAlt: "Meeting to accountable action workflow transforming transcripts into tracked owners",
    summary:
      "Convert leadership and client calls into structured decisions, named owners, due dates, and follow-up drafts governed by your rules.",
    problem:
      "Teams leave calls with generic AI summaries that miss internal terminology, drop owner accountability, and never convert into tracked follow-ups.",
    governedFlow: [
      "Meeting Notes / Transcript",
      "Decision Extraction",
      "Named Owner Mapping",
      "Risk & Blocker Flags",
      "Human-Approved Follow-Up",
    ],
    evidence:
      "Included as a core acceptance-tested workflow across START, GROW, and RUN implementations, using your real client and internal meeting inputs.",
    scopeLimit:
      "External client messages and task system writes stay behind explicit human review until your team approves direct automation.",
    deliverables: "Custom SKILL.md / Action Register Schema / Acceptance Test Pack",
    featured: true,
    ctaLabel: "Build This As AED 97 Skill",
    ctaUrl: "https://implementai.ae/custom-chatgpt-skill",
  },
  {
    id: "blueprint-proposal-quote",
    code: "WORKFLOW-03",
    client: "Commercial Sales",
    title: "Governed Proposal & Quotation Flow",
    categoryLabel: "Workflow Blueprint",
    metricBadge: "Rate-Card Locked",
    tags: ["workflow"],
    imageUrl: "/images/implementai/proposal-workflow.webp",
    imageAlt: "Governed proposal and quotation workflow using approved company rate cards",
    summary:
      "Turn raw client enquiries and WhatsApp briefs into accurate, margin-safe proposals anchored to your approved templates and rate cards.",
    problem:
      "Founders and sales managers spend hours drafting repetitive proposals from old decks, risking outdated pricing, missing terms, or slow response times.",
    governedFlow: [
      "Client Enquiry / Brief",
      "Scope & Margin Check",
      "Approved Rate-Card Rules",
      "Governed Proposal Draft",
      "Manager Sign-Off & Send",
    ],
    evidence:
      "Directly powers rapid multilingual quoting across Dubai events, cargo/logistics, training centres, and corporate services teams.",
    scopeLimit:
      "Pricing authority remains inside your approved rate card and sign-off policy; ChatGPT never quotes unapproved discounts autonomously.",
    deliverables: "Rate-Card Context / Proposal Skill / Multilingual Follow-Up Pack",
    featured: true,
    ctaLabel: "Scope Proposal Automation",
    ctaUrl: "https://bookings.implementai.ae/david",
  },
  {
    id: "architecture-gap-8-layer",
    code: "SYSTEM-08",
    client: "Operating Architecture",
    title: "Ordinary ChatGPT vs. Implemented AI",
    categoryLabel: "8-Layer Model",
    metricBadge: "8 Governed Layers",
    tags: ["architecture"],
    imageUrl: "/images/implementai/ordinary-vs-implemented.webp",
    imageAlt: "Comparison diagram between isolated generic ChatGPT usage and implemented business AI",
    summary:
      "Why buying seats alone stalls, and how structuring Context, Connections, Skills, Workflows, Permissions, Approvals, Testing, and Ownership fixes it.",
    problem:
      "Teams buy ChatGPT seats, prompt from scratch individually, leak inconsistent messaging, and abandon the tool after two weeks of manual rework.",
    governedFlow: [
      "01-02 Context & Connections",
      "03-04 Reusable Skills & Workflows",
      "05-06 Permissions & Approvals",
      "07 Real-Input Acceptance Tests",
      "08 Named Internal Owner",
    ],
    evidence:
      "Every START (AED 3,500), GROW (AED 7,500), and RUN (AED 15,000) build passes agreed real-process acceptance tests before team handover.",
    scopeLimit:
      "OpenAI product subscriptions are paid directly to OpenAI (separate from iMPLEMENTAi implementation services). Existing CRMs and accounting systems stay authoritative.",
    deliverables: "8-Layer Setup / Team Handover / 14-30 Day Review Window",
    featured: true,
    ctaLabel: "Compare START / GROW / RUN",
    ctaUrl: "#offers",
  },
  {
    id: "case-003-folderdesk-os",
    code: "FOLDERDESK",
    client: "Multi-Business AI OS",
    title: "Durable Memory & Multi-Agent Continuity",
    categoryLabel: "FolderDesk OS",
    metricBadge: "80.4% Faster Routing",
    tags: ["folderdesk", "case-study", "architecture"],
    imageUrl: "/images/implementai/folderdesk-architecture.webp",
    imageAlt: "FolderDesk AI business operating system architecture connecting human teams, CRM, and agents",
    summary:
      "When work spans tasks, teams, and weeks, FolderDesk keeps context, reusable methods, and operating history together so AI never restarts from zero.",
    problem:
      "Chat threads bury institutional memory. Every new prompt forces teams to re-upload files, re-explain decisions, and redo context assembly.",
    governedFlow: [
      "MAP Operating Workspace",
      "ROUTE Specialist Role",
      "LOAD Selective Context",
      "ACT via Connected Tools",
      "WRITE & VERIFY Canon",
    ],
    evidence:
      "Benchmarked routing/status task class dropped from 92s / 20 tool calls to 18s / 5 tool calls (80.4% faster turnaround, 75% fewer tool calls). Runs 13 active organisational AI roles and 124+ authored Skills across two businesses.",
    scopeLimit:
      "Anti-overbuy rule: most SMEs should start with a single AED 97 Skill or ChatGPT Business Setup first, adopting FolderDesk only when cross-task continuity is the real bottleneck.",
    deliverables: "Work/Knowledge/Skills Estate / GitHub Canon / Live CRM & API Layer",
    featured: true,
    ctaLabel: "Book Live FolderDesk Demo",
    ctaUrl: "https://bookings.implementai.ae/david",
  },
];

export const FEATURED_BLUEPRINTS = BLUEPRINTS.filter((item) => item.featured);

export const ARCHIVE_FILTERS: { id: BlueprintTag; label: string }[] = [
  { id: "all", label: "All Views" },
  { id: "case-study", label: "First-Party Proof" },
  { id: "workflow", label: "Workflows (10)" },
  { id: "architecture", label: "Architecture" },
  { id: "industries", label: "UAE Industries (11)" },
];

export const WORKFLOW_PATTERNS: WorkflowPattern[] = [
  {
    number: "01",
    title: "Company Context",
    detail: "Anchor every draft to approved knowledge, terminology, rate cards, and operating rules.",
    tag: "architecture",
  },
  {
    number: "02",
    title: "Meeting -> Action",
    detail: "Turn conversations into clear decisions, named owners, due dates, and tracked follow-ups.",
    tag: "workflow",
  },
  {
    number: "03",
    title: "Proposal -> Approval",
    detail: "Draft margin-safe proposals and quotations governed by real pricing rules and sign-off.",
    tag: "workflow",
  },
  {
    number: "04",
    title: "Recruitment Workflow",
    detail: "Prepare candidate submissions, enrichments, and outreach with recruiter review gates.",
    tag: "workflow",
  },
  {
    number: "05",
    title: "Cargo & Logistics",
    detail: "Quote from rate cards, answer tracking updates, and prep shipping docs in client languages.",
    tag: "industries",
  },
  {
    number: "06",
    title: "Events & Exhibitions",
    detail: "Turn client briefs into proposals and brief crews in Hindi, Urdu, Tagalog, or Arabic.",
    tag: "industries",
  },
  {
    number: "07",
    title: "Sports Organisations",
    detail: "Tailor sponsor proposals, ROI packs, and multilingual updates for academies and motorsport.",
    tag: "industries",
  },
  {
    number: "08",
    title: "Training Centres",
    detail: "Draft accurate course enquiry replies and corporate proposals from approved catalogues.",
    tag: "industries",
  },
  {
    number: "09",
    title: "Management Brief",
    detail: "Convert raw operating signals into concise executive briefs: Signals, Risks, and Actions.",
    tag: "workflow",
  },
  {
    number: "10",
    title: "Human Control",
    detail: "Keep user permissions, source-system authority, human approvals, and acceptance tests explicit.",
    tag: "architecture",
  },
];

export const UAE_INDUSTRIES: UaeIndustryGuide[] = [
  {
    id: "events",
    name: "Events & Exhibitions",
    jobs: "Client brief proposals, supplier quote comparisons, multilingual crew briefings, run-of-show.",
    url: "https://implementai.ae/ai-for-event-management-dubai",
    hasPdf: true,
  },
  {
    id: "sports",
    name: "Sports & Motorsport",
    jobs: "Sponsor proposals & ROI packs, academy intake, English/Arabic/French/Portuguese comms.",
    url: "https://implementai.ae/ai-for-sports-organisations-dubai",
    hasPdf: true,
  },
  {
    id: "logistics",
    name: "Logistics & Cargo",
    jobs: "Multilingual WhatsApp rate-card quotes, tracking replies, packing lists, restricted-item checks.",
    url: "https://implementai.ae/ai-for-logistics-cargo-dubai",
    hasPdf: true,
  },
  {
    id: "recruitment",
    name: "Recruitment & Staffing",
    jobs: "Flagship Talent Bridge vertical: 21 recruitment stages, governed candidate submissions.",
    url: "https://implementai.ae/chatgpt-recruitment",
  },
  {
    id: "real-estate",
    name: "Real Estate Brokerages",
    jobs: "Listings, multilingual buyer replies (Arabic/Russian/Chinese/Hindi), lead qualification.",
    url: "https://implementai.ae/ai-for-real-estate-dubai",
  },
  {
    id: "hospitality",
    name: "Hospitality & Hotels",
    jobs: "Guest review responses, multilingual concierge replies, banqueting proposals, SOP training.",
    url: "https://implementai.ae/ai-for-hospitality-dubai",
  },
  {
    id: "clinics",
    name: "Medical & Aesthetic Clinics",
    jobs: "Front-desk replies, reminders, insurance pre-approval drafts (never clinical advice).",
    url: "https://implementai.ae/ai-for-clinics-dubai",
  },
  {
    id: "accounting",
    name: "Accounting & Tax Firms",
    jobs: "UAE VAT and corporate tax document chasing, receipt drafts, advisory letters, onboarding.",
    url: "https://implementai.ae/ai-for-accounting-firms-dubai",
  },
  {
    id: "legal",
    name: "Law Firms & Consultancies",
    jobs: "Precedent first drafts, Arabic-English working drafts, intake, contract and case summaries.",
    url: "https://implementai.ae/ai-for-law-firms-dubai",
  },
  {
    id: "business-setup",
    name: "Business Setup & PRO",
    jobs: "Free-zone setup quotes, document checklists, PRO renewal reminders, licence and visa updates.",
    url: "https://implementai.ae/ai-for-business-setup-dubai",
  },
  {
    id: "training",
    name: "Training Centres",
    jobs: "Catalogue-locked course replies, corporate proposals, learner reminders, multilingual support.",
    url: "https://implementai.ae/ai-for-training-centres-dubai",
    hasPdf: true,
  },
];
