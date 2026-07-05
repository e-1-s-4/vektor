"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ScrollRevealProps } from "@/lib/types";

export function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={
        prefersReducedMotion
          ? {
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { duration: 0.25, delay },
              },
            }
          : fadeUp
      }
      transition={
        prefersReducedMotion
          ? undefined
          : {
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
              delay,
            }
      }
    >
      {children}
    </motion.div>
  );
}
