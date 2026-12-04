"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Link } from "@/components/ui/link";
import { Button } from "@/components/ui/button";

export function FinalConversion() {
  return (
    <section className="w-full bg-obsidian text-ivory py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black" />
      <div className="max-w-[900px] mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center justify-center text-center">
        <div className="w-px h-24 bg-champagne/20 mx-auto mb-16 lg:mb-24" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="label mb-6 block">THE FINAL NOTE</span>
          <h2 className="font-display font-semibold italic tracking-tight leading-[1.0] text-champagne text-4xl md:text-5xl lg:text-6xl leading-none mb-10">
            Your next signature fragrance awaits.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/shop" variant="rose" size="lg" className="whitespace-nowrap">
              Discover Your Signature
            </Button>
            <a
              href="https://wa.me/+923143004002?text=Assalam-o-Alaikum%2C%20I%20would%20like%20to%20discover%20my%20signature%20fragrance%20from%20RT%20Perfumes.%20Please%20guide%20me."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded border border-rose-gold text-rose-gold text-xs font-body uppercase tracking-widest font-semibold hover:bg-rose-gold hover:text-obsidian transition-colors whitespace-nowrap"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
