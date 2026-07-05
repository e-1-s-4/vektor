import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ACCESS_HREF, FINAL_CTA } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section id="final-cta" className="relative overflow-hidden py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-glow-amber opacity-80"
      />

      <div className="layout-shell relative">
        <div className="mx-auto max-w-[48rem] text-center">
          <ScrollReveal>
            <h2 className="mx-auto max-w-[12ch] font-serif text-display text-text-primary md:text-[4rem]">
              {FINAL_CTA.headline}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="mt-5">
            <p className="text-lg text-text-secondary">{FINAL_CTA.supporting}</p>
          </ScrollReveal>
          <ScrollReveal delay={0.16} className="mt-8">
            <Button asChild size="lg">
              <Link href={ACCESS_HREF}>{FINAL_CTA.cta}</Link>
            </Button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
