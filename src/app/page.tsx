"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

const WHATSAPP = "https://wa.me/923143004002?text=";
const enquiry = (product?: string) =>
  WHATSAPP +
  encodeURIComponent(
    product
      ? `Assalam-o-Alaikum, I would like to enquire about ${product} by RT Perfumes. Please share the details and availability.`
      : "Assalam-o-Alaikum, please share the RT Perfumes catalogue and ordering details.",
  );

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

const navItems = [
  { label: "Collections", href: "#collections" },
  { label: "The signatures", href: "#signatures" },
  { label: "Our house", href: "#house" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <main className="rt-editorial" id="top">
      <header className={`rt-header ${scrolled ? "is-scrolled" : ""}`}>
        <button
          className="rt-menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <a className="rt-wordmark" href="#top" aria-label="RT Perfumes home">
          <span>RT</span>
          <small>PERFUMES</small>
        </a>
        <nav className="rt-desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="rt-header-cta" href={enquiry()} target="_blank" rel="noreferrer">
          <span>ENQUIRE</span>
          <ArrowUpRight size={15} />
        </a>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="rt-mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
            >
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                  <ArrowUpRight size={15} />
                </a>
              ))}
              <a href={enquiry()} target="_blank" rel="noreferrer">
                Enquire on WhatsApp <ArrowUpRight size={15} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <section className="rt-hero">
        <img
          className="rt-hero-photo"
          src="/images/rt-hero.webp"
          alt="A dark, sculptural RT Perfumes fragrance still life"
          fetchPriority="high"
        />
        <div className="rt-hero-vignette" />
        <div className="rt-hero-top">
          <span>THE HOUSE OF RT</span>
          <span>FRAGRANCE AS A FORM OF IDENTITY</span>
        </div>
        <div className="rt-hero-copy">
          <Reveal>
            <span className="rt-eyebrow"><i /> WHERE ELEGANCE BECOMES IDENTITY</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1>
              Leave
              <br />
              <em>your</em> mark.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              Some things are noticed.
              <br />
              Others are remembered.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <a className="rt-hero-link" href="#collections">
              EXPLORE THE COLLECTION <span><ArrowDown size={16} /></span>
            </a>
          </Reveal>
        </div>
        <div className="rt-hero-index"><span>01</span><i /><span>THE SIGNATURE EDITION</span></div>
        <div className="rt-hero-bottom">
          <span>RT PERFUMES</span>
          <span>MADE TO BE REMEMBERED</span>
          <span>PAKISTAN</span>
        </div>
        <div className="rt-hero-monogram" aria-hidden="true">RT</div>
      </section>

      <section className="rt-manifesto">
        <div className="rt-section-index"><span>01 / THE PHILOSOPHY</span><span>A QUIETER KIND OF LUXURY</span></div>
        <div className="rt-manifesto-grid">
          <Reveal className="rt-manifesto-heading">
            <span className="rt-eyebrow">A PERSONAL SIGNATURE</span>
            <h2>
              The art of
              <br />
              <em>being remembered.</em>
            </h2>
          </Reveal>
          <Reveal className="rt-manifesto-note" delay={0.12}>
            <span className="rt-gold-line" />
            <p>
              Fragrance is more than the final detail. It is a feeling, a
              presence, a small part of a moment that stays long after it has
              passed.
            </p>
            <a href="#house">DISCOVER THE RT POINT OF VIEW <ArrowUpRight size={14} /></a>
          </Reveal>
        </div>
        <div className="rt-manifesto-watermark" aria-hidden="true">R</div>
      </section>

      <section className="rt-collections" id="collections">
        <div className="rt-collection-heading">
          <span className="rt-eyebrow">02 / THE COLLECTIONS</span>
          <h2>Find the feeling<br /><em>that feels like you.</em></h2>
          <p>Two expressions. Two distinct worlds. One house.</p>
        </div>
        <div className="rt-collection-pair">
          <a className="rt-collection-panel rt-panel-him" href="/him">
            <img src="/images/rt-him.webp" alt="RT Perfumes collection for him" loading="lazy" />
            <span className="rt-panel-shade" />
            <span className="rt-panel-number">COLLECTION 01 / FOR HIM</span>
            <span className="rt-panel-title">A study in<br /><em>presence.</em></span>
            <span className="rt-panel-enter">DISCOVER FOR HIM <ArrowUpRight size={16} /></span>
            <span className="rt-panel-vertical">MASCULINE EXPRESSION</span>
          </a>
          <a className="rt-collection-panel rt-panel-her" href="/her">
            <img src="/images/rt-her.webp" alt="RT Perfumes collection for her" loading="lazy" />
            <span className="rt-panel-shade" />
            <span className="rt-panel-number">COLLECTION 02 / FOR HER</span>
            <span className="rt-panel-title">A softer<br /><em>statement.</em></span>
            <span className="rt-panel-enter">DISCOVER FOR HER <ArrowUpRight size={16} /></span>
            <span className="rt-panel-vertical">FEMININE EXPRESSION</span>
          </a>
        </div>
      </section>

      <section className="rt-signatures" id="signatures">
        <div className="rt-signatures-intro">
          <div>
            <span className="rt-eyebrow">03 / THE FRAGRANCE WARDROBE</span>
            <h2>Meet the<br /><em>signatures.</em></h2>
          </div>
          <p>Two names from the RT collection.<br />Each one begins a different story.</p>
        </div>

        <article className="rt-product-story rt-product-day">
          <div className="rt-product-visual">
            <img src="/images/rt-packaging.webp" alt="Day By Remvella by RT Perfumes" loading="lazy" />
            <span className="rt-product-code">RT — 001 / THE SIGNATURE EDITION</span>
            <span className="rt-product-side">DAY BY REMVELLA</span>
          </div>
          <div className="rt-product-info">
            <span className="rt-product-count">01 — FOR HIM</span>
            <div>
              <span className="rt-eyebrow">THE EVERYDAY SIGNATURE</span>
              <h3>Day <i>By</i><br />Remvella</h3>
              <p>A daily signature with a distinctive point of view. Made for the moments that become your own.</p>
              <a href={enquiry("Day By Remvella")} target="_blank" rel="noreferrer">
                ENQUIRE ABOUT DAY <ArrowUpRight size={16} />
              </a>
            </div>
            <span className="rt-product-ghost">01</span>
          </div>
        </article>

        <article className="rt-product-story rt-product-coco">
          <div className="rt-product-info">
            <span className="rt-product-count">02 — FOR HER</span>
            <div>
              <span className="rt-eyebrow">THE PRIVATE COLLECTION</span>
              <h3>Coco <i>By</i><br />Remvella</h3>
              <p>A softer kind of statement. An intimate presence that leaves the moment a little more memorable.</p>
              <a href={enquiry("Coco By Remvella")} target="_blank" rel="noreferrer">
                ENQUIRE ABOUT COCO <ArrowUpRight size={16} />
              </a>
            </div>
            <span className="rt-product-ghost">02</span>
          </div>
          <div className="rt-product-visual">
            <img src="/images/rt-her.webp" alt="Coco By Remvella by RT Perfumes" loading="lazy" />
            <span className="rt-product-code">RT — 002 / THE PRIVATE COLLECTION</span>
            <span className="rt-product-side">COCO BY REMVELLA</span>
          </div>
        </article>
        <p className="rt-product-footnote">For current availability, sizes and pricing, enquire directly with RT Perfumes.</p>
      </section>

      <section className="rt-house" id="house">
        <div className="rt-house-image">
          <img src="/images/rt-story.webp" alt="The visual world of RT Perfumes" loading="lazy" />
          <span>THE HOUSE OF RT — A STUDY IN PRESENCE</span>
        </div>
        <div className="rt-house-copy">
          <span className="rt-eyebrow">04 / THE HOUSE</span>
          <Reveal>
            <h2>Not just<br />a fragrance.<br /><em>A feeling.</em></h2>
            <p>
              RT Perfumes is built around a simple belief: fragrance is a
              personal language. One that speaks quietly, but stays with you.
            </p>
            <p>
              Every signature is an invitation to express yourself with
              confidence, elegance and intention.
            </p>
            <a href="/story">THE STORY OF RT <ArrowUpRight size={16} /></a>
          </Reveal>
          <span className="rt-house-signoff">Where Elegance Becomes Identity</span>
        </div>
      </section>

      <section className="rt-last-word">
        <img src="/images/rt-house.webp" alt="" loading="lazy" />
        <div className="rt-last-word-shade" />
        <Reveal className="rt-last-word-copy">
          <span className="rt-eyebrow">YOUR NEXT SIGNATURE</span>
          <h2>Make it<br /><em>unmistakably yours.</em></h2>
          <p>Explore the collection and find the fragrance that feels like your own.</p>
          <a href={enquiry()} target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> BEGIN YOUR ENQUIRY <ArrowUpRight size={16} />
          </a>
        </Reveal>
        <span className="rt-last-word-mark" aria-hidden="true">RT</span>
      </section>

      <footer className="rt-footer">
        <div className="rt-footer-top">
          <a className="rt-footer-mark" href="#top"><span>RT</span><small>PERFUMES</small></a>
          <div className="rt-footer-statement">
            <p>Where elegance<br /><em>becomes identity.</em></p>
            <span>A fragrance is the art of being remembered.</span>
          </div>
          <div className="rt-footer-links">
            <span>EXPLORE</span>
            <a href="#collections">Collections</a>
            <a href="#signatures">The signatures</a>
            <a href="/story">Our story</a>
            <a href="/faq">Frequently asked</a>
          </div>
          <div className="rt-footer-links">
            <span>CONNECT</span>
            <a href={enquiry()} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a>
            <a href="/contact">Contact RT <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="rt-footer-bottom">
          <span>© {new Date().getFullYear()} RT PERFUMES. ALL RIGHTS RESERVED.</span>
          <span>MADE TO BE REMEMBERED.</span>
          <a href="#top">BACK TO TOP <ArrowDownRight size={13} /></a>
        </div>
      </footer>
    </main>
  );
}
