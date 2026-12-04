"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NextLink from "next/link";
import { formatPricePKR } from "@/lib/utils";
import { PRODUCTS } from "@/data/products";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";

export function FeaturedFragrances() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".rt-product-card", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out" as any,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full bg-obsidian text-ivory py-32 lg:py-48">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-20 lg:mb-28">
          <div>
            <span className="label mb-3 block">EDITION · SIGNATURE</span>
            <h2 className="font-display font-semibold italic tracking-tight leading-[1.1] text-champagne text-4xl lg:text-6xl leading-tight">
              Featured Fragrances
            </h2>
          </div>
          <Link href="/shop" variant="rose" className="whitespace-nowrap">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {PRODUCTS.map((product) => (
            <NextLink
              key={product.id}
              href={`/shop/${product.slug}`}
              className="group block"
            >
              <div
                className={[
                  "rt-product-card relative flex flex-col h-full border border-white/5 rounded-[2px] bg-charcoal/30 p-8 lg:p-10 transition-all duration-700 hover:border-rose-gold/40 hover:bg-charcoal/50",
                  product.isPlaceholder ? "border-dashed border-rose-gold/30" : "",
                ].join(" ")}
              >
                <div className="relative h-64 lg:h-72 mb-8 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-champagne/10 flex items-center justify-center"
                  >
                    <span className="text-[0.6rem] font-body uppercase tracking-widest text-champagne/40">
                      Editorial image
                    </span>
                  </div>
                  <img
                    src={product.image}
                    alt={`${product.name} — editorial fragrance photography`}
                    className="w-full h-full object-cover opacity-0 group-hover:opacity-60 transition-opacity duration-1500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {product.isPlaceholder && (
                  <span className="absolute top-4 left-4 z-20 text-[0.65rem] font-body uppercase tracking-widest text-rose-gold bg-rose-gold/10 px-3 py-1 border border-rose-gold/20 rounded">
                    Temporary placeholder
                  </span>
                )}

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-display font-semibold text-champagne text-sm md:text-base italic">
                    {product.name}
                  </span>
                  <span className="text-xs text-champagne/50 uppercase tracking-wider">
                    {product.sizes.map((s) => s.ml).join(" · ")}ml
                  </span>
                </div>
                <p className="text-xs md:text-sm text-champagne/60 font-body leading-relaxed mb-6 line-clamp-2">
                  {product.description}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-semibold text-ivory text-sm md:text-base">
                      {formatPricePKR(product.sizes[0].price)}
                    </span>
                    <span className="text-xs text-champagne/50">PKR</span>
                  </div>
                  <Button
                    href={`https://wa.me/+923143004002?text=${encodeURIComponent(
                      `Assalam-o-Alaikum, I would like to enquire about ${product.name} from RT Perfumes. Please share its price and availability.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="sm"
                    className="whitespace-nowrap px-4 py-2"
                  >
                    Enquire on WhatsApp
                  </Button>
                </div>
              </div>
            </NextLink>
          ))}
        </div>

        <div className="mt-16 lg:mt-24 text-center">
          <p className="text-xs font-body uppercase tracking-widest text-champagne/40 max-w-[560px] mx-auto leading-relaxed">
            All products, prices and descriptions shown are temporary
            placeholders. They will be replaced with the official RT Perfumes
            catalogue once supplied. Prices are in PKR and confirmed via
            WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
