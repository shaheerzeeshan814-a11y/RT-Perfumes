"use client";

import * as React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="w-full bg-charcoal text-ivory py-32 lg:py-48">
      <div className="max-w-[800px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center text-center mb-20 lg:mb-28">
          <span className="label mb-3 block">FREQUENTLY ASKED</span>
          <h2 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-4xl lg:text-5xl leading-none">
            Questions &amp; Assistance
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="border border-white/5 rounded-[2px] bg-obsidian/40 transition-all duration-500"
              >
                <button
                  onClick={() =>
                    setOpenId(isOpen ? null : faq.id)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-8 py-6 text-left text-sm md:text-base font-body text-champagne/70 hover:text-ivory focus:outline-none transition-colors group"
                >
                  <span className="font-medium">{faq.question}</span>
                  <ChevronDown
                    size={16}
                    className={cn(
                      "text-champagne/40 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="overflow-hidden border-t border-white/5 px-8 pb-6 text-sm text-champagne/60 leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 lg:mt-28 border-t border-white/5 pt-16 text-center">
          <p className="text-sm text-champagne/50 leading-relaxed max-w-[560px] mx-auto">
            Still have a question? Message us on WhatsApp at
            <br />
            <a
              href="https://wa.me/+923143004002"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-gold hover:text-champagne transition-colors underline decoration-1px decoration-rose-gold/30"
            >
              +92 314 3004002
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
