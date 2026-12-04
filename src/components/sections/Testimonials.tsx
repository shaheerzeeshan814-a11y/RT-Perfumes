"use client";

import * as React from "react";

export function Testimonials() {
  return (
    <section className="w-full bg-obsidian text-ivory py-32 lg:py-48">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="label mb-3 block">CUSTOMER VOICES</span>
          <h2 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-4xl lg:text-5xl leading-none mb-10">
            What our clients say
          </h2>
          <div className="relative h-64 max-w-[720px] mx-auto">
            {/* Genuine testimonials are hidden until supplied by RT Perfumes.
                 Do not generate fake reviews, names, or ratings. */}
            <div
              className="absolute inset-0 flex items-center justify-center border border-dashed border-white/10 rounded-[2px] bg-charcoal/20"
            >
              <p className="text-xs font-body uppercase tracking-widest text-champagne/40 text-center px-8">
                Customer testimonials will appear here once genuine reviews are
                supplied by RT Perfumes.
              </p>
            </div>
          </div>
          <p className="mt-12 text-xs font-body uppercase tracking-widest text-champagne/40">
            Share your experience with us on WhatsApp at +92 314 3004002.
          </p>
        </div>
      </div>
    </section>
  );
}
