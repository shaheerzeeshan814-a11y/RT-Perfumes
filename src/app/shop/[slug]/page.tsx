"use client";

import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import { formatPricePKR } from "@/lib/utils";
import { orderWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { cn } from "@/lib/utils";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const dynamic = "force-dynamic";

export default function ProductPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) return notFound();

  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [mainImage, setMainImage] = useState(product.gallery[0]);
  const [isOrdering, setIsOrdering] = useState(false);

  const price = product.sizes.find((s) => s.ml === selectedSize.ml)?.price;

  useEffect(() => {
    if (product.gallery[0]) setMainImage(product.gallery[0]);
  }, [product]);

  const whatsAppUrl = orderWhatsAppUrl({
    productName: product.name,
    size: `${selectedSize.ml}ml`,
    price: price ?? undefined,
  });

  return (
    <PageWrapper>
      <section className="py-16 lg:py-24 border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <nav className="flex items-center gap-2 mb-12 lg:mb-16">
            <Link href="/shop" variant="ghost" className="text-xs">
              Shop All
            </Link>
            <span className="w-px h-3 bg-champagne/20 mx-1" />
            <span className="text-xs text-champagne/50 uppercase tracking-widest">
              {product.name}
            </span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Gallery */}
            <div className="flex flex-col gap-6">
              <div className="relative h-[600px] lg:h-[700px] rounded-[2px] border border-white/5 overflow-hidden bg-charcoal/30">
                <Image
                  src={mainImage}
                  alt={`${product.name} — ${product.fragranceFamily}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 flex flex-col gap-2">
                  <span className="label text-[0.65rem] block">
                    {product.collection.replace(/^./, (c) => c.toUpperCase())}
                  </span>
                  <h2 className="font-display font-semibold italic text-champagne text-2xl lg:text-3xl leading-tight">
                    {product.name}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(img)}
                    className={cn(
                      "aspect-square rounded-[2px] border border-white/10 overflow-hidden bg-charcoal/30 transition-all hover:border-rose-gold/50",
                      mainImage === img ? "border-rose-gold" : ""
                    )}
                  >
                    <Image
                      src={img}
                      alt=""
                      fill
                      className="object-cover opacity-60 hover:opacity-100 transition-opacity"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-8">
              <div className="flex items-baseline gap-2">
                <span className="font-display font-semibold text-champagne text-sm md:text-base italic">
                  {product.name}
                </span>
                <span className="text-xs text-champagne/50 uppercase tracking-widest">
                  {product.sizes.map((s) => s.ml).join(" · ")}ml
                </span>
              </div>

              <p className="text-xs md:text-sm text-champagne/60 font-body leading-relaxed">
                {product.description}
              </p>

              <div className="border-t border-white/5 pt-8 flex flex-col gap-6">
                <div>
                  <h3 className="text-xs font-body uppercase tracking-widest text-champagne/50 mb-4">
                    Sizes &amp; Prices
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {product.sizes.map((size) => {
                      const p = product.sizes.find((s) => s.ml === size.ml)!
                      const active = size.ml === selectedSize.ml;
                      return (
                        <button
                          key={size.ml}
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            "px-5 py-3 rounded border text-xs font-body uppercase tracking-widest transition-all duration-500",
                            active
                              ? "border-rose-gold bg-rose-gold text-obsidian"
                              : "border-white/10 text-champagne/60 hover:border-rose-gold/50 hover:text-ivory"
                          )}
                        >
                          {size.ml}ml
                          <span className="ml-2 font-display font-semibold text-sm">
                            {formatPricePKR(p.price)}
                          </span>
                          <span className="text-xs text-champagne/40">PKR</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {product.notes && (
                  <div className="border-t border-white/5 pt-8">
                    <h3 className="text-xs font-body uppercase tracking-widest text-champagne/50 mb-4">
                      Fragrance Notes
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      {(["top", "middle", "base"] as const).map((tier) => (
                        <div key={tier} className="flex flex-col gap-1">
                          <span className="text-[0.65rem] font-body uppercase tracking-widest text-champagne/40">
                            {tier.charAt(0).toUpperCase() + tier.slice(1)} notes
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {product.notes![tier].map((note, i) => (
                              <span
                                key={i}
                                className="text-[0.75rem] text-champagne/60 border-b border-b-white/5 pb-0.5"
                              >
                                {note}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-baseline gap-1 pt-2">
                  <span className="font-display font-semibold text-ivory text-lg lg:text-xl">
                    {formatPricePKR(price ?? product.sizes[0].price)}
                  </span>
                  <span className="text-xs text-champagne/50">PKR</span>
                </div>
              </div>

              <div className="mt-auto border-t border-white/5 pt-8">
                <Button
                  variant="rose"
                  size="lg"
                  onClick={() => {
                    setIsOrdering(true);
                    setTimeout(() => {
                      window.open(whatsAppUrl, "_blank");
                      setIsOrdering(false);
                    }, 100);
                  }}
                  disabled={isOrdering}
                  className="w-full lg:w-auto whitespace-nowrap"
                >
                  {isOrdering ? "Opening WhatsApp…" : "Order via WhatsApp"}
                </Button>
                <p className="mt-4 text-xs text-champagne/40 text-center">
                  Opens a prefilled enquiry for <strong>{product.name}</strong>{" "}
                  ({selectedSize.ml}ml) on WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
