"use strict";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size"> {
  variant?: "default" | "rose" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
}

function Button({
  className,
  variant = "default",
  size = "md",
  href,
  target,
  rel,
  ...props
}: ButtonProps) {
  const variants = {
    default: "bg-ivory text-obsidian hover:bg-rose-gold hover:text-obsidian transition-colors",
    rose:
      "bg-rose-gold text-obsidian hover:bg-champagne hover:text-obsidian transition-colors",
    ghost:
      "text-ivory hover:text-rose-gold hover:bg-rose-gold/10 transition-all",
    outline:
      "border border-rose-gold/40 text-ivory hover:bg-rose-gold hover:text-obsidian transition-all",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const base = cn(
    "inline-flex items-center justify-center rounded font-body uppercase tracking-widest text-[0.75rem] font-semibold disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className
  );

  const rest = props as Record<string, unknown>;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} {...rest} className={base} />
    );
  }

  return <button {...(rest as Record<string, unknown>)} className={base} />;
}

export { Button };
