"use strict";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface EmblemProps {
  size?: number | string;
  className?: string;
  fill?: string;
}

/**
 * RT Perfumes brand emblem.
 * Temporary editorial mark. Replace with the official supplied logo by placing
 * an SVG at public/logo.svg and importing it here.
 */
export function Emblem({
  size = 40,
  className,
  fill = "currentColor",
}: EmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("block shrink-0", className)}
      aria-label="RT Perfumes emblem"
      role="img"
    >
      <defs>
        <linearGradient id="rt-emblem-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#B98C73" />
          <stop offset="1" stopColor="#D7BEA2" />
        </linearGradient>
      </defs>
      {/* Outer refined frame */}
      <path
        d="M32 2c16.6 0 30 13.4 30 30s-13.4 30-30 30S2 48.6 2 32 15.4 2 32 2ZM32 4c15.4 0 28 12.6 28 28s-12.6 28-28 28S4 47.4 4 32 16.6 4 32 4Z"
        stroke="url(#rt-emblem-gradient)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
      />
      <path
        d="M32 2c16.6 0 30 13.4 30 30s-13.4 30-30 30S2 48.6 2 32 15.4 2 32 2ZM32 4c15.4 0 28 12.6 28 28s-12.6 28-28 28S4 47.4 4 32 16.6 4 32 4Z"
        stroke="url(#rt-emblem-gradient)"
        strokeWidth="1"
        opacity={0.35}
      />
      {/* RT monogram */}
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fontFamily="var(--font-cormorant), 'Cormorant Garamond', serif"
        fontSize={22}
        fontWeight="600"
        letterSpacing="-0.03em"
        fill={fill}
        style={{ userSelect: "none" }}
      >
        RT
      </text>
    </svg>
  );
}
