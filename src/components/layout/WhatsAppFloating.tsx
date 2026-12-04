"use strict";

import * as React from "react";
import { ArrowUpRightFromSquare } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function WhatsAppFloating() {
  return (
    <a
      href="https://wa.me/+923143004002?text=Assalam-o-Alaikum%2C%20I%20would%20like%20to%20enquire%20about%20RT%20Perfumes.%20Please%20share%20the%20catalogue%20and%20prices."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp RT Perfumes"
      className={cn(
        "fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full bg-rose-gold text-obsidian flex items-center justify-center shadow-[0_10px_30px_-10px_rgba(185,140,115,0.45)] hover:bg-champagne hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rose-gold/50 md:w-[56px] md:h-[56px] md:items-center md:justify-between md:px-5 md:gap-3",
        "group"
      )}
    >
      <div className="flex items-center justify-center w-full h-full">
        <WhatsAppIcon size={22} className="shrink-0" />
      </div>
      <span className="absolute -right-8 top-1/2 -translate-y-1/2 hidden md:block text-xs font-body uppercase tracking-widest font-semibold text-ivory whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        WhatsApp Us
      </span>
      <ArrowUpRightFromSquare size={12} className="absolute top-3 right-3 text-white/60 group-hover:text-ivory transition-colors opacity-0 group-hover:opacity-100" />
    </a>
  );
}
