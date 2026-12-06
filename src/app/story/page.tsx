import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
export const metadata:Metadata={title:"Our Story",description:"Discover the point of view behind RT Perfumes — Where Elegance Becomes Identity."};
export default function StoryPage(){return <PageWrapper><main className="inner-route story-route">
 <section className="story-route-hero"><div className="story-route-copy"><span className="eyebrow">THE HOUSE OF RT · PAKISTAN</span><h1>More than<br/>a fragrance.<br/><em>A feeling.</em></h1><p>RT Perfumes was born from a simple belief — fragrance is a personal language. One that speaks quietly, but stays with you.</p><p>Every signature is an invitation to express yourself with confidence, elegance and intention.</p><a href="/shop">EXPLORE THE COLLECTION <ArrowUpRight size={15}/></a></div><div className="story-route-image"><img src="/images/rt-story.webp" alt="RT Perfumes story still life"/></div></section>
 <section className="story-route-signoff"><span>THE RT POINT OF VIEW</span><h2>Where elegance<br/><em>becomes identity.</em></h2></section>
 </main></PageWrapper>}
