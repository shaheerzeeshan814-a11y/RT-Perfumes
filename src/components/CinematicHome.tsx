"use client";

import "./cinematic.css";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, MessageCircle } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/scroll";

const WHATSAPP = "https://wa.me/923143004002?text=";
const enquiry = (product?: string) =>
  WHATSAPP + encodeURIComponent(
    product
      ? "Assalam-o-Alaikum, I would like to enquire about " + product + " by RT Perfumes. Please share availability, sizes and pricing."
      : "Assalam-o-Alaikum, please share the RT Perfumes collection and ordering details.",
  );

const products = [
  {
    number: "01",
    name: "Day By Remvella",
    collection: "FOR HIM",
    description: "A distinctive everyday signature.",
    image: "/images/day-by-remvella.webp",
    href: "/shop/day-by-remvella",
  },
  {
    number: "02",
    name: "Coco By Remvella",
    collection: "FOR HER",
    description: "A softer expression of personal style.",
    image: "/images/coco-by-remvella.webp",
    href: "/shop/coco-by-remvella",
  },
];

export default function CinematicHome() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 38);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".rs-hero-title .rs-char",
        { y: 26, opacity: 0, filter: "blur(15px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.3, stagger: 0.04, ease: "power4.out", delay: 0.2 },
      );
      gsap.fromTo(
        ".rs-hero-copy > *:not(.rs-hero-title)",
        { y: 20, opacity: 0, filter: "blur(12px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.12, ease: "power4.out", delay: 0.7 },
      );

      gsap.utils.toArray<HTMLElement>(".rs-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 32, opacity: 0, scale: 1.025, filter: "blur(18px)" },
          {
            y: 0, opacity: 1, scale: 1, filter: "blur(0px)",
            duration: 1.55, ease: "power4.out",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".rs-product-card").forEach((element, index) => {
        gsap.fromTo(element,
          { y: 35, opacity: 0, filter: "blur(16px)" },
          {
            y: 0, opacity: 1, filter: "blur(0px)", duration: 1.35,
            delay: index * 0.16, ease: "power4.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".rs-note-tier").forEach((element, index) => {
        gsap.fromTo(element,
          { y: 14, opacity: 0, filter: "blur(10px)" },
          {
            y: 0, opacity: 1, filter: "blur(0px)", duration: 1.05,
            delay: index * 0.28, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".rs-note-rule").forEach((element, index) => {
        gsap.fromTo(element, { scaleX: 0 }, {
          scaleX: 1, duration: 1.05, delay: index * 0.25,
          ease: "power3.inOut",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        });
      });

      gsap.fromTo(".rs-ingredient-word",
        { x: -20, opacity: 0, filter: "blur(10px)" },
        {
          x: 0, opacity: 1, filter: "blur(0px)", duration: 1.1,
          stagger: 0.22, ease: "power3.out",
          scrollTrigger: { trigger: ".rs-ingredients", start: "top 78%", once: true },
        },
      );

      gsap.to(".rs-light-leak", {
        x: "20vw", y: "4vh", duration: 20, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
    }, node);

    return () => context.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={root} className="rt-solenne" id="top">
      <header className={"rs-nav " + (scrolled ? "is-scrolled" : "")}>
        <button className="rs-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav className="rs-nav-left" aria-label="Primary navigation">
          <a href="#collection">Fragrances</a>
          <a href="#discovery">Discovery</a>
        </nav>
        <a className="rs-wordmark" href="#top" aria-label="RT Perfumes home">
          <span>RT</span><small>PERFUMES</small>
        </a>
        <nav className="rs-nav-right" aria-label="Secondary navigation">
          <a href="#house">The House</a>
          <a href="#contact">Contact</a>
          <a className="rs-nav-whatsapp" href={enquiry()} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle size={17} /></a>
        </nav>
        {menuOpen && (
          <nav className="rs-mobile-menu" aria-label="Mobile navigation">
            <a href="#collection" onClick={closeMenu}>Fragrances <ArrowUpRight size={15} /></a>
            <a href="#discovery" onClick={closeMenu}>Discovery <ArrowUpRight size={15} /></a>
            <a href="#house" onClick={closeMenu}>The House <ArrowUpRight size={15} /></a>
            <a href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a>
            <a href={enquiry()} target="_blank" rel="noreferrer" onClick={closeMenu}>WhatsApp enquiry <MessageCircle size={15} /></a>
          </nav>
        )}
      </header>

      <section className="rs-hero" aria-labelledby="rs-hero-title">
        <div className="rs-hero-topline">
          <span>THE HOUSE OF RT</span>
          <span>FRAGRANCE / FORM / FEELING</span>
        </div>
        <div className="rs-hero-copy">
          <span className="rs-eyebrow rs-hero-kicker"><i /> THE SIGNATURE COLLECTION</span>
          <h1 className="rs-hero-title" id="rs-hero-title" aria-label="RT Perfumes">
            <span className="rs-char-line">{Array.from("RT").map((c, i) => <span className="rs-char" key={i}>{c}</span>)}</span>
            <span className="rs-char-line rs-hero-subtitle">{Array.from("PERFUMES").map((c, i) => <span className="rs-char" key={i}>{c}</span>)}</span>
          </h1>
          <p className="rs-hero-italic">Where elegance becomes identity.</p>
          <p className="rs-hero-support">A fragrance is more than the final detail. It is the impression that stays.</p>
          <div className="rs-hero-actions">
            <a className="rs-hero-cta" href="#collection">Discover the collection <ArrowUpRight size={15} /></a>
            <span className="rs-hero-edition"><i /> TWO DISTINCT SIGNATURES</span>
          </div>
        </div>
        <div className="rs-hero-visual" aria-label="Day By Remvella fragrance">
          <div className="rs-hero-aura" />
          <div className="rs-hero-ring" />
          <img className="rs-hero-image" src="/images/day-by-remvella.webp" alt="Day By Remvella by RT Perfumes in amber glass" fetchPriority="high" />
          <span className="rs-hero-photo-label">01 <i /> DAY BY REMVELLA</span>
        </div>
        <div className="rs-light-leak" />
        <span className="rs-hero-index">PAKISTAN <i /> RT / 001</span>
        <div className="rs-hero-bottom"><span>RT PERFUMES</span><span>MADE TO BE REMEMBERED</span><span>01 — 02</span></div>
      </section>

      <section className="rs-manifesto">
        <div className="rs-section-label"><span>THE RT PHILOSOPHY</span><span>AN EXPRESSION OF YOU</span></div>
        <div className="rs-manifesto-copy rs-reveal">
          <span className="rs-eyebrow">A PERSONAL SIGNATURE</span>
          <p>Fragrance is a quiet language. It is the final detail, the memory that lingers, the part of a moment that stays long after everything else has passed.</p>
          <span className="rs-manifesto-mark" aria-hidden="true">RT</span>
        </div>
      </section>

      <section className="rs-collection" id="collection">
        <div className="rs-collection-heading rs-reveal">
          <span className="rs-eyebrow">THE COLLECTION</span>
          <h2>Two signatures.<br /><em>One point of view.</em></h2>
          <p>Distinct expressions, brought together by the house of RT.</p>
        </div>
        <div className="rs-collection-track">
          {products.map((product) => (
            <article className="rs-product-card" key={product.number}>
              <a className="rs-product-image" href={product.href} aria-label={"Discover " + product.name}>
                <img src={product.image} alt={product.name + " by RT Perfumes"} loading="lazy" />
                <span className="rs-product-serial">{product.number} / RT</span>
                <span className="rs-product-open"><ArrowUpRight size={18} /></span>
              </a>
              <div className="rs-product-name-line">
                <div><span className="rs-product-category">{product.collection}</span><h3>{product.name}</h3><p>{product.description}</p></div>
                <a href={product.href} aria-label={"Open " + product.name}><ArrowUpRight size={18} /></a>
              </div>
              <div className="rs-product-hairline" />
              <span className="rs-product-availability">Sizes & availability on enquiry</span>
            </article>
          ))}
        </div>
      </section>

      <section className="rs-feature" id="featured">
        <div className="rs-feature-visual">
          <img src="/images/day-by-remvella.webp" alt="Day By Remvella perfume bottle" loading="lazy" />
          <div className="rs-feature-overlay" />
          <div className="rs-feature-image-caption"><span>RT / 001</span><span>DAY BY REMVELLA</span></div>
        </div>
        <div className="rs-feature-copy">
          <span className="rs-eyebrow">FEATURED SIGNATURE · FOR HIM</span>
          <h2>Day <em>By</em><br />Remvella</h2>
          <p className="rs-feature-story">A distinctive everyday signature, created for the moments that become your own. Confident in character and personal in expression, it is an invitation to leave a lasting impression.</p>
          <div className="rs-notes-pyramid" aria-label="Official fragrance profile available on enquiry">
            <div className="rs-note-tier"><span>THE OPENING</span><strong>First impression</strong><small>Ask RT for the official fragrance notes</small></div>
            <div className="rs-note-rule" />
            <div className="rs-note-tier"><span>THE HEART</span><strong>Personal signature</strong><small>Ask RT for the official fragrance notes</small></div>
            <div className="rs-note-rule" />
            <div className="rs-note-tier"><span>THE LASTING TRAIL</span><strong><em>What remains.</em></strong><small>Ask RT for the official fragrance notes</small></div>
          </div>
          <div className="rs-feature-bottom">
            <span>Sizes & pricing confirmed directly</span>
            <a href={enquiry("Day By Remvella")} target="_blank" rel="noreferrer">Discover Day By Remvella <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="rs-ingredients" aria-label="The language of fragrance">
        <div className="rs-ingredients-top"><span>SENSORY IMPRESSIONS</span><span>DEPTH / WARMTH / PRESENCE</span></div>
        <div className="rs-ingredient-words">
          <span className="rs-ingredient-word">Depth</span><i />
          <span className="rs-ingredient-word">Warmth</span><i />
          <span className="rs-ingredient-word">Presence</span>
        </div>
        <span className="rs-ingredients-watermark" aria-hidden="true">RT</span>
      </section>

      <section className="rs-house" id="house">
        <div className="rs-house-copy rs-reveal">
          <span className="rs-eyebrow">THE HOUSE</span>
          <h2>The art of<br />a lasting <em>impression.</em></h2>
          <p className="rs-house-quote">“A fragrance is a personal signature.”</p>
          <p>RT Perfumes is built around a simple belief: fragrance is a personal language. One that speaks quietly, expresses individuality and stays with you.</p>
          <p>Discover a world shaped by elegance, confidence and the details that make a scent your own.</p>
          <a href="/story" className="rs-underlined-link">Discover the house <ArrowUpRight size={14} /></a>
          <span className="rs-house-signoff">Where Elegance Becomes Identity</span>
        </div>
        <div className="rs-house-panel" aria-hidden="true">
          <span className="rs-house-monogram">RT</span>
          <span className="rs-house-panel-label">THE HOUSE OF RT · PAKISTAN</span>
        </div>
      </section>

      <section className="rs-discovery" id="discovery">
        <div className="rs-discovery-image">
          <img src="/images/coco-by-remvella.webp" alt="Coco By Remvella by RT Perfumes" loading="lazy" />
          <span>COCO BY REMVELLA · THE FEMININE SIGNATURE</span>
        </div>
        <div className="rs-discovery-copy rs-reveal">
          <span className="rs-eyebrow">DISCOVERY & GIFTING</span>
          <h2>Begin with<br /><em>curiosity.</em></h2>
          <p>Choosing a fragrance should feel personal. Speak with RT Perfumes for help exploring the signatures, gifting and current availability.</p>
          <a href={enquiry("Coco By Remvella and gifting")} target="_blank" rel="noreferrer" className="rs-gold-button"><MessageCircle size={15} /> Enquire on WhatsApp <ArrowUpRight size={14} /></a>
        </div>
      </section>

      <section className="rs-contact" id="contact">
        <span className="rs-eyebrow">PERSONAL ENQUIRIES</span>
        <h2>Find your <em>signature.</em></h2>
        <p>For fragrance details, current availability or a thoughtful gift, begin a conversation with the house of RT.</p>
        <a href={enquiry()} target="_blank" rel="noreferrer" className="rs-contact-link"><MessageCircle size={16} /> Speak with RT <ArrowUpRight size={15} /></a>
      </section>

      <footer className="rs-footer">
        <a className="rs-footer-wordmark" href="#top"><span>RT</span><small>PERFUMES</small></a>
        <div className="rs-footer-links">
          <a href="#collection">Fragrances</a><a href="#discovery">Discovery</a><a href="/story">The House</a><a href="#contact">Contact</a><a href="/faq">FAQs</a>
        </div>
        <p>For the moments that stay.</p>
        <div className="rs-footer-bottom"><span>© {new Date().getFullYear()} RT PERFUMES. ALL RIGHTS RESERVED.</span><span>PAKISTAN</span><a href="#top">BACK TO TOP <ArrowUpRight size={12} /></a></div>
      </footer>
    </main>
  );
}
