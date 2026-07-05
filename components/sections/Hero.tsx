"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { fadeUp, heroStagger } from "@/lib/motion";
import { ACCESS_HREF, HERO_COPY, SAMPLE_REPORT_HREF } from "@/lib/constants";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="layout-shell py-16">
        <motion.div
          animate="visible"
          className="grid items-center gap-12 lg:grid-cols-[minmax(0,55%)_minmax(0,45%)] lg:gap-10"
          initial="hidden"
          variants={heroStagger}
        >
          <div className="space-y-8">
            <motion.div variants={fadeUp}>
              <Badge variant="muted">{HERO_COPY.eyebrow}</Badge>
            </motion.div>

            <motion.h1
              className="max-w-[10ch] font-serif text-hero text-text-primary"
              variants={fadeUp}
            >
              {HERO_COPY.headline}
            </motion.h1>

            <motion.p
              className="max-w-[30rem] text-lg leading-8 text-text-secondary"
              variants={fadeUp}
            >
              {HERO_COPY.subheadline}
            </motion.p>

            <motion.div className="flex flex-wrap gap-4" variants={fadeUp}>
              <Button asChild size="lg">
                <Link href={ACCESS_HREF}>{HERO_COPY.ctaPrimary}</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href={SAMPLE_REPORT_HREF}>{HERO_COPY.ctaSecondary}</Link>
              </Button>
            </motion.div>
          </div>

          <motion.div variants={fadeUp}>
            <div className="surface-panel overflow-hidden">
              <div className="flex items-center justify-between border-b border-border bg-surface-raised px-5 py-4">
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-text-secondary">
                    {HERO_COPY.reportLabel}
                  </p>
                  <p className="text-xs text-text-tertiary">{HERO_COPY.panelSummary}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 animate-pulse-dot rounded-full bg-accent"
                />
              </div>

              <div className="min-h-[24rem] space-y-8 px-5 py-6 sm:px-7">
                <AnimatedText
                  className="min-h-[16rem]"
                  lines={HERO_COPY.reportLines}
                  loop
                  pauseBetweenLines={950}
                  typingSpeed={28}
                />

                <div className="flex flex-wrap gap-2">
                  {HERO_COPY.reportPills.map((pill) => (
                    <Badge key={pill}>{pill}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              animate={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }
              }
              className="pointer-events-none absolute -right-10 top-28 hidden h-24 w-24 rounded-full bg-accent/10 blur-3xl lg:block"
              initial={{ opacity: 0 }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
