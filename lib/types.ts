import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from "react";

export interface LinkItem {
  readonly label: string;
  readonly href: string;
}

export interface NavLink extends LinkItem {}

export interface LogoWordmark {
  readonly name: string;
  readonly width: number;
}

export interface HeroCopy {
  readonly eyebrow: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly ctaPrimary: string;
  readonly ctaSecondary: string;
  readonly reportLabel: string;
  readonly panelSummary: string;
  readonly reportLines: readonly string[];
  readonly reportPills: readonly string[];
}

export interface SocialProofCopy {
  readonly statNumber: string;
  readonly statLabel: string;
}

export interface Feature {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface HowItWorksStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface ReportExcerpt {
  readonly label: string;
  readonly title: string;
  readonly paragraph: string;
  readonly callouts: readonly string[];
}

export interface Benefit {
  readonly stat: string;
  readonly label: string;
  readonly description: string;
}

export interface PricingTier {
  readonly id: "starter" | "growth" | "enterprise";
  readonly name: string;
  readonly priceMonthly: number | null;
  readonly priceAnnual: number | null;
  readonly cadenceLabel: string;
  readonly cta: string;
  readonly recommended: boolean;
}

export interface PricingFeatureRow {
  readonly label: string;
  readonly values: Record<PricingTier["id"], string>;
}

export interface FooterSection {
  readonly heading: string;
  readonly links: readonly LinkItem[];
}

export interface FooterLinks {
  readonly product: FooterSection;
  readonly company: FooterSection;
  readonly legal: FooterSection;
}

export type ButtonVariant = "primary" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly asChild?: boolean;
  readonly children: ReactNode;
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  readonly children: ReactNode;
  readonly variant?: "default" | "accent" | "muted";
}

export interface StatCardProps {
  readonly stat: string;
  readonly label: string;
  readonly description: string;
}

export interface DividerProps {
  readonly label?: string;
  readonly className?: string;
}

export interface AnimatedTextProps {
  readonly lines: readonly string[];
  readonly typingSpeed?: number;
  readonly pauseBetweenLines?: number;
  readonly loop?: boolean;
  readonly className?: string;
}

export interface ScrollRevealProps {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly className?: string;
}

export interface LogoMarqueeProps {
  readonly logos: readonly LogoWordmark[];
}

export interface AsChildProps {
  readonly children: ReactElement<{ className?: string }>;
}
