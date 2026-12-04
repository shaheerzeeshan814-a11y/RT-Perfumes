"use strict";

import * as React from "react";
import { cn } from "@/lib/utils";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

/**
 * WhatsApp icon (inline SVG) — used where lucide-react's WhatsApp icon is
 * unavailable in this install.
 */
export function WhatsAppIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
      {...props}
    >
      <path d="M22 12c0-4.714-3.82-8.536-8.536-8.536S4.928 7.286 4.928 12 8.748 20.536 13.464 20.536 22 16.714 22 12Z" />
      <path d="M16.5 12.75c-.313 0-.626-.13-.854-.358l-2.868-2.868c-.456-.456-.456-1.206 0-1.662s1.206-.456 1.662 0l2.868 2.868c.228.228.358.54.358.854s-.13.626-.358.854c-.229.228-.541.358-.854.358Z" />
      <circle cx="12" cy="13" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Instagram icon (inline SVG).
 */
export function InstagramIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
