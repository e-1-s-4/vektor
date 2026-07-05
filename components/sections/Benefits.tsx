import { Divider } from "@/components/ui/Divider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatCard } from "@/components/ui/StatCard";
import { BENEFITS, BENEFITS_HEADING } from "@/lib/constants";

export function Benefits() {
  return (
    <section className="py-section">
      <div className="layout-shell space-y-12">
        <Divider />

        <ScrollReveal className="max-w-[34rem]">
          <h2 className="section-heading">{BENEFITS_HEADING}</h2>
        </ScrollReveal>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {BENEFITS.map((benefit, index) => (
            <ScrollReveal key={benefit.label} delay={index * 0.08}>
              <StatCard
                description={benefit.description}
                label={benefit.label}
                stat={benefit.stat}
              />
            </ScrollReveal>
          ))}
        </div>

        <Divider />
      </div>
    </section>
  );
}
