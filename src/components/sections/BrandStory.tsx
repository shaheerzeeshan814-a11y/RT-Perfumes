"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

export function BrandStory() {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power3.out" as any,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full bg-charcoal text-ivory py-32 lg:py-48 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617766778157-58096829b0c8?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-[0.12] pointer-events-none" />
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div ref={textRef} className="flex flex-col justify-center">
            <span className="label mb-4 block">OUR STORY</span>
            <h2 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-4xl lg:text-6xl leading-none mb-8">
              A house built on presence.
            </h2>
            <p className="text-sm md:text-base text-champagne/60 font-body leading-relaxed mb-8 max-w-[460px]">
              RT Perfumes began with the belief that a fragrance should not
              announce you — it should become you. Each composition is an
              exercise in restraint, balancing depth with discretion so the
              wearer remains the focus.
            </p>
            <div className="divider my-8" />
            <p className="text-sm md:text-base text-champagne/60 font-body leading-relaxed max-w-[460px]">
              From the weight of the glass to the quiet of the bottle, every
              detail is considered. RT Perfumes is available by private
              enquiry in Pakistan.
            </p>
          </div>

          <div className="relative h-[500px] lg:h-[600px]">
            <div
              className={cn(
                "absolute inset-0 rounded-[2px] border border-white/10 overflow-hidden opacity-0 animate-[fadeIn_1.2s_ease-out forwards]",
                "style-[animation-delay:0.6s]"
              )}
            >
              <div
                className="absolute inset-0 bg-gradient-to-tr from-rose-gold/20 via-transparent to-champagne/10"
              />
              <img
                src="https://images.unsplash.com/photo-1609637989260-60b9743b29d8?q=80&w=1600&auto=format&fit=crop"
                alt="RT Perfumes bottle on dark surface, editorial lighting"
                className="w-full h-full object-cover opacity-20"
                loading="lazy"
                decoding="async"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black opacity-60" />
            </div>
          </div>
        </div>

        <div className="mt-24 lg:mt-32 border-t border-white/5 pt-16 text-center">
          <p className="text-xs font-body uppercase tracking-widest text-champagne/40">
            Editorial imagery — to be replaced with RT Perfumes brand
            photography.
          </p>
        </div>
      </div>
    </section>
  );
}
