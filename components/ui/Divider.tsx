import { cn } from "@/lib/utils";
import type { DividerProps } from "@/lib/types";

export function Divider({ label, className }: DividerProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="h-px flex-1 bg-border" />
      {label ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-text-tertiary">
          {label}
        </span>
      ) : null}
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
