"use client";

import * as React from "react";

export function Testimonials() {
  return (
    <section className="w-full bg-obsidian text-ivory py-32 lg:py-48">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="label mb-3 block">THE RT EXPERIENCE</span>
          <h2 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-4xl lg:text-5xl leading-none mb-8">
            Made to be remembered.
          </h2>
          <p className="text-sm md:text-base text-champagne/60 font-body leading-relaxed max-w-[560px] mx-auto">
            Two signature expressions, each created to make fragrance a
            personal part of the moments that matter.
          </p>
          <a
            href="https://wa.me/923143004002"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center justify-center border border-rose-gold px-8 py-4 text-xs font-body uppercase tracking-widest text-rose-gold transition-colors hover:bg-rose-gold hover:text-obsidian"
          >
            Discover the collection
          </a>
        </div>
      </div>
    </section>
  );
}
