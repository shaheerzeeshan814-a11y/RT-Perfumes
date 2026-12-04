"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCTS } from "@/data/products";
import { formatPricePKR } from "@/lib/utils";
import { Link } from "@/components/ui/link";

export function Bestsellers() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".rt-featured-item", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out" as any,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full bg-charcoal text-ivory py-32 lg:py-48 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556228578-0d85b6f5fb36?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-[0.08] pointer-events-none" />
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col items-center justify-center text-center mb-20 lg:mb-32">
          <span className="label mb-3 block">FEATURED — NOT A BESTSELLER LIST</span>
          <h2 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-4xl lg:text-6xl leading-none mb-6">
            Featured Fragrances
          </h2>
          <p className="text-sm text-champagne/60 max-w-[460px] mx-auto leading-relaxed">
            RT Perfumes does not publish bestseller rankings until supplied by
            the house. The selections below are featured placeholders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="rt-featured-item flex flex-col gap-6">
              <div className="flex items-center gap-4 mb-2">
                <div
                  className="w-2 h-24 bg-gradient-to-b from-rose-gold via-transparent to-rose-gold"
                />
                <span className="text-xs font-body uppercase tracking-widest text-rose-gold">
                  Featured placeholder
                </span>
              </div>
              <h3 className="font-display font-semibold italic text-champagne text-2xl lg:text-3xl leading-tight">
                {product.name}
              </h3>
              <p className="text-sm text-champagne/60 font-body leading-relaxed">
                {product.fragranceFamily} · {product.sizes.map((s) => s.ml).join(" · ")}ml
              </p>
              <div className="mt-auto">
                <span className="font-display font-semibold text-ivory text-lg">
                  {formatPricePKR(product.sizes[0].price)} PKR
                </span>
                <br />
                <Link
                  href={`https://wa.me/+923143004002?text=${encodeURIComponent(
                    `Assalam-o-Alaikum, I would like to enquire about ${product.name} from RT Perfumes. Please share its price and availability.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="rose"
                  className="mt-3 inline-block whitespace-nowrap"
                >
                  Enquire via WhatsApp
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
