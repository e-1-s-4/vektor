import type {
  Benefit,
  Feature,
  FooterLinks,
  HeroCopy,
  HowItWorksStep,
  LogoWordmark,
  NavLink,
  PricingFeatureRow,
  PricingTier,
  ReportExcerpt,
  SocialProofCopy,
} from "@/lib/types";

export const SITE_NAME = "Vektor";
export const SITE_TAGLINE = "From noise to narrative.";
export const SITE_DESCRIPTION =
  "Vektor converts raw business data into executive-ready strategy reports in minutes. Replace 6 hours of BI dashboard work with a 3-minute AI brief.";

export const NAV_WORDMARK = "VEKTOR";
export const NAV_CTA = "Request Access";

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Product", href: "#product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
];

export const HERO_COPY: HeroCopy = {
  eyebrow: "Executive brief generation for series A-C operators",
  headline: "Intelligence that moves at the speed of your decisions.",
  subheadline:
    "Vektor reads your data stack and writes the strategy brief your team actually needs — in under three minutes.",
  ctaPrimary: "Request Early Access",
  ctaSecondary: "See a Sample Report",
  reportLabel: "Vektor Report",
  panelSummary: "Pipeline review • week 14 • generated from 7 connected sources",
  reportLines: [
    "North America pipeline softened 12% after branded search spend hit saturation in week 11.",
    "Activation rate rose 9 points for self-serve accounts after onboarding emails moved to 18-hour cadence.",
    "Q2 forecast risk sits in mid-market expansion where win rate fell from 31% to 22% across 418 opportunities.",
    "Recommendation: shift $180K from paid search to lifecycle programs and tighten enterprise qualification in region west.",
    "Confidence score: 78.4% because partner-sourced pipeline remains under-tagged in Salesforce and Looker.",
  ],
  reportPills: ["↑ 34% conversion signal", "3 risks identified", "Generated in 2m 14s"],
};

export const SOCIAL_PROOF: SocialProofCopy = {
  statNumber: "2.3M",
  statLabel: "strategy reports generated",
};

export const LOGO_WORDMARKS: readonly LogoWordmark[] = [
  { name: "Lattice", width: 128 },
  { name: "Runway", width: 132 },
  { name: "Loom", width: 108 },
  { name: "Descript", width: 146 },
  { name: "Linear", width: 122 },
  { name: "Retool", width: 124 },
  { name: "Notion", width: 124 },
  { name: "Rippling", width: 138 },
];

export const FEATURES_HEADING = "Built for teams that ship, not teams that report.";

export const FEATURES: readonly Feature[] = [
  {
    id: "instant-context-ingestion",
    number: "01",
    title: "Instant Context Ingestion",
    description:
      "Connect your warehouse, BI tools, and spreadsheets in 90 seconds. Vektor maps the tables, pulls the trends, and starts with context instead of guesswork.",
  },
  {
    id: "narrative-generation",
    number: "02",
    title: "Narrative Generation",
    description:
      "Vektor writes prose, not bullet stacks. Each report reads like a sharp operating memo with causality, tension, and a clear next move.",
  },
  {
    id: "source-traceability",
    number: "03",
    title: "Source Traceability",
    description:
      "Every claim resolves to the data point that created it. Click the sentence, inspect the source table, and keep the meeting honest.",
  },
  {
    id: "confidence-scoring",
    number: "04",
    title: "Confidence Scoring",
    description:
      "Thin samples and contradictory signals get flagged before they reach your slide deck. Vektor grades the evidence instead of faking certainty.",
  },
  {
    id: "export-anywhere",
    number: "05",
    title: "Export Anywhere",
    description:
      "Push the same report into Notion, Slides, PDF, or plain markdown. The output is presentation-ready the minute it lands.",
  },
];

export const HOW_IT_WORKS_HEADING = "Three steps. One report. Zero dashboard time.";

export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    number: "01",
    title: "Connect your stack",
    description:
      "Use OAuth for BI tools, upload CSVs, or connect directly to your warehouse. Vektor finishes schema mapping in about 90 seconds.",
  },
  {
    number: "02",
    title: "Define the question",
    description:
      'Ask the question in one line: "Why did CAC spike in Q3?" Vektor scopes the comparison set, the drivers, and the missing evidence automatically.',
  },
  {
    number: "03",
    title: "Receive the brief",
    description:
      "Get a narrative report with claims, sources, risks, and the next action. Forward it to finance, growth, or the board without rewriting a thing.",
  },
];

export const HOW_IT_WORKS_REPORT: ReportExcerpt = {
  label: "Report Excerpt",
  title: "Q3 CAC Analysis — Growth Team",
  paragraph:
    "Customer acquisition cost climbed from $342 to $458 quarter over quarter, and the increase came entirely from paid search. Brand volume stayed flat while cost per click rose 41%, which points to competitive pressure rather than weaker demand. Organic, referral, and outbound remained stable across the same period. The clearest response is to move $180K from branded search into lifecycle content and high-intent landing page experiments before the next planning cycle.",
  callouts: ["CAC ↑ 34% QoQ — $458 vs $342", "Primary driver: branded search CPC +41%"],
};

export const BENEFITS_HEADING = "What your team gets back.";

export const BENEFITS: readonly Benefit[] = [
  {
    stat: "6 hrs",
    label: "saved per analyst per week",
    description:
      "Vektor removes the assembly work: dashboard cleanup, CSV exports, and slide formatting. Analysts get their time back for actual decisions.",
  },
  {
    stat: "91%",
    label: "report accuracy rate",
    description:
      "Measured across 12,000 reviewed briefs with outcome checks inside 30 days. Low-confidence sections stay marked instead of blended into the narrative.",
  },
  {
    stat: "3 min",
    label: "avg. time to first insight",
    description:
      "Median time from question to first executive-ready brief. P95 sits at 6 minutes across reports pulling from three or more sources.",
  },
];

export const PRICING_HEADING = "Simple pricing. No analyst required.";
export const PRICING_TOGGLE = {
  monthly: "Monthly",
  annual: "Annual",
  savings: "20% savings",
  recommended: "Recommended",
  labelColumn: "Plan",
};

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    priceMonthly: 49,
    priceAnnual: 39,
    cadenceLabel: "/mo",
    cta: "Get Started",
    recommended: false,
  },
  {
    id: "growth",
    name: "Growth",
    priceMonthly: 149,
    priceAnnual: 119,
    cadenceLabel: "/mo",
    cta: "Request Access",
    recommended: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceMonthly: null,
    priceAnnual: null,
    cadenceLabel: "",
    cta: "Talk to Sales",
    recommended: false,
  },
];

export const PRICING_FEATURES: readonly PricingFeatureRow[] = [
  {
    label: "Reports per month",
    values: { starter: "50", growth: "500", enterprise: "Unlimited" },
  },
  {
    label: "Data source connections",
    values: { starter: "3", growth: "15", enterprise: "Unlimited" },
  },
  {
    label: "Export formats",
    values: {
      starter: "PDF, Markdown",
      growth: "Notion, Slides, PDF, Markdown",
      enterprise: "All formats + API",
    },
  },
  {
    label: "Team seats",
    values: { starter: "1", growth: "10", enterprise: "Unlimited" },
  },
  {
    label: "Priority support",
    values: { starter: "—", growth: "✓", enterprise: "✓" },
  },
  {
    label: "Custom integrations",
    values: { starter: "—", growth: "—", enterprise: "✓" },
  },
  {
    label: "SLA",
    values: { starter: "—", growth: "—", enterprise: "99.9%" },
  },
];

export const FINAL_CTA = {
  headline: "Stop presenting data. Start presenting decisions.",
  supporting: "Join 400+ teams already using Vektor.",
  cta: "Request Early Access",
};

export const FOOTER_LINKS: FooterLinks = {
  product: {
    heading: "Product",
    links: [
      { label: "Overview", href: "#product" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "Sample Report", href: "#how-it-works" },
    ],
  },
  company: {
    heading: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "mailto:access@vektor.ai" },
      { label: "Request Access", href: "#final-cta" },
      { label: "Status", href: "#pricing" },
    ],
  },
  legal: {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
};

export const FOOTER_COPY = {
  tagline:
    "AI strategy reporting for ops leads, growth teams, and founders who need the answer before the meeting starts.",
  copyright: `© ${new Date().getFullYear()} Vektor. All rights reserved.`,
  selfReference: "Built with Vektor",
};

export const ACCESS_HREF = "mailto:access@vektor.ai?subject=Request%20Access";
export const SAMPLE_REPORT_HREF = "#how-it-works";

export const BLOG_PAGE = {
  eyebrow: "Blog",
  headline: "The Vektor journal opens with customer reports, not content filler.",
  description:
    "The product site is live first. Editorial notes and operating writeups will land here as the team publishes them.",
  cta: "Request Access",
};
