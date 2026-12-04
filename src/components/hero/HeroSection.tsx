"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { BottleScene } from "@/components/hero/BottleScene";
import { Link } from "@/components/ui/link";
import { Button } from "@/components/ui/button";
import { isMobile } from "@/lib/utils";

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: "easeOut" as any, delay: 0.4 },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: "easeOut" as any, delay: 0.9 },
  },
};

export function HeroSection() {
  const isMobileView = typeof window !== "undefined" && isMobile();

  return (
    <section className="relative w-full h-[100vh] min-h-[700px] bg-obsidian overflow-hidden">
      {/* 3D hero bottle */}
      <div className="absolute inset-0 z-0">
        <BottleScene />
      </div>

      {/* Overlay content */}
      <div className="relative z-20 w-full h-full flex flex-col justify-between px-6 lg:px-12 pt-20 pb-12">
        <div className="flex flex-col justify-center h-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="max-w-[720px]"
          >
            <span className="label mb-3 block">RT PERFUMES — SIGNATURE</span>
            <h1
              className={[
                "font-display font-semibold tracking-tight leading-[0.95] text-champagne",
                isMobileView ? "text-5xl md:text-7xl" : "text-6xl lg:text-8xl",
              ].join(" ")}
            >
              Where Elegance Becomes Identity.
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-champagne/70 font-body leading-relaxed max-w-[480px]">
              More than a fragrance. An expression of presence, individuality
              and timeless sophistication.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/shop" variant="rose" size="lg" className="whitespace-nowrap">
                Discover the Collection
              </Button>
              <Button href="/story" variant="ghost" size="lg" className="whitespace-nowrap">
                Explore Our Story
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="flex items-end justify-between w-full px-4"
        >
          <span className="text-xs font-body uppercase tracking-widest text-champagne/50">
            Scroll to explore
          </span>
          <div className="w-px h-8 bg-champagne/30 mx-2" />
          <span className="text-xs font-body uppercase tracking-widest text-champagne/50">
            Maison · Est. RT
          </span>
        </motion.div>
      </div>
    </section>
  );
}
