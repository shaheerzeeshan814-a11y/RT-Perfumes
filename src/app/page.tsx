"use client";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, X, MessageCircle } from "lucide-react";

const WA="https://wa.me/923143004002?text=";
const enquiry=(product?:string)=>WA+encodeURIComponent(product?`Assalam-o-Alaikum, I would like to enquire about ${product} from RT Perfumes. Please share the details and availability.`:"Assalam-o-Alaikum, please share the RT Perfumes catalogue and ordering details.");
function Reveal({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}){
 return <motion.div className={className} initial={{opacity:0,y:38}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.17}} transition={{duration:.85,delay,ease:[.22,.7,.2,1]}}>{children}</motion.div>;
}
function NumberLine({n,children}:{n:string;children:ReactNode}){return <div className="number-line"><span>{n}</span>{children}</div>}

export default function Home(){
 const [menu,setMenu]=useState(false),[scrolled,setScrolled]=useState(false);
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>36);window.addEventListener("scroll",f,{passive:true});f();return()=>window.removeEventListener("scroll",f)},[]);
 const nav=<><a href="#collections" onClick={()=>setMenu(false)}>Collections</a><a href="#fragrances" onClick={()=>setMenu(false)}>The fragrances</a><a href="#house" onClick={()=>setMenu(false)}>The house</a></>;
 return <main className="rt-world" id="top">
  <header className={`world-nav ${scrolled?"scrolled":""}`}>
   <button className="nav-menu-button" aria-label="Toggle navigation" onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button>
   <a className="nav-mark" href="#top"><span>RT</span><small>PERFUMES</small></a>
   <nav className="nav-links">{nav}</nav>
   <a className="nav-order" href={enquiry()} target="_blank" rel="noreferrer"><span>ENQUIRE</span><ArrowUpRight size={15}/></a>
   <AnimatePresence>{menu&&<motion.nav className="nav-mobile" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{nav}<a href={enquiry()} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={14}/></a></motion.nav>}</AnimatePresence>
  </header>

  <section className="world-hero">
   <img className="hero-image" src="/images/rt-hero.webp" alt="RT Perfumes — a fragrance still life"/>
   <div className="hero-overlay"/>
   <div className="hero-topline"><span>THE HOUSE OF RT</span><span>FRAGRANCE / OBJECT / MEMORY</span></div>
   <div className="hero-composition">
    <Reveal><p className="hero-kicker"><i/> WHERE ELEGANCE BECOMES IDENTITY</p></Reveal>
    <Reveal delay={.12}><h1>A presence<br/>that <em>lingers.</em></h1></Reveal>
    <Reveal delay={.24}><p className="hero-description">A signature is not announced.<br/>It is remembered.</p></Reveal>
    <Reveal delay={.32}><a className="hero-discover" href="#collections"><span>DISCOVER THE WORLD OF RT</span><b><ArrowDown size={16}/></b></a></Reveal>
   </div>
   <div className="hero-side-index"><span>01</span><i/><span>THE SIGNATURE EDITION</span></div>
   <div className="hero-bottomline"><span>PAKISTAN</span><span>SCENT AS SELF-EXPRESSION</span><span>EST. RT</span></div>
  </section>

  <section className="manifesto-section">
   <div className="manifesto-meta"><span>AN INTRODUCTION</span><span>01 — 04</span></div>
   <Reveal className="manifesto-content"><h2>Not simply worn.<br/><em>Entirely felt.</em></h2><div className="manifesto-aside"><span className="gold-rule"/><p>There are things that stay after a moment has passed. A feeling. A memory. A trace in the air. RT Perfumes is made for that part of you.</p><a href="#house">THE RT POINT OF VIEW <ArrowUpRight size={14}/></a></div></Reveal>
   <div className="manifesto-watermark" aria-hidden="true">RT</div>
  </section>

  <section className="collection-section" id="collections">
   <div className="section-lead"><span>02 / THE COLLECTIONS</span><h2>Two worlds.<br/><em>One signature.</em></h2><p>Distinct expressions, each with its own presence.</p></div>
   <div className="collection-visuals">
    <a className="collection-visual men-visual" href="/him"><img src="/images/rt-him.webp" alt="Men's fragrance collection"/><span className="visual-shade"/><span className="collection-number">01 / FOR HIM</span><span className="collection-title">Bold<br/><em>by nature.</em></span><span className="collection-link">ENTER THE COLLECTION <ArrowUpRight size={15}/></span><span className="vertical-word">MASCULINE</span></a>
    <a className="collection-visual women-visual" href="/her"><img src="/images/rt-her.webp" alt="Women's fragrance collection"/><span className="visual-shade"/><span className="collection-number">02 / FOR HER</span><span className="collection-title">Softness<br/><em>with presence.</em></span><span className="collection-link">ENTER THE COLLECTION <ArrowUpRight size={15}/></span><span className="vertical-word">FEMININE</span></a>
   </div>
  </section>

  <section className="fragrance-section" id="fragrances">
   <div className="fragrance-heading"><div><span className="eyebrow">03 / THE FRAGRANCE WARDROBE</span><h2>Meet the<br/><em>signatures.</em></h2></div><p>Two names from the RT collection.<br/>Each one begins a different story.</p></div>
   <article className="fragrance-row fragrance-day">
    <div className="fragrance-image"><img src="/images/rt-packaging.webp" alt="Day By Remvella by RT Perfumes"/><span className="image-serial">RT — 001</span><span className="image-note">THE SIGNATURE EDITION</span></div>
    <div className="fragrance-copy"><span className="fragrance-index">01 / DAY</span><div><span className="eyebrow">FOR HIM</span><h3>Day <em>By</em><br/>Remvella</h3><p>A daily signature with a distinctive point of view. Made for the moments that become your own.</p><a className="fragrance-cta" href={enquiry("Day By Remvella")} target="_blank" rel="noreferrer">ENQUIRE ABOUT DAY <ArrowUpRight size={15}/></a></div><span className="fragrance-vertical">DAY BY REMVELLA</span></div>
   </article>
   <article className="fragrance-row fragrance-coco">
    <div className="fragrance-copy"><span className="fragrance-index">02 / COCO</span><div><span className="eyebrow">FOR HER</span><h3>Coco <em>By</em><br/>Remvella</h3><p>A softer kind of statement. An intimate presence that leaves the moment a little more memorable.</p><a className="fragrance-cta" href={enquiry("Coco By Remvella")} target="_blank" rel="noreferrer">ENQUIRE ABOUT COCO <ArrowUpRight size={15}/></a></div><span className="fragrance-vertical">COCO BY REMVELLA</span></div>
    <div className="fragrance-image"><img src="/images/rt-her.webp" alt="Coco By Remvella by RT Perfumes"/><span className="image-serial">RT — 002</span><span className="image-note">THE PRIVATE COLLECTION</span></div>
   </article>
   <p className="catalogue-footnote">For current availability, sizes and pricing, enquire directly with RT Perfumes.</p>
  </section>

  <section className="house-section" id="house">
   <div className="house-picture"><img src="/images/rt-story.webp" alt="A sculptural perfume still life from the RT Perfumes house"/><span className="house-image-caption">THE HOUSE OF RT · A STUDY IN PRESENCE</span></div>
   <div className="house-copy"><div className="house-top"><span>04 / THE HOUSE</span><span>OUR STORY</span></div><Reveal><h2>More than<br/>a fragrance.<br/><em>A feeling.</em></h2><p>RT Perfumes was born from a simple belief — that fragrance is a personal language. One that speaks quietly, but stays with you.</p><p>Every signature is an invitation to express yourself with confidence, elegance and intention.</p><a href="/story" className="house-link">READ THE STORY <ArrowUpRight size={15}/></a></Reveal><div className="house-signoff">Where Elegance Becomes Identity</div></div>
  </section>

  <section className="closing-world">
   <img src="/images/rt-house.webp" alt=""/>
   <div className="closing-darken"/>
   <Reveal className="closing-inner"><span className="eyebrow">YOUR NEXT SIGNATURE</span><h2>Leave a trace<br/><em>worth keeping.</em></h2><p>Discover the RT collection. Ask us about availability and the fragrance that feels like yours.</p><a href={enquiry()} target="_blank" rel="noreferrer"><MessageCircle size={16}/> BEGIN YOUR ENQUIRY <ArrowUpRight size={15}/></a></Reveal>
   <span className="closing-giant">RT</span>
  </section>

  <footer className="world-footer">
   <div className="footer-emblem"><span>RT</span><small>PERFUMES</small><i/></div>
   <div className="footer-statement"><p>Where elegance<br/><em>becomes identity.</em></p><span>A fragrance is the art of being remembered.</span></div>
   <div className="footer-nav-block"><span>DISCOVER</span><a href="#collections">Collections</a><a href="#fragrances">The fragrances</a><a href="#house">Our story</a><a href="/faq">FAQ</a></div>
   <div className="footer-nav-block"><span>CONNECT</span><a href={enquiry()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13}/></a><a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a><a href="/contact">Contact</a></div>
   <div className="footer-base"><span>© {new Date().getFullYear()} RT PERFUMES. ALL RIGHTS RESERVED.</span><span>MADE TO BE REMEMBERED.</span><a href="#top">BACK TO TOP ↑</a></div>
  </footer>
 </main>;
}
