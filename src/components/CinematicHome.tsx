"use client";

import "./cinematic.css";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Menu, X, MessageCircle } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/scroll";

const CinematicBottle = dynamic(() => import("@/components/hero/CinematicBottle"), {
  ssr: false,
  loading: () => <div className="bottle-loading" aria-hidden="true" />,
});

const WHATSAPP = "https://wa.me/923143004002?text=";
const enquire = (product?: string) =>
  WHATSAPP + encodeURIComponent(
    product
      ? `Assalam-o-Alaikum, I would like to enquire about ${product} by RT Perfumes. Please share availability and details.`
      : "Assalam-o-Alaikum, please share the RT Perfumes collection and ordering details.",
  );

const links = [
  ["Collections", "#collections"],
  ["Signatures", "#signatures"],
  ["Our house", "#house"],
];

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
    const mm = gsap.matchMedia(node);

    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set(".reveal-up, .reveal-line, .hero-copy > *", { clearProps: "all" });
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".hero-kicker", { y: 18, opacity: 0, duration: 0.8 })
        .from(".hero-title .line", { yPercent: 115, duration: 1.15, stagger: 0.12 }, "-=0.35")
        .from(".hero-description, .hero-actions", { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 }, "-=0.55")
        .from(".hero-index, .hero-bottom", { opacity: 0, duration: 0.8 }, "-=0.4");

      mm.add("(min-width: 900px)", () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: ".cinematic-hero",
            start: "top top",
            end: "+=78%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        })
          .to(".hero-copy", { yPercent: -18, opacity: 0.35, ease: "none" }, 0)
          .to(".hero-art", { scale: 0.82, xPercent: 7, yPercent: 8, opacity: 0.56, ease: "none" }, 0)
          .to(".hero-photo", { scale: 1.13, opacity: 0.2, ease: "none" }, 0);
      });

      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((element) => {
        gsap.from(element, {
          y: 46,
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".reveal-line").forEach((element) => {
        gsap.from(element, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".image-drift").forEach((element) => {
        gsap.fromTo(element, { yPercent: -4 }, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".collection-card").forEach((element) => {
        const image = element.querySelector("img");
        if (!image) return;
        gsap.fromTo(image, { scale: 1.08 }, {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top 90%", end: "bottom 20%", scrub: true },
        });
      });
    }, node);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={root} className="rt-cinematic" id="top">
      <header className={`cinematic-nav ${scrolled ? "is-scrolled" : ""}`}>
        <button className="nav-trigger" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <a className="cinematic-wordmark" href="#top" aria-label="RT Perfumes home">
          <span>RT</span><small>PERFUMES</small>
        </a>
        <nav className="cinematic-links" aria-label="Main navigation">
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="nav-enquire" href={enquire()} target="_blank" rel="noreferrer">
          <span>ENQUIRE</span><ArrowUpRight size={14} />
        </a>
        {menuOpen && (
          <nav className="cinematic-mobile-menu" aria-label="Mobile navigation">
            {links.map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}
            <a href={enquire()} target="_blank" rel="noreferrer">WhatsApp enquiry<ArrowUpRight size={15} /></a>
          </nav>
        )}
      </header>

      <section className="cinematic-hero">
        <div className="hero-photo" />
        <div className="hero-grain" />
        <div className="hero-topline"><span>THE HOUSE OF RT</span><span>FRAGRANCE / FORM / FEELING</span></div>
        <div className="hero-copy">
          <span className="hero-kicker"><i /> WHERE ELEGANCE BECOMES IDENTITY</span>
          <h1 className="hero-title">
            <span className="line">Leave</span>
            <span className="line"><em>your</em> mark.</span>
          </h1>
          <p className="hero-description">Some things are noticed.<br />Others are remembered.</p>
          <div className="hero-actions">
            <a className="button-gold" href="#collections">DISCOVER THE COLLECTION <ArrowUpRight size={15} /></a>
            <a className="button-text" href="#house">THE HOUSE OF RT <span>↗</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Interactive 3D perfume bottle">
          <CinematicBottle />
          <div className="hero-art-caption"><span>RT / 001</span><span>THE SIGNATURE OBJECT</span></div>
        </div>
        <div className="hero-index"><span>01</span><i /><span>THE SIGNATURE EDITION</span></div>
        <a className="hero-scroll" href="#philosophy"><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></a>
        <div className="hero-bottom"><span>RT PERFUMES</span><span>MADE TO BE REMEMBERED</span><span>PAKISTAN</span></div>
      </section>

      <section className="cinematic-philosophy" id="philosophy">
        <div className="section-meta"><span>01 / THE PHILOSOPHY</span><span>A QUIETER KIND OF LUXURY</span></div>
        <div className="philosophy-layout">
          <div className="reveal-up">
            <span className="eyebrow">A PERSONAL SIGNATURE</span>
            <h2>The art of<br /><em>being remembered.</em></h2>
          </div>
          <div className="philosophy-aside reveal-up">
            <span className="gold-rule reveal-line" />
            <p>Fragrance is more than the final detail. It is a feeling, a presence, a small part of a moment that stays long after it has passed.</p>
            <a href="#collections">FIND YOUR SIGNATURE <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <span className="philosophy-watermark" aria-hidden="true">R</span>
      </section>

      <section className="cinematic-collections" id="collections">
        <div className="collections-heading reveal-up">
          <div><span className="eyebrow">02 / THE COLLECTIONS</span><h2>Two worlds.<br /><em>One signature.</em></h2></div>
          <p>Distinct expressions, brought together by a shared point of view.</p>
        </div>
        <div className="collection-grid">
          <a className="collection-card collection-him" href="/him">
            <img className="image-drift" src="/images/rt-him.webp" alt="RT Perfumes collection for him" loading="lazy" />
            <span className="collection-shade" />
            <span className="collection-meta">COLLECTION 01 <i /> FOR HIM</span>
            <span className="collection-title">A study in<br /><em>presence.</em></span>
            <span className="collection-link">DISCOVER THE COLLECTION <ArrowUpRight size={15} /></span>
            <span className="collection-vertical">MASCULINE EXPRESSION</span>
          </a>
          <a className="collection-card collection-her" href="/her">
            <img className="image-drift" src="/images/rt-her.webp" alt="RT Perfumes collection for her" loading="lazy" />
            <span className="collection-shade" />
            <span className="collection-meta">COLLECTION 02 <i /> FOR HER</span>
            <span className="collection-title">A softer<br /><em>statement.</em></span>
            <span className="collection-link">DISCOVER THE COLLECTION <ArrowUpRight size={15} /></span>
            <span className="collection-vertical">FEMININE EXPRESSION</span>
          </a>
        </div>
      </section>

      <section className="cinematic-signatures" id="signatures">
        <div className="signatures-heading reveal-up">
          <div><span className="eyebrow">03 / THE FRAGRANCE WARDROBE</span><h2>Meet the<br /><em>signatures.</em></h2></div>
          <p>Two names from the RT collection.<br />Each one begins a different story.</p>
        </div>
        <article className="signature-row signature-day">
          <div className="signature-image">
            <img src="/images/rt-packaging.webp" alt="Day By Remvella by RT Perfumes" loading="lazy" />
            <span className="signature-image-code">RT — 001 / THE SIGNATURE EDITION</span>
            <span className="signature-image-side">DAY BY REMVELLA</span>
          </div>
          <div className="signature-copy reveal-up">
            <span className="signature-number">01 — FOR HIM</span>
            <div><span className="eyebrow">THE EVERYDAY SIGNATURE</span><h3>Day <i>By</i><br />Remvella</h3><p>A daily signature with a distinctive point of view. Made for the moments that become your own.</p><a href={enquire("Day By Remvella")} target="_blank" rel="noreferrer">ENQUIRE ABOUT DAY <ArrowUpRight size={15} /></a></div>
            <span className="signature-ghost">01</span>
          </div>
        </article>
        <article className="signature-row signature-coco">
          <div className="signature-copy reveal-up">
            <span className="signature-number">02 — FOR HER</span>
            <div><span className="eyebrow">THE PRIVATE COLLECTION</span><h3>Coco <i>By</i><br />Remvella</h3><p>A softer kind of statement. An intimate presence that leaves the moment a little more memorable.</p><a href={enquire("Coco By Remvella")} target="_blank" rel="noreferrer">ENQUIRE ABOUT COCO <ArrowUpRight size={15} /></a></div>
            <span className="signature-ghost">02</span>
          </div>
          <div className="signature-image">
            <img src="/images/rt-her.webp" alt="Coco By Remvella by RT Perfumes" loading="lazy" />
            <span className="signature-image-code">RT — 002 / THE PRIVATE COLLECTION</span>
            <span className="signature-image-side">COCO BY REMVELLA</span>
          </div>
        </article>
        <p className="signature-note">For current availability, sizes and pricing, enquire directly with RT Perfumes.</p>
      </section>

      <section className="cinematic-house" id="house">
        <div className="house-visual">
          <img src="/images/rt-story.webp" alt="The visual world of RT Perfumes" loading="lazy" />
          <span>THE HOUSE OF RT — A STUDY IN PRESENCE</span>
        </div>
        <div className="house-copy reveal-up">
          <span className="eyebrow">04 / THE HOUSE</span>
          <h2>Not just<br />a fragrance.<br /><em>A feeling.</em></h2>
          <p>RT Perfumes is built around a simple belief: fragrance is a personal language. One that speaks quietly, but stays with you.</p>
          <p>Every signature is an invitation to express yourself with confidence, elegance and intention.</p>
          <a href="/story">THE STORY OF RT <ArrowUpRight size={15} /></a>
          <span className="house-signoff">Where Elegance Becomes Identity</span>
        </div>
      </section>

      <section className="cinematic-last-call">
        <img src="/images/rt-house.webp" alt="" loading="lazy" />
        <div className="last-call-shade" />
        <div className="last-call-copy reveal-up">
          <span className="eyebrow">YOUR NEXT SIGNATURE</span>
          <h2>Make it<br /><em>unmistakably yours.</em></h2>
          <p>Explore the collection and find the fragrance that feels like your own.</p>
          <a href={enquire()} target="_blank" rel="noreferrer"><MessageCircle size={15} /> BEGIN YOUR ENQUIRY <ArrowUpRight size={15} /></a>
        </div>
        <span className="last-call-monogram" aria-hidden="true">RT</span>
      </section>

      <footer className="cinematic-footer">
        <div className="footer-main">
          <a className="footer-wordmark" href="#top"><span>RT</span><small>PERFUMES</small></a>
          <div className="footer-thought"><p>Where elegance<br /><em>becomes identity.</em></p><span>A fragrance is the art of being remembered.</span></div>
          <div className="footer-column"><span>EXPLORE</span><a href="#collections">Collections</a><a href="#signatures">The signatures</a><a href="/story">Our story</a><a href="/faq">Frequently asked</a></div>
          <div className="footer-column"><span>CONNECT</span><a href={enquire()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a><a href="/contact">Contact RT <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} RT PERFUMES. ALL RIGHTS RESERVED.</span><span>MADE TO BE REMEMBERED.</span><a href="#top">BACK TO TOP <ArrowDownDownIcon /></a></div>
      </footer>
    </main>
  );
}

function ArrowDownDownIcon() {
  return <ArrowDownRight size={13} />;
}
