import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { contactWhatsAppUrl } from "@/lib/whatsapp";
import { PageWrapper } from "@/components/layout/PageWrapper";
export const metadata:Metadata={title:"Contact RT Perfumes",description:"Contact RT Perfumes directly on WhatsApp for product enquiries, availability and ordering."};
export default function ContactPage(){return <PageWrapper><main className="inner-route contact-route">
 <section className="contact-route-hero"><span className="eyebrow">DIRECT ENQUIRIES · RT PERFUMES</span><h1>Start with<br/><em>a conversation.</em></h1><p>Ask about the collection, available sizes, current prices or placing an order. The RT team can help you directly on WhatsApp.</p><a href={contactWhatsAppUrl()} target="_blank" rel="noreferrer"><MessageCircle size={17}/> MESSAGE RT PERFUMES <ArrowUpRight size={15}/></a></section>
 <section className="contact-route-details"><div><span>01 / ENQUIRIES</span><h2>WhatsApp</h2><a href={contactWhatsAppUrl()} target="_blank" rel="noreferrer">+92 314 3004002 <ArrowUpRight size={14}/></a></div><div><span>02 / PRODUCT GUIDANCE</span><h2>Product details</h2><p>Our team can guide you through the collection, available sizes, current pricing and ordering.</p></div></section>
 </main></PageWrapper>}
