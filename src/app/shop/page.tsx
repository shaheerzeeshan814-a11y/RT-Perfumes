import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Shop All Perfumes",
  description: "Explore the RT Perfumes collection. Enquire directly for sizes, prices and availability.",
};

export default function ShopPage() {
  return (
    <PageWrapper>
      <main className="inner-route">
        <section className="inner-hero shop-hero">
          <img src="/images/day-by-remvella.avif" alt="Day By Remvella by RT Perfumes" />
          <div className="inner-hero-shade" />
          <div className="inner-hero-copy">
            <span className="eyebrow">THE RT COLLECTION · 01 / 02</span>
            <h1>The fragrance<br /><em>wardrobe.</em></h1>
            <p>Two signature expressions. One house of fragrance.</p>
          </div>
          <span className="inner-hero-index">RT / PERFUMES</span>
        </section>
        <section className="catalogue-route">
          <div className="catalogue-route-heading"><span>THE CURRENT EDIT</span><p>Every fragrance is available by direct enquiry. We will confirm the current sizes, pricing and availability with you.</p></div>
          {PRODUCTS.map((product, index) => (
            <article className={`catalogue-row ${index % 2 ? "catalogue-reverse" : ""}`} key={product.id}>
              <a className="catalogue-image" href={`/shop/${product.slug}`}>
                <img src={product.image} alt={product.name} />
                <span>{String(index + 1).padStart(2, "0")} / RT</span><b><ArrowUpRight /></b>
              </a>
              <div className="catalogue-info">
                <span className="eyebrow">{product.collection === "him" ? "FOR HIM" : "FOR HER"} · {product.id.toUpperCase()}</span>
                <h2>{product.name.split(" By ")[0]} <em>By</em><br />{product.name.split(" By ")[1]}</h2>
                <p>{product.description}</p>
                <a href={`/shop/${product.slug}`} className="catalogue-detail">EXPLORE FRAGRANCE <ArrowUpRight size={15} /></a>
              </div>
            </article>
          ))}
          <div className="catalogue-note"><span>ENQUIRE FOR CURRENT DETAILS</span><p>For prices, sizes and availability, speak directly with RT Perfumes.</p><a href="https://wa.me/923143004002" target="_blank" rel="noreferrer">WHATSAPP THE HOUSE <ArrowUpRight size={14} /></a></div>
        </section>
      </main>
    </PageWrapper>
  );
}
