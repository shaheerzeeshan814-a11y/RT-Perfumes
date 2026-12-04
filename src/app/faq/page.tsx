import { Metadata } from "next";
import { FAQ } from "@/components/sections/FAQ";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "FAQ — RT Perfumes",
  description: "Frequently asked questions about RT Perfumes. Ordering, availability, collections, prices, delivery and assistance via WhatsApp.",
};

export default function FAQPage() {
  return (
    <PageWrapper className="bg-charcoal">
      <section className="py-24 lg:py-40 border-b border-white/5">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <span className="label mb-6 block">RT PERFUMES · ASSISTANCE</span>
          <h1 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-5xl lg:text-7xl leading-none mb-4">
            Frequently Asked
          </h1>
          <p className="text-base text-champagne/60 font-body leading-relaxed mb-16 max-w-[560px]">
            Ordering, availability, collections, prices, delivery and customer
            assistance.
          </p>
          <FAQ />
        </div>
      </section>
    </PageWrapper>
  );
}
