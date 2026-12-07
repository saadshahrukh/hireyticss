export type PlanId = "free" | "starter" | "growth" | "agency" | "custom";

export interface PlanFeature {
  text: string;
  tooltip?: string;
  isRecall?: boolean;
  accordion?: {
    title: string;
    items: string[];
  };
}

export interface Plan {
  id: PlanId;
  name: string;
  subtitle?: string;
  billingNote?: string;
  price: number | null;
  priceLabel?: string;
  description?: string;
  cta: string;
  ctaVariant: "primary" | "secondary" | "dark";
  ctaHref: string;
  popular?: boolean;
  badgeText?: string;
  features: PlanFeature[];
  plusLabel?: string;
}

export function normalizePlanId(raw: string | null | undefined): PlanId {
  const value = (raw || "").toLowerCase().trim();
  if (value === "free") return "free";
  if (value === "starter" || value === "basic") return "starter";
  if (value === "growth" || value === "pro") return "growth";
  if (value === "agency" || value === "enterprise") return "agency";
  if (value === "custom") return "custom";
  return "growth";
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free Trial",
    subtitle: "Experience Hireytics",
    billingNote: "14-day access",
    price: 0,
    cta: "Start Free Trial",
    ctaVariant: "secondary",
    ctaHref: "/free-trial",
    features: [
      { text: "1 team member" },
      { text: "1 active hiring role" },
      { text: "15 Voice AI credits" },
      { text: "6 Recall chats", isRecall: true },
      { text: "15 ATS candidate ingestions" },
      { text: "15 AI resume screenings" },
      { text: "Advanced candidate analytics" },
      { text: "Core recruitment dashboard & HRM access" },
      { text: "Free onboarding" },
    ],
  },
  {
    id: "starter",
    name: "Starter",
    subtitle: "Independent recruiters & boutique agencies",
    billingNote: "Per organization",
    price: 40,
    cta: "Start Starter",
    ctaVariant: "secondary",
    ctaHref: "/onboarding?plan=starter",
    features: [
      { text: "Up to 2 team members" },
      { text: "5 active hiring roles" },
      { text: "75 Voice AI credits / month" },
      { text: "50 Recall chats / month", isRecall: true },
      { text: "250 ATS candidate ingestions" },
      { text: "250 AI resume screenings" },
      { text: "AI question generation" },
      { text: "Advanced candidate & standard hiring analytics" },
      {
        text: "ATS data import & standard export",
        tooltip:
          "Import candidate records from your existing ATS or CSV spreadsheets and export hiring data anytime.",
      },
      { text: "Priority support" },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    subtitle: "Growing recruitment teams",
    billingNote: "Per organization",
    price: 149,
    popular: true,
    badgeText: "Recommended",
    cta: "Choose Growth",
    ctaVariant: "primary",
    ctaHref: "/onboarding?plan=growth",
    plusLabel: "Everything in Starter, plus:",
    features: [
      { text: "Up to 10 team members" },
      { text: "25 active hiring roles" },
      { text: "300 Voice AI credits / month" },
      { text: "250 Recall chats / month", isRecall: true },
      { text: "1,500 ATS candidate ingestions" },
      { text: "1,500 AI resume screenings" },
      {
        text: "Bulk OCR resume processing",
        tooltip:
          "AI-powered optical character recognition for accurate parsing of PDFs, scans, and multi-column resumes in bulk.",
      },
      {
        text: "Automated mailbox CV ingestion",
        tooltip:
          "Automatically pull candidate resumes straight from your recruitment inbox into your ATS pipeline.",
      },
      {
        text: "Advanced hiring analytics",
        accordion: {
          title: "Advanced Analytics",
          items: [
            "Cost per hire",
            "Hiring efficiency",
            "Interview conversion rates",
            "Recruiter productivity",
            "Pipeline performance",
            "Time-to-fill metrics",
          ],
        },
      },
      { text: "Role-based team management" },
      { text: "Free assisted ATS migration & data import" },
      { text: "Priority support" },
    ],
  },
  {
    id: "agency",
    name: "Agency",
    subtitle: "Established manpower & staffing agencies",
    billingNote: "Per organization",
    price: 499,
    cta: "Get Agency",
    ctaVariant: "dark",
    ctaHref: "/onboarding?plan=agency",
    plusLabel: "Everything in Growth, plus:",
    features: [
      { text: "Up to 50 team members" },
      { text: "100 active hiring roles" },
      { text: "1,000 Voice AI credits / month" },
      { text: "750 Recall chats / month", isRecall: true },
      { text: "5,000 ATS candidate ingestions" },
      { text: "5,000 AI resume screenings" },
      {
        text: "Custom voice configuration",
        tooltip:
          "Configure voice tone, accent, pacing, and interviewer persona to match your agency or employer brand.",
      },
      {
        text: "Custom AI tailored to organization",
        tooltip:
          "Customize AI evaluation rubrics, scoring weights, and screening logic specifically around your organization's hiring standards.",
      },
      { text: "Advanced recruitment automation" },
      { text: "Organization-wide hiring analytics" },
      { text: "Advanced access permissions" },
      {
        text: "HRMS integrations & API access",
        tooltip:
          "Connect Hireytics directly with your existing HRMS, ATS, and internal recruitment workflows.",
      },
      { text: "Priority founder-led support" },
    ],
  },
  {
    id: "custom",
    name: "Custom",
    subtitle: "High-volume & enterprise organizations",
    price: null,
    priceLabel: "Tailored",
    description:
      "For organizations with bespoke hiring volumes, white-label branding, custom voice & AI models, or dedicated infrastructure.",
    cta: "Talk to Sales",
    ctaVariant: "dark",
    ctaHref: "mailto:info@hireytics.com",
    features: [
      { text: "Custom Voice AI credits & Recall chats", isRecall: true },
      { text: "Unlimited team members & hiring roles" },
      { text: "Custom voice & organization-specific AI models" },
      {
        text: "White-label deployment",
        tooltip:
          "Deploy Hireytics under your organization's branding and dedicated custom subdomain.",
      },
      { text: "Dedicated infrastructure & SLA agreements" },
      { text: "Custom ATS / HRMS integrations & API access" },
      { text: "Dedicated onboarding & engineering support" },
    ],
  },
];

export type ComparisonValue = boolean | string;

export interface ComparisonRow {
  feature: string;
  isRecall?: boolean;
  free: ComparisonValue;
  starter: ComparisonValue;
  growth: ComparisonValue;
  agency: ComparisonValue;
  custom: ComparisonValue;
}

export interface ComparisonSection {
  category: string;
  rows: ComparisonRow[];
}

export const comparisonSections: ComparisonSection[] = [
  {
    category: "Plan & Workspace",
    rows: [
      {
        feature: "Subscription",
        free: "$0",
        starter: "$40/mo",
        growth: "$149/mo",
        agency: "$499/mo",
        custom: "Tailored",
      },
      {
        feature: "Validity",
        free: "14 days",
        starter: "Monthly",
        growth: "Monthly",
        agency: "Monthly",
        custom: "Custom",
      },
      {
        feature: "Team members",
        free: "1",
        starter: "2",
        growth: "10",
        agency: "50",
        custom: "Unlimited",
      },
      {
        feature: "Organization workspace",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Active hiring roles",
        free: "1",
        starter: "5",
        growth: "25",
        agency: "100",
        custom: "Unlimited",
      },
    ],
  },
  {
    category: "Recall Intelligence",
    rows: [
      {
        feature: "Recall chats",
        isRecall: true,
        free: "6",
        starter: "50",
        growth: "250",
        agency: "750",
        custom: "Custom",
      },
      {
        feature: "Messages per chat",
        free: "10",
        starter: "15",
        growth: "15",
        agency: "20",
        custom: "Custom",
      },
      {
        feature: "Historical candidate search",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Candidate comparison",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Interview context retrieval",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Talent rediscovery",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
    ],
  },
  {
    category: "Voice AI Interviews & Customizations",
    rows: [
      {
        feature: "Voice AI credits",
        free: "15",
        starter: "75",
        growth: "300",
        agency: "1,000",
        custom: "Custom",
      },
      {
        feature: "AI question generation",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Candidate interview links",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Automated screening interviews",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Interview transcripts",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Advanced candidate analytics",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Custom voice configuration",
        free: false,
        starter: false,
        growth: "Optional",
        agency: true,
        custom: true,
      },
      {
        feature: "Custom AI tailored to organization",
        free: false,
        starter: "Standard",
        growth: "Advanced",
        agency: "Full Custom",
        custom: "Full Custom",
      },
    ],
  },
  {
    category: "ATS & Candidate Management",
    rows: [
      {
        feature: "ATS candidate ingestions",
        free: "15",
        starter: "250",
        growth: "1,500",
        agency: "5,000",
        custom: "Custom",
      },
      {
        feature: "AI resume screenings",
        free: "15",
        starter: "250",
        growth: "1,500",
        agency: "5,000",
        custom: "Custom",
      },
      {
        feature: "AI candidate matching",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "OCR resume parsing",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Bulk resume uploads",
        free: "Limited",
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "ATS data import & export",
        free: "Standard",
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Assisted ATS migration",
        free: "Sample",
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Automated mailbox fetching",
        free: false,
        starter: false,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Recruitment pipeline & candidate database",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
    ],
  },
  {
    category: "Analytics, Integrations & Management",
    rows: [
      {
        feature: "Recruitment dashboard",
        free: "Basic",
        starter: "Standard",
        growth: "Advanced",
        agency: "Advanced",
        custom: "Enterprise",
      },
      {
        feature: "Hiring funnel analytics",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Recruiter productivity & time-to-hire reports",
        free: false,
        starter: false,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Cost-per-hire insights",
        free: false,
        starter: false,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Offer management & HRM module",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Team permissions",
        free: "Single User",
        starter: "Basic",
        growth: "Advanced",
        agency: "Advanced",
        custom: "Custom RBAC",
      },
      {
        feature: "White-label deployment",
        free: false,
        starter: false,
        growth: false,
        agency: "Optional",
        custom: true,
      },
      {
        feature: "HRMS integrations & API access",
        free: false,
        starter: false,
        growth: false,
        agency: true,
        custom: true,
      },
    ],
  },
  {
    category: "Onboarding & Support",
    rows: [
      {
        feature: "Setup charges",
        free: "$0",
        starter: "$0",
        growth: "$0",
        agency: "$0",
        custom: "$0",
      },
      {
        feature: "Recruiter onboarding & training",
        free: true,
        starter: true,
        growth: true,
        agency: true,
        custom: true,
      },
      {
        feature: "Technical support",
        free: "Standard",
        starter: "Priority",
        growth: "Priority",
        agency: "Priority (Founder-led)",
        custom: "Dedicated Engineering",
      },
    ],
  },
];

export interface AdditionalCapacityItem {
  title: string;
  subtitle?: string;
  price: string;
  isRecall?: boolean;
}

export const prepaidCapacityAddons: AdditionalCapacityItem[] = [
  {
    title: "100 Voice AI credits",
    subtitle: "Prepaid voice interview top-up",
    price: "$29",
  },
  {
    title: "1,000 AI resume screenings",
    subtitle: "High-accuracy semantic screening pack",
    price: "$29",
  },
  {
    title: "1,000 ATS candidate ingestions",
    subtitle: "Bulk ATS & OCR pipeline capacity",
    price: "$29",
  },
  {
    title: "100 Recall chats",
    subtitle: "15 messages per chat",
    price: "$29",
    isRecall: true,
  },
];

export const includedCommercialServices: { label: string; value: string }[] = [
  { label: "ATS data import & standard export", value: "Free" },
  { label: "Standard implementation", value: "Free" },
  { label: "Recruiter training & onboarding", value: "Free" },
  { label: "Custom integrations & voice/AI tuning", value: "Separately quoted" },
];

export const faqItems = [
  {
    title: "Are paid plans billed per recruiter or per organization?",
    content:
      "All paid subscriptions are billed per organization — never per recruiter seat. Your monthly Voice AI credits, Recall chats, resume screenings, and ATS candidate ingestions are pooled across your entire recruitment team.",
  },
  {
    title: "What is Recall and how do Recall chats work?",
    content:
      "Recall is Hireytics' built-in AI assistant and organizational hiring brain. Recruiters can ask questions in plain English to search past resumes, compare shortlisted candidates, or pull exact interview context. Each plan includes a monthly pool of Recall chats (10 to 20 messages per chat depending on tier).",
  },
  {
    title: "What happens after the 14-day Free Trial?",
    content:
      "Your 14-day Free Trial includes 1 team member, 1 active hiring role, 15 Voice AI credits, and 6 Recall chats with no credit card required. Once the trial ends, you can upgrade to Starter, Growth, or Agency at any time — we never charge without your confirmation.",
  },
  {
    title: "How do Voice AI credits work, and can we buy extra capacity?",
    content:
      "Voice AI credits power your automated AI voice screening interviews and live candidate transcripts. If your team hits high hiring volume in any month, you can easily add simple prepaid $29 top-up packs (100 Voice AI credits, 1,000 AI resume screenings, 1,000 ATS ingestions, or 100 Recall chats) without upgrading your base plan.",
  },
  {
    title: "Can we customize AI voice and evaluation criteria for our organization?",
    content:
      "Yes. Agency and Custom plans include custom voice configuration (tone, pacing, and interviewer persona) plus custom AI evaluation criteria tailored specifically to your organization's hiring rubrics and industry requirements.",
  },
  {
    title: "Can we migrate our existing ATS data into Hireytics?",
    content:
      "Yes. Starter includes full ATS data import & export, while Growth, Agency, and Custom plans include free assisted ATS migration so your historical candidate records and resumes are immediately searchable inside Recall.",
  },
];
