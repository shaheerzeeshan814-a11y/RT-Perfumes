"use client";

import * as React from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";

export interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <div className={`min-h-screen bg-obsidian text-ivory ${className ?? ""}`}>
      <Navigation />
      {children}
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
