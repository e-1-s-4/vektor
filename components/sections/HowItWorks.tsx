import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  HOW_IT_WORKS_HEADING,
  HOW_IT_WORKS_REPORT,
  HOW_IT_WORKS_STEPS,
} from "@/lib/constants";

function Connector() {
  return (
    <div className="hidden h-px flex-1 items-center md:flex" aria-hidden="true">
      <div className="h-px w-full border-t border-dashed border-border" />
      <span className="-ml-px inline-flex h-2 w-2 rotate-45 border-r border-t border-border" />
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-section">
      <div className="layout-shell">
        <ScrollReveal className="mb-14 max-w-[46rem]">
          <h2 className="section-heading">{HOW_IT_WORKS_HEADING}</h2>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <div key={step.number} className="flex flex-1 items-start gap-5">
                <article className="max-w-[18rem] space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-text-tertiary">
                    {step.number}
                  </p>
                  <h3 className="font-serif text-[22px] text-text-primary">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-7 text-text-secondary">
                    {step.description}
                  </p>
                </article>
                {index < HOW_IT_WORKS_STEPS.length - 1 ? <Connector /> : null}
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.14} className="mt-16">
          <article className="surface-panel overflow-hidden">
            <div className="border-b border-border bg-surface-raised px-6 py-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-text-tertiary">
                {HOW_IT_WORKS_REPORT.label}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-text-primary">
                {HOW_IT_WORKS_REPORT.title}
              </h3>
            </div>

            <div className="grid gap-8 px-6 py-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)]">
              <p className="max-w-[42rem] text-[15px] leading-8 text-text-secondary">
                {HOW_IT_WORKS_REPORT.paragraph}
              </p>
              <div className="space-y-4">
                {HOW_IT_WORKS_REPORT.callouts.map((callout) => (
                  <blockquote
                    key={callout}
                    className="border-l-2 border-accent bg-accent-dim/40 px-4 py-4 font-mono text-sm leading-6 text-accent"
                  >
                    {callout}
                  </blockquote>
                ))}
              </div>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
