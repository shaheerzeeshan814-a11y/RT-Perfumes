"use client";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { enquiryWhatsAppUrl } from "@/lib/whatsapp";
import { PageWrapper } from "@/components/layout/PageWrapper";

export default function ProductPage(){
 const params=useParams<{slug:string}>();
 const product=PRODUCTS.find(p=>p.slug===params.slug);
 if(!product)return notFound();
 return <PageWrapper><main className="inner-route detail-route">
  <a href="/shop" className="detail-back"><ArrowLeft size={14}/> BACK TO THE COLLECTION</a>
  <section className="detail-layout">
   <div className="detail-image"><img src={product.image} alt={product.name}/><span>{product.id.toUpperCase()} / RT PERFUMES</span></div>
   <div className="detail-copy"><span className="eyebrow">{product.collection==="him"?"FOR HIM":"FOR HER"} · THE RT COLLECTION</span><h1>{product.name.split(" By ")[0]} <em>By</em><br/>{product.name.split(" By ")[1]}</h1><p>{product.description}</p><div className="detail-rule"/><div className="detail-facts"><span>PRODUCT INFORMATION</span><p>For fragrance details, available sizes and current pricing, contact the house directly.</p></div><a className="detail-enquire" href={enquiryWhatsAppUrl(product.name)} target="_blank" rel="noreferrer"><MessageCircle size={16}/> ENQUIRE ON WHATSAPP <ArrowUpRight size={15}/></a><small>No online payment required. Availability and pricing are confirmed directly by RT Perfumes.</small></div>
  </section>
 </main></PageWrapper>
}
