"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

export function BrandManifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 60,
        duration: 1.4,
        ease: "power3.out" as any,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full bg-obsidian text-ivory py-32 lg:py-48"
    >
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative">
        <hr className="divider mb-20" />
        <h2
          ref={headlineRef}
          className={[
            "font-display font-semibold italic tracking-tight leading-[0.85] text-champagne",
            "text-5xl md:text-7xl lg:text-9xl xl:text-[8rem]",
          ].join(" ")}
        >
          Some fragrances are worn.
        </h2>
        <h2
          ref={headlineRef}
          className={[
            "font-display font-semibold italic tracking-tight leading-[0.85] text-champagne",
            "mt-6 text-5xl md:text-7xl lg:text-9xl xl:text-[8rem]",
          ].join(" ")}
        >
          Others become part of your identity.
        </h2>
        <hr className="divider mt-24 mb-12" />
        <p className="text-base md:text-lg text-champagne/60 font-body leading-relaxed max-w-[460px] tracking-wide">
          RT Perfumes is not simply worn — it is adopted. A signature that
          outlasts the moment, a quiet declaration of who you are when no one
          is watching.
        </p>
      </div>
    </section>
  );
}
