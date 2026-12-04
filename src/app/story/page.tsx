import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story — RT Perfumes",
  description: "The story of RT Perfumes, a luxury fragrance house from Pakistan. Where elegance becomes identity.",
};

import { PageWrapper } from "@/components/layout/PageWrapper";

export default function StoryPage() {
  return (
    <PageWrapper className="bg-charcoal">
      <section className="py-24 lg:py-40 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617766778157-58096829b0c8?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-[0.10] pointer-events-none" />
        <div className="max-w-[900px] mx-auto px-6 lg:px-12 relative z-10">
          <span className="label mb-6 block">RT PERFUMES · MAISON</span>
          <h1 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-5xl lg:text-7xl leading-none mb-10">
            A house built on presence.
          </h1>
          <p className="text-base md:text-lg text-champagne/60 font-body leading-relaxed mb-12 max-w-[620px]">
            RT Perfumes began with the belief that a fragrance should not
            announce you — it should become you. Each composition is an
            exercise in restraint, balancing depth with discretion so the
            wearer remains the focus.
          </p>
          <p className="text-base md:text-lg text-champagne/60 font-body leading-relaxed max-w-[620px]">
            From the weight of the glass to the quiet of the bottle, every
            detail is considered. RT Perfumes is offered by private enquiry in
            Pakistan, priced in PKR, and ordered directly via WhatsApp.
          </p>
          <div className="mt-16 flex items-center gap-4 text-sm text-champagne/50">
            <span className="w-px h-4 bg-champagne/30" />
            <span>Karachi, Pakistan</span>
            <span className="w-px h-4 bg-champagne/30 mx-2" />
            <span>Orders via WhatsApp: +92 314 3004002</span>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
