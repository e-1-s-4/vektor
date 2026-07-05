"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  ACCESS_HREF,
  PRICING_FEATURES,
  PRICING_HEADING,
  PRICING_TIERS,
  PRICING_TOGGLE,
} from "@/lib/constants";
import { cn, formatPrice } from "@/lib/utils";

const ctaHrefMap = {
  starter: ACCESS_HREF,
  growth: ACCESS_HREF,
  enterprise: "mailto:sales@vektor.ai?subject=Enterprise%20Pricing",
} as const;

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-section">
      <div className="layout-shell">
        <ScrollReveal className="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="section-heading max-w-[34rem]">{PRICING_HEADING}</h2>

          <div className="inline-flex items-center gap-3 rounded-full border border-border bg-surface px-3 py-2">
            <button
              className={cn(
                "rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition",
                !annual ? "bg-surface-raised text-text-primary" : "text-text-tertiary",
              )}
              onClick={() => setAnnual(false)}
              type="button"
            >
              {PRICING_TOGGLE.monthly}
            </button>
            <button
              aria-checked={annual}
              className={cn(
                "rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition",
                annual ? "bg-surface-raised text-text-primary" : "text-text-tertiary",
              )}
              onClick={() => setAnnual(true)}
              role="switch"
              type="button"
            >
              {PRICING_TOGGLE.annual}
            </button>
            <Badge variant="accent">{PRICING_TOGGLE.savings}</Badge>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="border-t border-border">
                  <th className="w-[24%] border-b border-border px-4 py-6 text-left font-mono text-[11px] uppercase tracking-[0.24em] text-text-tertiary">
                    {PRICING_TOGGLE.labelColumn}
                  </th>
                  {PRICING_TIERS.map((tier) => {
                    const price = annual ? tier.priceAnnual : tier.priceMonthly;

                    return (
                      <th
                        key={tier.id}
                        className={cn(
                          "border-b border-border px-5 py-6 text-left align-top",
                          tier.recommended &&
                            "border-x border-t border-accent bg-accent-dim/20",
                        )}
                      >
                        <div className="space-y-4">
                          {tier.recommended ? (
                            <Badge variant="accent">{PRICING_TOGGLE.recommended}</Badge>
                          ) : null}
                          <div className="space-y-2">
                            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-text-secondary">
                              {tier.name}
                            </p>
                            <div className="flex items-end gap-2">
                              <span className="font-serif text-4xl text-text-primary">
                                {formatPrice(price)}
                              </span>
                              {tier.priceMonthly !== null ? (
                                <span className="pb-1 text-sm text-text-tertiary">
                                  {tier.cadenceLabel}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {PRICING_FEATURES.map((row) => (
                  <tr key={row.label} className="border-b border-border">
                    <th className="px-4 py-4 text-left text-sm font-medium text-text-secondary">
                      {row.label}
                    </th>
                    {PRICING_TIERS.map((tier) => (
                      <td
                        key={`${row.label}-${tier.id}`}
                        className={cn(
                          "px-5 py-4 text-sm text-text-primary",
                          tier.recommended && "border-x border-accent bg-accent-dim/20",
                        )}
                      >
                        {row.values[tier.id]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="px-4 py-6" />
                  {PRICING_TIERS.map((tier) => (
                    <td
                      key={`cta-${tier.id}`}
                      className={cn(
                        "px-5 py-6",
                        tier.recommended &&
                          "border border-t-0 border-accent bg-accent-dim/20",
                      )}
                    >
                      <Button
                        asChild
                        className="w-full"
                        variant={tier.recommended ? "primary" : "outline"}
                      >
                        <Link href={ctaHrefMap[tier.id]}>{tier.cta}</Link>
                      </Button>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
