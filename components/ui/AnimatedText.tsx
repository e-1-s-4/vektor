"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { AnimatedTextProps } from "@/lib/types";

export function AnimatedText({
  lines,
  typingSpeed = 35,
  pauseBetweenLines = 800,
  loop = true,
  className,
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeLine, setActiveLine] = useState(0);
  const [activeChar, setActiveChar] = useState(0);
  const [visibleLines, setVisibleLines] = useState<string[]>(
    prefersReducedMotion ? [...lines] : Array.from({ length: lines.length }, () => ""),
  );
  const [cursorVisible, setCursorVisible] = useState(true);

  const fullText = useMemo(() => lines.join(" "), [lines]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleLines([...lines]);
      return;
    }

    const cursorTimer = window.setInterval(() => {
      setCursorVisible((current) => !current);
    }, 520);

    return () => window.clearInterval(cursorTimer);
  }, [lines, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    if (activeLine >= lines.length) {
      if (!loop) {
        return;
      }

      const resetTimer = window.setTimeout(() => {
        setVisibleLines(Array.from({ length: lines.length }, () => ""));
        setActiveLine(0);
        setActiveChar(0);
      }, 1200);

      return () => window.clearTimeout(resetTimer);
    }

    const line = lines[activeLine];

    if (activeChar <= line.length) {
      const typingTimer = window.setTimeout(() => {
        setVisibleLines((current) => {
          const next = [...current];
          next[activeLine] = line.slice(0, activeChar);
          return next;
        });
        setActiveChar((current) => current + 1);
      }, typingSpeed);

      return () => window.clearTimeout(typingTimer);
    }

    const nextLineTimer = window.setTimeout(() => {
      setActiveLine((current) => current + 1);
      setActiveChar(0);
    }, pauseBetweenLines);

    return () => window.clearTimeout(nextLineTimer);
  }, [
    activeChar,
    activeLine,
    lines,
    loop,
    pauseBetweenLines,
    prefersReducedMotion,
    typingSpeed,
  ]);

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "space-y-2 font-mono text-sm leading-6 text-text-primary",
          className,
        )}
      >
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label={fullText}
      className={cn("space-y-2 font-mono text-sm leading-6 text-text-primary", className)}
    >
      {lines.map((line, index) => {
        const isCurrentLine = index === activeLine && activeLine < lines.length;

        return (
          <p key={line} className="min-h-[1.5rem]">
            {visibleLines[index]}
            {isCurrentLine ? (
              <span
                aria-hidden="true"
                className={cn(
                  "ml-1 inline-block h-[1em] w-[1px] translate-y-[2px] bg-accent transition-opacity",
                  cursorVisible ? "opacity-100" : "opacity-0",
                )}
              />
            ) : null}
          </p>
        );
      })}
    </div>
  );
}
