import { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { formatPricePKR } from "@/lib/utils";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Shop All Perfumes",
  description: "Browse the RT Perfumes collections — For Him and For Her. Order via WhatsApp in Pakistan. Prices in PKR.",
};

export default function ShopPage() {
  return (
    <PageWrapper>
      <section className="py-20 lg:py-32 border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-20 lg:mb-28">
            <div>
              <span className="label mb-3 block">THE COLLECTIONS</span>
              <h1 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-4xl lg:text-6xl leading-none">
                Shop All Perfumes
              </h1>
            </div>
          </div>
          <p className="text-sm md:text-base text-champagne/60 font-body leading-relaxed max-w-[560px]">
            Explore the RT Perfumes catalogue. All orders are placed directly
            via WhatsApp at +92 314 3004002. Prices are quoted in PKR and
            confirmed at the time of your enquiry.
          </p>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
            {PRODUCTS.map((product) => (
              <a
                key={product.id}
                href={`/shop/${product.slug}`}
                className="block"
              >
                <div className="relative flex flex-col h-full border border-white/5 rounded-[2px] bg-charcoal/30 p-8 lg:p-10 transition-all duration-700 hover:border-rose-gold/40 hover:bg-charcoal/50">
                  <div className="relative h-64 lg:h-72 mb-8 overflow-hidden">
                    <div className="absolute inset-0 bg-champagne/10 flex items-center justify-center">
                      <span className="text-[0.6rem] font-body uppercase tracking-widest text-champagne/40">
                        Editorial image
                      </span>
                    </div>
                    <img
                      src={product.image}
                      alt={`${product.name} — editorial fragrance photography`}
                      className="w-full h-full object-cover opacity-0 group-hover:opacity-70 transition-opacity duration-1500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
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
                    <span className="text-xs font-body uppercase tracking-widest text-rose-gold">
                      Enquire on WhatsApp
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-24 lg:mt-32 border-t border-white/5 pt-16 text-center">
          <p className="text-xs font-body uppercase tracking-widest text-champagne/40 max-w-[560px] mx-auto leading-relaxed">
            All products, prices and descriptions are temporary placeholders.
            They will be replaced with the official RT Perfumes catalogue once
            supplied.
          </p>
        </div>
      </section>
    </PageWrapper>
  );
}
