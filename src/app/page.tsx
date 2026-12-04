"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/components/providers/LenisProvider";
import { registerScrollTrigger } from "@/lib/scroll";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";
import { LoadingScreen } from "@/components/loading/LoadingScreen";
import { HeroSection } from "@/components/hero/HeroSection";
import { BrandManifesto } from "@/components/sections/BrandManifesto";
import { Collections } from "@/components/sections/Collections";
import { FeaturedFragrances } from "@/components/sections/FeaturedFragrances";
import { BrandStory } from "@/components/sections/BrandStory";
import { Benefits } from "@/components/sections/Benefits";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FinalConversion } from "@/components/sections/FinalConversion";

export default function Home() {
  const lenis = useLenis();
  const mounted = useRef(false);

  useEffect(() => {
    if (!lenis || mounted.current) return;
    mounted.current = true;
    registerScrollTrigger();

    // Sync Lenis with GSAP ScrollTrigger
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    lenis.on("scroll", ScrollTrigger.update);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      lenis.off("scroll", ScrollTrigger.update);
    };
  }, [lenis]);

  return (
    <LoadingScreen autoEnter>
      <div className="relative z-10 min-h-screen bg-obsidian text-ivory">
        <Navigation />
        <HeroSection />
        <BrandManifesto />
        <Collections />
        <FeaturedFragrances />
        <BrandStory />
        <Benefits />
        <Bestsellers />
        <Testimonials />
        <FAQ />
        <FinalConversion />
        <Footer />
        <WhatsAppFloating />
      </div>
    </LoadingScreen>
  );
}
