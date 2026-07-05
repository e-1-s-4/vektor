import type { StatCardProps } from "@/lib/types";

export function StatCard({ stat, label, description }: StatCardProps) {
  return (
    <article className="space-y-5">
      <div className="space-y-2">
        <p className="font-serif text-stat text-text-primary">{stat}</p>
        <p className="max-w-[14rem] font-mono text-[11px] uppercase tracking-[0.24em] text-text-secondary">
          {label}
        </p>
      </div>
      <p className="max-w-[22rem] text-[15px] leading-7 text-text-secondary">
        {description}
      </p>
    </article>
  );
}
