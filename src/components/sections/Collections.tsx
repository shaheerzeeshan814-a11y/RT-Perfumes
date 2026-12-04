"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/components/ui/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const COLLECTIONS = [
  {
    key: "him",
    title: "For Him",
    subtitle: "Oud · Black Glass · Woods · Nocturne",
    description:
      "Deep, dark and atmospheric. A masculine collection built around oud, smoked resins and black amber.",
    href: "/him",
    cta: "Explore For Him",
    bg: "bg-charcoal",
    accent: "border-champagne/20",
  },
  {
    key: "her",
    title: "For Her",
    subtitle: "Rose · Champagne · Blush · Floral",
    description:
      "Elegant and expressive. A refined floral language with rose, peony and a whisper of champagne accord.",
    href: "/her",
    cta: "Explore For Her",
    bg: "bg-obsidian/60",
    accent: "border-rose-gold/25",
  },
];

export function Collections() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = Array.from(
        document.querySelectorAll<HTMLElement>(".rt-collection-panel")
      );
      panels.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 60,
          duration: 1.2,
          delay: i * 0.2,
          ease: "power3.out" as any,
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full bg-obsidian text-ivory py-32 lg:py-48 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          {COLLECTIONS.map((col) => (
            <div
              key={col.key}
              className={cn(
                "rt-collection-panel relative group flex flex-col justify-between min-h-[560px] lg:min-h-[700px] rounded-[2px] border border-white/5 overflow-hidden transition-all duration-700 hover:border-white/20",
                col.bg
              )}
            >
              <div className="relative z-10 p-8 lg:p-12">
                <span className="label mb-3">COLLECTION · {col.key.toUpperCase()}</span>
                <h3 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-3xl lg:text-5xl mb-4">
                  {col.title}
                </h3>
                <p className="text-sm md:text-base text-champagne/60 font-body leading-relaxed max-w-[380px]">
                  {col.description}
                </p>
                <div className="mt-8 flex items-center gap-2">
                  <Link href={col.href} variant="rose" className="whitespace-nowrap">
                    {col.cta}
                  </Link>
                  <span className="w-3 h-3 bg-rose-gold rounded-full opacity-70 group-hover:scale-110 transition-transform" />
                </div>
              </div>

              {/* Editorial image placeholder */}
              <div
                className={cn(
                  "absolute inset-0 z-0 bg-gradient-to-b from-transparent via-black/40 to-black opacity-80 group-hover:opacity-70 transition-opacity duration-1000",
                  col.key === "him" ? "from-champagne/5 via-black/50 to-black" : "from-rose-gold/10 via-transparent to-black"
                )}
              >
                <div
                  className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599386835352-987d1072b5f5?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-10 group-hover:opacity-15 transition-opacity duration-2000 scale-105 group-hover:scale-100"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 lg:mt-28 border-t border-white/5 pt-16 text-center">
        <p className="text-xs font-body uppercase tracking-widest text-champagne/40">
          Temporary editorial imagery — to be replaced with RT Perfumes
          collection photography.
        </p>
      </div>
    </section>
  );
}
