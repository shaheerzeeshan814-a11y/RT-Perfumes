"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

const BENEFITS = [
  {
    title: "Order via WhatsApp",
    body:
      "Place your order directly with our team on WhatsApp at +92 314 3004002. Personal assistance, no checkout required.",
  },
  {
    title: "Priced in PKR",
    body:
      "All fragrances are quoted in Pakistani Rupees (PKR), confirmed at the time of your enquiry based on current availability.",
  },
  {
    title: "Two Collections",
    body:
      "RT Perfumes offers two principal collections — For Him and For Her — each with its own distinct art direction and olfactory language.",
  },
  {
    title: "Bottle Sizes",
    body:
      "Fragrances are offered in considered sizes (typically 50ml and 100ml). Confirm available sizes with our team when you order.",
  },
  {
    title: "Direct from the House",
    body:
      "Buy directly from RT Perfumes. Every enquiry is answered by the brand, not a third-party marketplace.",
  },
  {
    title: "Luxury Presentation",
    body:
      "Each fragrance is presented in weighted glass with a rose-gold cap — designed to be kept and displayed.",
  },
];

export function Benefits() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".rt-benefit", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out" as any,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full bg-obsidian text-ivory py-32 lg:py-48">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-20 lg:mb-28">
          <div>
            <span className="label mb-3 block">THE RT DIFFERENCE</span>
            <h2 className="font-display font-semibold italic tracking-tight leading-[1.1] text-champagne text-4xl lg:text-5xl leading-tight">
              Why choose RT Perfumes
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {BENEFITS.map((benefit, i) => (
            <div
              key={benefit.title}
              className={cn(
                "rt-benefit border border-white/5 rounded-[2px] p-8 lg:p-10 bg-charcoal/20 transition-all duration-700 hover:border-rose-gold/30 group"
              )}
            >
              <div
                className="w-10 h-10 rounded border border-rose-gold/40 flex items-center justify-center mb-6 group-hover:bg-rose-gold group-hover:text-obsidian transition-all duration-700"
              >
                <span className="text-[0.85rem]">{i + 1}</span>
              </div>
              <h3 className="font-display font-semibold tracking-tight text-champagne text-lg lg:text-xl mb-4 leading-tight">
                {benefit.title}
              </h3>
              <p className="text-sm text-champagne/60 font-body leading-relaxed">
                {benefit.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
