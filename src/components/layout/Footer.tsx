"use strict";

import * as React from "react";
import NextLink from "next/link";
import { Link } from "@/components/ui/link";
import { Button } from "@/components/ui/button";
import { Emblem } from "@/components/layout/Emblem";
import { Mail, MapPin } from "lucide-react";
import { WhatsAppIcon, InstagramIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const COLLECTION_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/him", label: "For Him" },
  { href: "/her", label: "For Her" },
];

const INFO_LINKS = [
  { href: "/story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian text-ivory">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16 mb-16 lg:mb-20">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Emblem size={34} className="text-rose-gold" />
              <span className="font-display font-semibold tracking-tight text-sm lg:text-base">
                RT PERFUMES
              </span>
            </div>
            <p className="text-sm text-champagne/60 leading-relaxed max-w-xs">
              Where Elegance Becomes Identity. Luxury fragrances crafted for
              those who wear their presence.
            </p>
            <div className="mt-8 flex gap-4">
              <a
                href="https://instagram.com/rtperfumes"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded border border-white/10 flex items-center justify-center text-champagne/40 hover:text-ivory hover:border-rose-gold transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-champagne mb-6">
              Collections
            </h3>
            <ul className="space-y-4">
              {COLLECTION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <div>
            <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-champagne mb-6">
              Brand
            </h3>
            <ul className="space-y-4">
              {INFO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-champagne mb-6">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-champagne/60 leading-relaxed">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="shrink-0 text-rose-gold mt-0.5" />
                <span className="leading-none">
                  Karachi, Pakistan<br />
                  Orders via WhatsApp
                </span>
              </li>
              <li className="flex items-center gap-3">
                <WhatsAppIcon size={16} className="shrink-0 text-rose-gold" />
                <a
                  href="https://wa.me/+923143004002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory hover:text-rose-gold transition-colors"
                >
                  +92 314 3004002
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-rose-gold mt-0.5" />
                <a
                  href="mailto:hello@rtperfumes.com"
                  className="text-ivory hover:text-rose-gold transition-colors"
                >
                  hello@rtperfumes.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="divider mb-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-champagne/50">
          <p className="font-body tracking-tight">
            RT Perfumes. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/shop">Shop All</Link>
            <Link href="/story">Our Story</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
