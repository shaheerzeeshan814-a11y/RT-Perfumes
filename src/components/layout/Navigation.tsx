"use client";

import * as React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import NextLink from "next/link";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { Link } from "@/components/ui/link";
import { Emblem } from "@/components/layout/Emblem";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
  { href: "/him", label: "For Him" },
  { href: "/her", label: "For Her" },
  { href: "/story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);

  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      window.requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        setScrolled(y > 40);
        ticking.current = false;
      });
      ticking.current = true;
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  const navClasses = cn(
    "fixed top-0 left-0 right-0 z-50 pointer-events-none",
    scrolled
      ? "bg-obsidian/80 backdrop-blur-md border-b border-white/5"
      : "bg-transparent"
  );

  return (
    <nav ref={navRef} className={navClasses}>
      <div className="pointer-events-auto absolute inset-0" />
      <div className="relative max-w-[1500px] mx-auto w-full px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Brand */}
          <NextLink
            href="/"
            className="pointer-events-auto flex items-center gap-3 z-10"
            onClick={close}
          >
            <Emblem size={36} className="text-rose-gold" />
            <span className="font-display font-semibold tracking-tight text-ivory text-sm md:text-base hidden sm:block">
              RT PERFUMES
            </span>
          </NextLink>

          {/* Desktop links */}
          <div className="pointer-events-auto hidden md:flex items-center gap-8 md:gap-10 z-10">
            {NAV_LINKS.map((link) => (
              <NextLink
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-body tracking-tight uppercase text-champagne/70 hover:text-ivory transition-colors relative",
                  isActive(link.href) && "text-ivory"
                )}
                onClick={close}
              >
                {link.label}
              </NextLink>
            ))}
            <Link
              href={"/contact"}
              variant="ghost"
              className="hidden sm:block"
              onClick={close}
            >
              Contact
            </Link>
            <a
              href="https://wa.me/+923143004002"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2 rounded bg-rose-gold text-obsidian text-xs font-body uppercase tracking-widest font-semibold hover:bg-champagne transition-colors"
              onClick={close}
            >
              <WhatsAppIcon size={14} className="shrink-0" />
              WhatsApp
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="pointer-events-auto md:hidden text-ivory z-10"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={toggle}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-0 right-0 bg-obsidian/95 backdrop-blur z-40 border-b border-white/10 pt-8 pb-12 px-6 md:px-12"
            onClick={(e) => {
              if ((e.target as HTMLElement).tagName === "A") close();
            }}
          >
            <div className="space-y-6">
              {NAV_LINKS.map((link) => (
                <NextLink
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block text-xl font-display font-semibold tracking-tight text-ivory",
                    isActive(link.href) && "text-rose-gold"
                  )}
                  onClick={close}
                >
                  {link.label}
                </NextLink>
              ))}
              <div className="border-t border-white/10 pt-6">
                <a
                  href="https://wa.me/+923143004002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-4 rounded-lg bg-rose-gold/10 text-rose-gold text-sm font-body uppercase tracking-widest font-semibold border border-rose-gold/30 hover:bg-rose-gold hover:text-obsidian transition-colors"
                >
                  <WhatsAppIcon size={16} className="shrink-0" />
                  WhatsApp Enquiry
                </a>
                <a
                  href="/contact"
                  className="block mt-4 text-center text-sm font-body text-champagne/60 hover:text-ivory transition-colors"
                  onClick={close}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
