import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { LOGO_WORDMARKS, SOCIAL_PROOF } from "@/lib/constants";

export function SocialProof() {
  return (
    <section className="pb-section">
      <div className="layout-shell space-y-12">
        <ScrollReveal className="text-center">
          <div className="space-y-3">
            <p className="font-serif text-[clamp(4rem,7vw,4.5rem)] leading-none text-text-primary">
              {SOCIAL_PROOF.statNumber}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-text-secondary">
              {SOCIAL_PROOF.statLabel}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <LogoMarquee logos={LOGO_WORDMARKS} />
        </ScrollReveal>
      </div>
    </section>
  );
}
