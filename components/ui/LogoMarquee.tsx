import { cn } from "@/lib/utils";
import type { LogoMarqueeProps, LogoWordmark } from "@/lib/types";

function Logo({ logo }: { logo: LogoWordmark }) {
  return (
    <div
      className="flex h-[60px] items-center justify-center px-8 text-text-tertiary"
      style={{ width: `${logo.width}px` }}
    >
      <svg
        aria-label={`${logo.name} wordmark`}
        role="img"
        viewBox={`0 0 ${logo.width} 40`}
        className="h-8 w-full"
      >
        <text
          x="50%"
          y="55%"
          dominantBaseline="middle"
          textAnchor="middle"
          className="fill-current"
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: "18px",
            fontWeight: 500,
            letterSpacing: "0.12em",
          }}
        >
          {logo.name}
        </text>
      </svg>
    </div>
  );
}

export function LogoMarquee({ logos }: LogoMarqueeProps) {
  const duplicated = [...logos, ...logos];

  return (
    <div className="group relative overflow-hidden border-y border-border py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
      <div
        className={cn(
          "flex min-w-max animate-marquee items-center gap-6 will-change-transform",
          "group-hover:[animation-play-state:paused]",
        )}
      >
        {duplicated.map((logo, index) => (
          <Logo key={`${logo.name}-${index}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}
