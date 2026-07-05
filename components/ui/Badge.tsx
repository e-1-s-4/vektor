import { cn } from "@/lib/utils";
import type { BadgeProps } from "@/lib/types";

const variantClasses = {
  default: "border-border bg-surface-raised text-text-secondary",
  accent: "border-accent/40 bg-accent-dim text-accent",
  muted: "border-border bg-transparent text-text-tertiary",
} as const;

export function Badge({
  children,
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em]",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
