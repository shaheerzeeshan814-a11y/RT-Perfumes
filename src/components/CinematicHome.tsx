"use client";

import "./cinematic.css";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X, MessageCircle } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/scroll";

const CinematicBottle = dynamic(() => import("@/components/hero/CinematicBottle"), {
  ssr: false,
  loading: () => <div className="rs-bottle-loading" aria-hidden="true" />,
});

const WHATSAPP = "https://wa.me/923143004002?text=";
const enquiry = (product?: string) =>
  WHATSAPP + encodeURIComponent(
    product
      ? "Assalam-o-Alaikum, I would like to enquire about " + product + " by RT Perfumes. Please share availability, sizes and pricing."
      : "Assalam-o-Alaikum, please share the RT Perfumes collection and ordering details.",
  );

const HERO_IMAGE = "data:image/webp;base64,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";

const products = [
  {
    number: "01",
    name: "Day By Remvella",
    collection: "FOR HIM",
    family: "A distinctive everyday signature",
    image: "/images/rt-him.webp",
    href: "/shop/day-by-remvella",
  },
  {
    number: "02",
    name: "Coco By Remvella",
    collection: "FOR HER",
    family: "A softer expression of personal style",
    image: "/images/rt-her.webp",
    href: "/shop/coco-by-remvella",
  },
];

function LetterLine({ value }: { value: string }) {
  return (
    <span className="rs-word" aria-hidden="true">
      {value.split("").map((letter, index) => (
        <span className="rs-letter" key={value + index}>{letter}</span>
      ))}
    </span>
  );
}

export default function CinematicHome() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        ".rs-hero .rs-letter",
        { y: 25, opacity: 0, filter: "blur(18px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.25, stagger: 0.04, ease: "power4.out", delay: 0.25 },
      );

      gsap.fromTo(
        ".rs-hero-copy > *:not(.rs-title)",
        { y: 20, opacity: 0, filter: "blur(12px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.13, ease: "power4.out", delay: 0.75 },
      );

      gsap.utils.toArray<HTMLElement>(".rs-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 30, opacity: 0, scale: 1.035, filter: "blur(20px)" },
          {
            y: 0, opacity: 1, scale: 1, filter: "blur(0px)",
            duration: 1.6, ease: "power4.out",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".rs-collection-card").forEach((element, index) => {
        gsap.fromTo(
          element,
          { y: 36, opacity: 0, filter: "blur(18px)" },
          {
            y: 0, opacity: 1, filter: "blur(0px)", duration: 1.45,
            delay: index * 0.15, ease: "power4.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".rs-note-tier").forEach((element, index) => {
        gsap.fromTo(
          element,
          { y: 15, opacity: 0, filter: "blur(12px)" },
          {
            y: 0, opacity: 1, filter: "blur(0px)", duration: 1.05,
            delay: index * 0.3, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".rs-note-rule").forEach((element, index) => {
        gsap.fromTo(
          element,
          { scaleX: 0 },
          {
            scaleX: 1, duration: 1.05, delay: index * 0.25,
            ease: "power3.inOut",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          },
        );
      });

      gsap.fromTo(
        ".rs-ingredient-word",
        { x: -20, opacity: 0, filter: "blur(12px)" },
        {
          x: 0, opacity: 1, filter: "blur(0px)", duration: 1.1,
          stagger: 0.25, ease: "power3.out",
          scrollTrigger: { trigger: ".rs-ingredients", start: "top 78%", once: true },
        },
      );

      gsap.to(".rs-light-leak", {
        x: "22vw", y: "5vh", duration: 20, repeat: -1, yoyo: true, ease: "sine.inOut",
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
        <img className="rs-hero-image" src={HERO_IMAGE} alt="Amber perfume bottle in warm cinematic light" fetchPriority="high" />
        <div className="rs-hero-overlay" />
        <div className="rs-light-leak" />
        <div className="rs-hero-topline"><span>THE HOUSE OF RT</span><span>FRAGRANCE / FORM / FEELING</span></div>
        <div className="rs-hero-copy">
          <span className="rs-eyebrow rs-hero-kicker"><i /> THE SIGNATURE COLLECTION</span>
          <h1 className="rs-title" id="rs-hero-title" aria-label="RT Perfumes">
            <LetterLine value="RT" />
            <LetterLine value="PERFUMES" />
          </h1>
          <p className="rs-hero-italic">Where elegance becomes identity.</p>
          <a className="rs-underlined-link" href="#collection">Discover the collection <ArrowDown size={13} /></a>
        </div>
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
            <article className="rs-collection-card" key={product.number}>
              <a className="rs-product-image" href={product.href} aria-label={"Discover " + product.name}>
                <img src={product.image} alt={product.name + " by RT Perfumes"} loading="lazy" />
                <span className="rs-product-serial">{product.number} / RT</span>
                <span className="rs-product-open"><ArrowUpRight size={18} /></span>
              </a>
              <div className="rs-product-name-line">
                <div><span className="rs-product-category">{product.collection}</span><h3>{product.name}</h3><p>{product.family}</p></div>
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
          <img className="rs-feature-photo" src="/images/rt-packaging.webp" alt="RT Perfumes signature fragrance and presentation" loading="lazy" />
          <div className="rs-feature-shade" />
          <div className="rs-feature-object"><CinematicBottle /></div>
          <div className="rs-feature-image-caption"><span>RT / 001</span><span>THE SIGNATURE OBJECT</span></div>
        </div>
        <div className="rs-feature-copy">
          <span className="rs-eyebrow">FEATURED SIGNATURE · FOR HIM</span>
          <h2>Day <em>By</em><br />Remvella</h2>
          <p className="rs-feature-story">A distinctive everyday signature, created for the moments that become your own. Confident in character and personal in expression, it is an invitation to leave a lasting impression.</p>
          <div className="rs-notes-pyramid" aria-label="Fragrance profile available on enquiry">
            <div className="rs-note-tier"><span>THE OPENING</span><strong>First impression</strong><small>Fragrance profile shared on enquiry</small></div>
            <div className="rs-note-rule" />
            <div className="rs-note-tier"><span>THE HEART</span><strong>Personal signature</strong><small>Fragrance profile shared on enquiry</small></div>
            <div className="rs-note-rule" />
            <div className="rs-note-tier"><span>THE LASTING TRAIL</span><strong><em>What remains.</em></strong><small>Fragrance profile shared on enquiry</small></div>
          </div>
          <div className="rs-feature-bottom">
            <span>Sizes & pricing confirmed directly</span>
            <a href={enquiry("Day By Remvella")} target="_blank" rel="noreferrer">Discover Day By Remvella <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="rs-ingredients">
        <img src="/images/rt-house.webp" alt="The warm, atmospheric textures of the RT Perfumes house" loading="lazy" />
        <div className="rs-ingredients-overlay" />
        <div className="rs-ingredients-top"><span>SENSORY IMPRESSIONS</span><span>DEPTH / WARMTH / PRESENCE</span></div>
        <div className="rs-ingredient-words">
          <span className="rs-ingredient-word">Depth</span><i />
          <span className="rs-ingredient-word">Warmth</span><i />
          <span className="rs-ingredient-word">Presence</span>
        </div>
      </section>

      <section className="rs-house" id="house">
        <div className="rs-house-image">
          <img src="/images/rt-story.webp" alt="The world and visual language of RT Perfumes" loading="lazy" />
          <span>THE HOUSE OF RT</span>
        </div>
        <div className="rs-house-copy rs-reveal">
          <span className="rs-eyebrow">THE HOUSE</span>
          <h2>The art of<br />a lasting <em>impression.</em></h2>
          <p className="rs-house-quote">“A fragrance is a personal signature.”</p>
          <p>RT Perfumes is built around a simple belief: fragrance is a personal language. One that speaks quietly, expresses individuality and stays with you.</p>
          <p>Discover a world shaped by elegance, confidence and the details that make a scent your own.</p>
          <a href="/story" className="rs-underlined-link">Discover the house <ArrowUpRight size={14} /></a>
          <span className="rs-house-signoff">Where Elegance Becomes Identity</span>
        </div>
      </section>

      <section className="rs-discovery" id="discovery">
        <div className="rs-discovery-image">
          <img src="/images/rt-packaging.webp" alt="RT Perfumes gift presentation" loading="lazy" />
          <span>THE ART OF GIVING</span>
        </div>
        <div className="rs-discovery-copy rs-reveal">
          <span className="rs-eyebrow">DISCOVERY & GIFTING</span>
          <h2>Begin with<br /><em>curiosity.</em></h2>
          <p>Choosing a fragrance should feel personal. Speak with RT Perfumes for help exploring the signatures, gifting and current availability.</p>
          <a href={enquiry("fragrance recommendations and gifting")} target="_blank" rel="noreferrer" className="rs-gold-button"><MessageCircle size={15} /> Enquire on WhatsApp <ArrowUpRight size={14} /></a>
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
