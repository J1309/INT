export type ScopeOfferKey =
  | "skill-97"
  | "start"
  | "grow"
  | "run"
  | "build-with-you"
  | "folderdesk";

export type SetupTierKey = "start" | "grow" | "run";

export interface RoiInput {
  people: number;
  hoursPerPersonPerWeek: number;
  hourlyCostAed: number;
  savePercent: number;
  setupTier: SetupTierKey;
  monthlyOngoingAed: number;
}

export interface MonthlyPoint {
  month: number;
  cumulativeNetAed: number;
  isBreakEvenMonth: boolean;
}

export interface RoiResult {
  tierName: string;
  oneTimeSetupAed: number;
  monthlyHoursSaved: number;
  annualHoursSaved: number;
  grossMonthlyValueAed: number;
  netMonthlyBenefitAed: number;
  firstYearGrossAed: number;
  firstYearCostAed: number;
  firstYearNetBenefitAed: number;
  roiPercent: number;
  paybackMonths: number;
  recommendedOffer: string;
  monthlySeries: MonthlyPoint[];
}

export interface ScopeRecommendation {
  key: ScopeOfferKey;
  label: string;
  priceLabel: string;
  turnaround: string;
  summary: string;
  deliverables: string[];
  actionLabel: string;
  actionUrl: string;
}

export const SETUP_TIERS: Record<
  SetupTierKey,
  { name: string; setupAed: number; defaultOngoingAed: number; capacity: string }
> = {
  start: {
    name: "START",
    setupAed: 3500,
    defaultOngoingAed: 300,
    capacity: "Up to 3 connections · 3 workflows · 2 custom Skills",
  },
  grow: {
    name: "GROW",
    setupAed: 7500,
    defaultOngoingAed: 750,
    capacity: "Up to 6 connections · 6 workflows · 5 custom Skills",
  },
  run: {
    name: "RUN",
    setupAed: 15000,
    defaultOngoingAed: 1500,
    capacity: "Up to 10 connections · 10 workflows · 8 custom Skills",
  },
};

export function calculateImplementationRoi(input: RoiInput): RoiResult {
  const people = Math.max(1, Math.min(100, Math.round(input.people)));
  const hoursPerPerson = Math.max(0.5, Math.min(40, input.hoursPerPersonPerWeek));
  const hourlyCost = Math.max(20, Math.min(1000, input.hourlyCostAed));
  const saveRatio = Math.max(0.05, Math.min(0.85, input.savePercent / 100));
  const tier = SETUP_TIERS[input.setupTier];
  const monthlyOngoing = Math.max(0, input.monthlyOngoingAed);

  const weeklyHoursSaved = people * hoursPerPerson * saveRatio;
  const annualHoursSaved = weeklyHoursSaved * 52;
  const monthlyHoursSaved = annualHoursSaved / 12;

  const firstYearGrossAed = annualHoursSaved * hourlyCost;
  const grossMonthlyValueAed = firstYearGrossAed / 12;
  const netMonthlyBenefitAed = grossMonthlyValueAed - monthlyOngoing;

  const firstYearCostAed = tier.setupAed + monthlyOngoing * 12;
  const firstYearNetBenefitAed = firstYearGrossAed - firstYearCostAed;
  const roiPercent =
    firstYearCostAed > 0 ? (firstYearNetBenefitAed / firstYearCostAed) * 100 : 0;

  const paybackMonths =
    netMonthlyBenefitAed > 0 ? tier.setupAed / netMonthlyBenefitAed : 99;

  const breakEvenIndex =
    netMonthlyBenefitAed > 0 ? Math.min(12, Math.max(1, Math.ceil(paybackMonths))) : -1;

  const monthlySeries: MonthlyPoint[] = Array.from({ length: 12 }, (_, idx) => {
    const month = idx + 1;
    const cumulativeNetAed = Math.round(netMonthlyBenefitAed * month - tier.setupAed);
    return {
      month,
      cumulativeNetAed,
      isBreakEvenMonth: month === breakEvenIndex,
    };
  });

  let recommendedOffer = "START (AED 3,500) + Free 30-Min Session";
  if (people >= 10 || input.setupTier === "run") {
    recommendedOffer = "RUN (AED 15,000) or FolderDesk Demo";
  } else if (people >= 5 || input.setupTier === "grow") {
    recommendedOffer = "GROW (AED 7,500) or AI Build With You";
  }

  return {
    tierName: tier.name,
    oneTimeSetupAed: tier.setupAed,
    monthlyHoursSaved: Math.round(monthlyHoursSaved),
    annualHoursSaved: Math.round(annualHoursSaved),
    grossMonthlyValueAed: Math.round(grossMonthlyValueAed),
    netMonthlyBenefitAed: Math.round(netMonthlyBenefitAed),
    firstYearGrossAed: Math.round(firstYearGrossAed),
    firstYearCostAed: Math.round(firstYearCostAed),
    firstYearNetBenefitAed: Math.round(firstYearNetBenefitAed),
    roiPercent: Math.round(roiPercent * 10) / 10,
    paybackMonths: Math.round(paybackMonths * 10) / 10,
    recommendedOffer,
    monthlySeries,
  };
}

export function estimateImplementationScope(key: ScopeOfferKey): ScopeRecommendation {
  const catalog: Record<ScopeOfferKey, ScopeRecommendation> = {
    "skill-97": {
      key: "skill-97",
      label: "Custom ChatGPT Skill",
      priceLabel: "AED 97 (first 97 orders · reg. AED 597)",
      turnaround: "Delivered within a few hours (24/7)",
      summary: "Test one narrow repeated business job with a portable SKILL.md capability and 30-day refund guarantee.",
      deliverables: [
        "1 bespoke SKILL.md agent capability",
        "Brief via WhatsApp message or voice note",
        "Install & usage guide + 30-day money-back guarantee",
      ],
      actionLabel: "Order AED 97 Skill",
      actionUrl: "https://implementai.ae/custom-chatgpt-skill",
    },
    start: {
      key: "start",
      label: "START Setup",
      priceLabel: "AED 3,500 one-time (+ OpenAI seat separate)",
      turnaround: "Founder / small team launch",
      summary: "Make ChatGPT genuinely useful around your approved company context and 3 core workflows.",
      deliverables: [
        "Up to 3 connections · 3 workflows · 2 custom Skills",
        "Company context starter + access & governance review",
        "3 real-process acceptance tests + 14-day correction window",
      ],
      actionLabel: "Book START Call",
      actionUrl: "https://bookings.implementai.ae/david",
    },
    grow: {
      key: "grow",
      label: "GROW Setup",
      priceLabel: "AED 7,500 one-time (+ OpenAI seats separate)",
      turnaround: "Consistent multi-seat rollout",
      summary: "Standardise ChatGPT across key functions with shared Skills, permissions, and team training.",
      deliverables: [
        "Up to 6 connections · 6 workflows · 5 custom Skills",
        "Structured context + user approval rules + team training",
        "6 acceptance tests + 30-day optimisation review",
      ],
      actionLabel: "Book GROW Call",
      actionUrl: "https://bookings.implementai.ae/david",
    },
    run: {
      key: "run",
      label: "RUN Governed Setup",
      priceLabel: "AED 15,000 one-time (+ OpenAI seats separate)",
      turnaround: "Cross-functional operating layer",
      summary: "Turn ChatGPT into a governed operating layer with exception handling and a 60-day roadmap.",
      deliverables: [
        "Up to 10 connections · 10 workflows · 8 custom Skills",
        "Advanced permissions, exception handling & 10 acceptance tests",
        "30-day adoption review + 60-day optimisation roadmap",
      ],
      actionLabel: "Book RUN Scope Call",
      actionUrl: "https://bookings.implementai.ae/david",
    },
    "build-with-you": {
      key: "build-with-you",
      label: "AI Build With You",
      priceLabel: "AED 3,700 / month",
      turnaround: "Ongoing monthly concierge",
      summary: "Two 45-min live build sessions per month with David plus async WhatsApp access and Notion hub.",
      deliverables: [
        "2 x 45-minute working Google Meet sessions monthly",
        "Direct WhatsApp access for voice notes, screens, and docs",
        "Private Notion hub with backlog, transcripts & Skill inventory",
      ],
      actionLabel: "Start Free 30-Min Session",
      actionUrl: "https://bookings.implementai.ae/david",
    },
    folderdesk: {
      key: "folderdesk",
      label: "FolderDesk AI OS",
      priceLabel: "Custom architecture scope",
      turnaround: "Durable multi-agent workspace",
      summary: "Persistent AI roles, GitHub canon, and live CRM/file connections when single chats hit their limit.",
      deliverables: [
        "MAP -> ROUTE -> LOAD -> ACT -> WRITE -> VERIFY cycle",
        "Structured Work, Knowledge, Outputs, Archive & Skills estate",
        "Live demo tailored to your real systems and continuity needs",
      ],
      actionLabel: "Book FolderDesk Demo",
      actionUrl: "https://bookings.implementai.ae/david",
    },
  };
  return catalog[key];
}

export function formatAed(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toLocaleString("en-US");
  return amount < 0 ? `-AED ${formatted}` : `AED ${formatted}`;
}
