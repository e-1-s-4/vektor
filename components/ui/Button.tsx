"use client";

import { Children, cloneElement, isValidElement, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { AsChildProps, ButtonProps, ButtonSize, ButtonVariant } from "@/lib/types";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-accent bg-accent text-background shadow-[0_0_0_0_rgba(232,184,75,0)] hover:brightness-110 hover:shadow-accent",
  ghost: "border border-border bg-transparent text-text-primary hover:bg-surface",
  outline: "border border-accent bg-transparent text-accent hover:bg-accent-dim",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[11px]",
  md: "h-11 px-5 text-[11px]",
  lg: "h-14 px-7 text-xs",
};

const baseClasses =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full font-mono uppercase tracking-[0.22em] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40";

function getButtonClasses(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

function renderAsChild(children: AsChildProps["children"], className: string) {
  if (!isValidElement(children)) {
    return children;
  }

  return cloneElement(children, {
    className: cn(children.props.className, className),
  });
}

export function Button({
  variant = "primary",
  size = "md",
  asChild = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = getButtonClasses(variant, size, className);

  if (asChild) {
    const child = Children.only(children) as AsChildProps["children"];
    return renderAsChild(child, classes);
  }

  return (
    <button
      className={classes}
      type={type as ButtonHTMLAttributes<HTMLButtonElement>["type"]}
      {...props}
    >
      {children}
    </button>
  );
}
