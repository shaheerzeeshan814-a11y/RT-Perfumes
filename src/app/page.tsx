"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, MessageCircle, Sparkles } from "lucide-react";

const WA = "https://wa.me/923143004002?text=";
const ask = (name = "") => WA + encodeURIComponent(name ? `Assalam-o-Alaikum, I would like to enquire about ${name} from RT Perfumes. Please share the details and availability.` : "Assalam-o-Alaikum, please share the RT Perfumes catalogue and ordering details.");
const products = [
  { name: "Day By Remvella", line: "THE SIGNATURE EDITION", family: "A considered signature", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1100&q=88", number: "01", tag: "FOR HIM" },
  { name: "Coco By Remvella", line: "THE PRIVATE COLLECTION", family: "An unforgettable impression", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1100&q=88", number: "02", tag: "FOR HER" },
];
const reveal = { hidden: { opacity: 0, y: 42 }, visible: { opacity: 1, y: 0, transition: { duration: .85, ease: [0.22,1,0.36,1] } } };

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .16 }} transition={{ delay }}>{children}</motion.div>;
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const shown = products.filter((p) => active === "all" || (active === "him" ? p.tag === "FOR HIM" : p.tag === "FOR HER"));
  return (
    <main className="rt-editorial">
      <div className="announcement">A SCENT THAT STAYS WITH YOU <span>·</span> DISCOVER RT PERFUMES</div>
      <header className={`editorial-nav ${scrolled ? "is-scrolled" : ""}`}>
        <button className="mobile-menu" aria-label="Open menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        <a className="wordmark" href="#top"><span className="monogram">RT</span><span>RT PERFUMES<small>WHERE ELEGANCE BECOMES IDENTITY</small></span></a>
        <nav className="desktop-links"><a href="#collections">Collections</a><a href="#fragrances">Fragrances</a><a href="#story">Our story</a><a href="#contact">Contact</a></nav>
        <a className="nav-cta" href={ask()} target="_blank" rel="noreferrer">ENQUIRE <ArrowUpRight size={14}/></a>
        <AnimatePresence>{menu && <motion.nav className="mobile-panel" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}><a onClick={()=>setMenu(false)} href="#collections">Collections</a><a onClick={()=>setMenu(false)} href="#fragrances">Fragrances</a><a onClick={()=>setMenu(false)} href="#story">Our story</a><a onClick={()=>setMenu(false)} href="#contact">Contact</a></motion.nav>}</AnimatePresence>
      </header>

      <section className="editorial-hero" id="top">
        <div className="hero-copy">
          <Reveal><span className="eyebrow"><i/> THE ART OF PERSONAL FRAGRANCE</span></Reveal>
          <Reveal delay={.12}><h1>Leave a little<br/><em>of yourself</em><br/>behind.</h1></Reveal>
          <Reveal delay={.22}><p>Distinctive fragrances, thoughtfully chosen. A quiet expression of character that lingers long after the moment has passed.</p></Reveal>
          <Reveal delay={.3}><div className="hero-actions"><a className="button-dark" href="#fragrances">DISCOVER THE SCENTS <ArrowUpRight size={15}/></a><a className="text-link" href="#story">THE HOUSE OF RT <ArrowRight size={14}/></a></div></Reveal>
          <div className="hero-index"><span>01 / 03</span><span>MADE TO BE REMEMBERED</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-photo" role="img" aria-label="Luxury fragrance bottle in warm editorial light"/>
          <div className="hero-photo-wash"/>
          <div className="hero-stamp"><span>RT</span><small>EAU DE<br/>PARFUM</small></div>
          <div className="hero-side-note">THE SIGNATURE<br/>OF YOU — EST. RT</div>
          <div className="hero-caption"><span>THE RT EDIT</span><span>01 — SIGNATURE</span></div>
        </div>
        <a className="scroll-cue" href="#intro"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
      </section>

      <section className="intro-band" id="intro">
        <Reveal><span className="eyebrow">A MORE PERSONAL KIND OF LUXURY</span></Reveal>
        <Reveal><h2>Fragrance is not what you wear.<br/><em>It is what they remember.</em></h2></Reveal>
        <Reveal><p>Every note tells a story. Every encounter leaves a trace. Find the scent that feels unmistakably yours.</p></Reveal>
      </section>

      <section className="collection-section" id="collections">
        <div className="section-top"><Reveal><span className="eyebrow">01 — THE COLLECTIONS</span><h2>Two expressions.<br/><em>One signature.</em></h2></Reveal><Reveal><p>Explore the RT fragrance edit — created for the many ways you make an impression.</p></Reveal></div>
        <div className="collection-grid">
          <Reveal className="collection-tile tile-him"><div className="tile-image him-image"/><div className="tile-meta"><span>THE MASCULINE EDIT</span><span>01</span></div><div className="tile-bottom"><div><span className="eyebrow light">FOR HIM</span><h3>Presence,<br/><em>without words.</em></h3></div><a href="#fragrances" onClick={()=>setActive("him")} aria-label="Explore for him"><ArrowUpRight/></a></div></Reveal>
          <Reveal className="collection-tile tile-her" delay={.12}><div className="tile-image her-image"/><div className="tile-meta"><span>THE FEMININE EDIT</span><span>02</span></div><div className="tile-bottom"><div><span className="eyebrow light">FOR HER</span><h3>Elegance in<br/><em>every detail.</em></h3></div><a href="#fragrances" onClick={()=>setActive("her")} aria-label="Explore for her"><ArrowUpRight/></a></div></Reveal>
        </div>
      </section>

      <section className="fragrance-section" id="fragrances">
        <div className="fragrance-heading"><Reveal><span className="eyebrow">02 — THE FRAGRANCE WARDROBE</span><h2>Meet your <em>signature.</em></h2></Reveal><div className="filter-tabs"><button className={active==="all"?"selected":""} onClick={()=>setActive("all")}>ALL</button><button className={active==="him"?"selected":""} onClick={()=>setActive("him")}>FOR HIM</button><button className={active==="her"?"selected":""} onClick={()=>setActive("her")}>FOR HER</button></div></div>
        <div className="product-grid">{shown.map((p)=><Reveal key={p.name} className="product-item"><a href={ask(p.name)} target="_blank" rel="noreferrer" className="product-visual"><img src={p.image} alt={p.name}/><span className="product-number">{p.number} / 02</span><span className="product-arrow"><ArrowUpRight/></span></a><div className="product-info"><div><span className="eyebrow">{p.line}</span><h3>{p.name}</h3><p>{p.family}</p></div><a href={ask(p.name)} target="_blank" rel="noreferrer" className="product-enquire">ENQUIRE <ArrowUpRight size={14}/></a></div></Reveal>)}</div>
        <p className="catalogue-note">For current availability, sizes and pricing, please enquire directly with RT Perfumes.</p>
      </section>

      <section className="story-section" id="story">
        <div className="story-image"><div className="story-photo"/><span className="story-image-label">THE HOUSE OF RT · PAKISTAN</span></div>
        <div className="story-copy"><Reveal><span className="eyebrow">03 — THE HOUSE OF RT</span><h2>Not simply a scent.<br/><em>A sense of self.</em></h2><p>We believe the right fragrance becomes part of your presence — subtle, personal and impossible to mistake. RT Perfumes is an invitation to discover that feeling for yourself.</p><p>From the first impression to the final lingering note, choose a fragrance that feels like it was always yours.</p><a href={ask()} target="_blank" rel="noreferrer" className="underlined-link">GET TO KNOW RT <ArrowUpRight size={15}/></a></Reveal></div>
      </section>

      <section className="values-strip"><Reveal><span className="eyebrow">THE RT POINT OF VIEW</span><div className="values-grid"><div><Sparkles/><h3>Personal</h3><p>Find a fragrance that feels like you.</p></div><div><span className="value-number">02</span><h3>Considered</h3><p>Details matter. So does the feeling.</p></div><div><span className="value-number">03</span><h3>Memorable</h3><p>Leave an impression, not a noise.</p></div></div></Reveal></section>

      <section className="closing-section" id="contact"><div className="closing-image"/><div className="closing-content"><Reveal><span className="eyebrow light">YOUR NEXT SIGNATURE STARTS HERE</span><h2>Find the scent<br/><em>that stays.</em></h2><p>Begin your RT Perfumes experience. Enquire for the latest collection, availability and ordering details.</p><a className="button-light" href={ask()} target="_blank" rel="noreferrer"><MessageCircle size={16}/> ENQUIRE ON WHATSAPP <ArrowUpRight size={15}/></a></Reveal></div><span className="closing-mark">RT</span></section>

      <footer className="editorial-footer"><div className="footer-main"><a className="footer-brand" href="#top"><span>RT</span><strong>RT PERFUMES</strong><small>WHERE ELEGANCE BECOMES IDENTITY</small></a><div className="footer-note">A fragrance is the<br/><em>art of being remembered.</em></div><div className="footer-links"><span className="eyebrow">EXPLORE</span><a href="#collections">Collections</a><a href="#fragrances">Fragrances</a><a href="#story">Our story</a><a href="#contact">Contact</a></div><div className="footer-links"><span className="eyebrow">CONNECT</span><a href={ask()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12}/></a><a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram <Instagram size={12}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RT PERFUMES. ALL RIGHTS RESERVED.</span><span>CRAFTED WITH INTENTION.</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
