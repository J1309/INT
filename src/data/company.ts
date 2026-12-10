export interface ProofMetric {
  id: string;
  target: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  bio: string;
  image: string;
  linkedin: string;
}

export interface OpenAiTier {
  plan: string;
  uaePrice: string;
  notes: string;
}

export const CONTACT_CHANNELS = {
  whatsappNumber: "+971 55 534 5647",
  whatsappUrl: "https://wa.me/971555345647",
  bookingUrl: "https://bookings.implementai.ae/david",
  salesEmail: "sales@implementai.ae",
  davidEmail: "david@implementai.ae",
  officeAddress: "Office-4C, 1072 Residence Bldg, Deira, Dubai, UAE",
  legalEntity: "Talent Bridge Human Resources Consultancies Co. L.L.C., trading as iMPLEMENTAi",
  courseRepoUrl: "https://github.com/tbhrc/Course-Agentic-AI",
  stripeStart: "https://buy.stripe.com/7sY14n3Q07yNcT8euL4Ni04",
  stripeGrow: "https://buy.stripe.com/00w7sL0DOg5j3iy72j4Ni05",
  stripeRun: "https://buy.stripe.com/cNifZhaeo06l06mdqH4Ni06",
  skill97Url: "https://implementai.ae/custom-chatgpt-skill",
  workshopsUrl: "https://implementai.ae/workshops/",
  fractionalCaioUrl: "https://implementai.ae/fractional-caio",
  jobsUrl: "https://implementai.ae/jobs",
} as const;

export const PROOF_METRICS: ProofMetric[] = [
  {
    id: "authored-skills",
    target: 124,
    suffix: "+",
    label: "Reusable Skills authored",
    sublabel: "140+ total Skill catalogue in production",
  },
  {
    id: "ai-roles",
    target: 13,
    suffix: " roles",
    label: "Active AI org roles",
    sublabel: "Operating across iMPLEMENTAi & Talent Bridge",
  },
  {
    id: "recruitment-stages",
    target: 21,
    suffix: " stages",
    label: "Governed lifecycle depth",
    sublabel: "Human review kept at client-facing gates",
  },
  {
    id: "folderdesk-speed",
    target: 80,
    suffix: "%",
    label: "Faster FolderDesk routing",
    sublabel: "92s / 20 calls cut to 18s / 5 calls",
  },
];

export const IMPLEMENTAI_FAQS: FaqItem[] = [
  {
    question: "What is ChatGPT Business Setup & Implementation?",
    answer:
      "It is the work required to configure ChatGPT around your company: approved context, useful connections, reusable Skills and workflows, permissions, human approvals, acceptance testing, and team handover.",
  },
  {
    question: "Is this the same as buying ChatGPT Business from OpenAI?",
    answer:
      "No. OpenAI provides the ChatGPT product and subscription. iMPLEMENTAi is an independent implementation service that configures ChatGPT around how your business actually works.",
  },
  {
    question: "Can ChatGPT work with the tools we already use?",
    answer:
      "Where a useful and authorised connection is available, yes. The default is to keep systems that already own the truth and connect ChatGPT to the gaps instead of replacing your CRM, accounting, file, or operating systems unnecessarily.",
  },
  {
    question: "How do permissions and human approvals work?",
    answer:
      "Users and connected systems keep their own authority boundaries. Sensitive, financial, legal, or client-facing actions remain behind explicit human review and approval.",
  },
  {
    question: "How do you test the implementation?",
    answer:
      "We test the setup against real business inputs and agreed pass conditions before handover, so the result is judged on useful work rather than a generic AI demonstration.",
  },
  {
    question: "How much does ChatGPT implementation cost?",
    answer:
      "Fixed-scope packages start at AED 3,500: START at AED 3,500, GROW at AED 7,500, and RUN at AED 15,000. You can also test one narrow task with a Custom Skill for AED 97 (first 97 orders, regular AED 597) or work monthly via AI Build With You at AED 3,700/month. OpenAI subscriptions are separate.",
  },
  {
    question: "When does FolderDesk become useful?",
    answer:
      "ChatGPT implementation is often enough for a focused set of high-value workflows. FolderDesk becomes useful when the business needs deeper continuity across tasks, files, organisational memory, persistent agents, and longer-running human + AI operations.",
  },
  {
    question: "Do we need to replace our existing software?",
    answer:
      "No. The implementation principle is to keep the systems that already work and connect the gaps where there is measurable operating value.",
  },
  {
    question: "Where should our team start?",
    answer:
      "Start with a free 30-minute AI Implementation Session with David to tackle one real business bottleneck. For one narrow repeated task, order the AED 97 Custom Skill. When the scope spans several workflows, tools, or teams, move into START, GROW, RUN, or AI Build With You.",
  },
];

export const OPENAI_UAE_PRICING: OpenAiTier[] = [
  { plan: "Free", uaePrice: "AED 0 / mo", notes: "Personal trial only; not governed for business." },
  { plan: "Go / Plus", uaePrice: "AED 30 - 80 / mo", notes: "Individual usage without team workspace controls." },
  {
    plan: "Business",
    uaePrice: "AED 73 / user / mo",
    notes: "Billed annually (2+ users) or AED 92 monthly. Recommended SME baseline.",
  },
  { plan: "Pro / Enterprise", uaePrice: "From AED 385 / Custom", notes: "Heavy compute or enterprise compliance." },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "David Potgieter",
    role: "Founder · AI Implementation Lead & Agentic AI Solutions Architect",
    focus: "17 years in UAE · Claude Code Certified (2026) · OpenAI Partner Program (2026)",
    bio: "20+ years hands-on tech background across systems engineering, Emirates Group operations, and founding Talent Bridge HR Consultancy. Authored 124+ reusable AI Skills, runs 13 active AI org roles, and has coached 54+ executives.",
    image: "/images/implementai/team-david.webp",
    linkedin: "https://www.linkedin.com/in/uaehr/",
  },
  {
    name: "Jan de Wachter",
    role: "Organisational & People Transformation",
    focus: "Organisation design · Change adoption · Middle East experience",
    bio: "Ensures AI implementation embeds into how teams actually operate, aligning governance, role clarity, internal owners, and sustained adoption across SMEs.",
    image: "/images/implementai/team-jan.webp",
    linkedin: "https://www.linkedin.com/in/jan-d-8840038/",
  },
  {
    name: "Dann Gabriel Mangahas",
    role: "AI & Automation Support",
    focus: "AI tooling · Workflow delivery · Implementation support",
    bio: "Supports rapid Skill authoring, workflow testing, and connected tool delivery across ChatGPT Business Setup and ongoing Build With You engagements.",
    image: "/images/implementai/team-dann.webp",
    linkedin: "https://www.linkedin.com/in/dann-gabriel-mangahas-a0a856397/",
  },
];

export const FREE_COURSE_INFO = {
  title: "Practical Agentic AI Course",
  subtitle: "100% Free, ungated, build-first curriculum with David AI Coach",
  stats: "17 Modules · 50-75 Hours · 1 Capstone Agent",
  stages: [
    "01 Foundation: Operate one agent cleanly",
    "02 Durable Work: GitHub canon + reusable SKILL.md",
    "03 Build: Coding literacy + agentic build loops",
    "04 Connect: APIs, external tools, and MCP servers",
    "05 Reliability: State management, evals, and safety",
    "06 Architecture: Multi-agent production operations",
  ],
  repoUrl: CONTACT_CHANNELS.courseRepoUrl,
};
