import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { enquiryWhatsAppUrl } from "@/lib/whatsapp";

export function CollectionEditorialPage({collection,title,subtitle,image}:{collection:"him"|"her";title:string;subtitle:string;image:string}){
 const products=PRODUCTS.filter(p=>p.collection===collection);
 const item=products[0];
 return <main className="inner-route">
  <section className={`inner-hero collection-route-hero ${collection}`}>
   <img src={image} alt={`RT Perfumes ${title} collection`}/><div className="inner-hero-shade"/>
   <div className="inner-hero-copy"><span className="eyebrow">{collection==="him"?"THE MASCULINE EDIT":"THE FEMININE EDIT"} · RT PERFUMES</span><h1>{title}<br/><em>collection.</em></h1><p>{subtitle}</p></div>
   <span className="inner-hero-index">{collection==="him"?"01":"02"} / THE COLLECTIONS</span>
  </section>
  <section className="collection-route-content">
   <div className="collection-route-head"><span>THE SIGNATURES</span><p>A fragrance is personal. Discover the RT signature and find the expression that feels distinctly your own.</p></div>
   {item?<article className="collection-route-product"><div className="route-product-image"><img src={item.image} alt={item.name}/><span>{item.id.toUpperCase()}</span></div><div className="route-product-copy"><span className="eyebrow">{item.collection==="him"?"FOR HIM":"FOR HER"} · RT PERFUMES</span><h2>{item.name.split(" By ")[0]} <em>By</em><br/>{item.name.split(" By ")[1]}</h2><p>{item.description}</p><a href={enquiryWhatsAppUrl(item.name)} target="_blank" rel="noreferrer">ENQUIRE ABOUT THIS FRAGRANCE <ArrowUpRight size={15}/></a></div></article>:<p className="route-empty">New signatures are being added to this collection.</p>}
   <a className="route-back-link" href="/shop">VIEW THE FULL COLLECTION <ArrowUpRight size={14}/></a>
  </section>
 </main>;
}
