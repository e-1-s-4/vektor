"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FEATURES, FEATURES_HEADING } from "@/lib/constants";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const featureIcons = [
  <svg key="ingestion" className="h-8 w-8" viewBox="0 0 32 32" fill="none">
    <path d="M6 11h20M10 6v20M22 6v20M8 24h16" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="16" cy="16" r="4" fill="currentColor" />
  </svg>,
  <svg key="narrative" className="h-8 w-8" viewBox="0 0 32 32" fill="none">
    <path d="M8 8h16v16H8z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 13h8M12 17h8M12 21h5" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  <svg key="traceability" className="h-8 w-8" viewBox="0 0 32 32" fill="none">
    <path d="M12 20l8-8M10 12h6v6M16 14h6v6" stroke="currentColor" strokeWidth="1.5" />
    <rect x="5" y="7" width="10" height="10" stroke="currentColor" strokeWidth="1.5" />
    <rect x="17" y="15" width="10" height="10" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  <svg key="confidence" className="h-8 w-8" viewBox="0 0 32 32" fill="none">
    <path
      d="M16 5l9 4v6c0 6-4 10-9 12-5-2-9-6-9-12V9l9-4z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path d="M11 17l3-3 2 2 5-5" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  <svg key="export" className="h-8 w-8" viewBox="0 0 32 32" fill="none">
    <path d="M16 6v14M10 14l6 6 6-6M7 24h18" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
];

export function Features() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="product" className="py-section">
      <div className="layout-shell">
        <ScrollReveal className="mb-14 max-w-[48rem]">
          <h2 className="section-heading">{FEATURES_HEADING}</h2>
        </ScrollReveal>

        <div>
          {FEATURES.map((feature, index) => (
            <motion.article
              key={feature.id}
              className="group relative grid gap-6 border-t border-border py-7 md:grid-cols-[56px_minmax(0,1.15fr)_minmax(0,0.95fr)_56px] md:items-start md:gap-8"
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { backgroundColor: "rgba(232,184,75,0.03)" }
              }
            >
              <motion.span
                className="absolute left-0 top-0 h-full w-px origin-top bg-accent"
                initial={{ scaleY: 0 }}
                whileHover={prefersReducedMotion ? { opacity: 1 } : { scaleY: 1 }}
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-text-tertiary">
                {feature.number}
              </p>
              <h3 className="font-serif text-[28px] leading-tight text-text-primary">
                {feature.title}
              </h3>
              <p className="max-w-[24rem] text-[15px] leading-7 text-text-secondary">
                {feature.description}
              </p>
              <div className="text-text-tertiary">{featureIcons[index]}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
