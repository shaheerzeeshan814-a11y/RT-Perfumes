import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Italiana, Jost } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";

const italiana = Italiana({ variable: "--font-italiana", subsets: ["latin"], weight: "400", display: "swap" });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["300", "400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: { template: "%s — RT Perfumes", default: "RT Perfumes — Where Elegance Becomes Identity" },
  description: "Discover RT Perfumes: a world of expressive fragrances, crafted to become your personal signature. Explore the collections and enquire directly via WhatsApp.",
  metadataBase: new URL("https://rt-perfumes.vercel.app"),
  alternates: { canonical: "https://rt-perfumes.vercel.app" },
  openGraph: {
    title: "RT Perfumes — Where Elegance Becomes Identity",
    description: "A fragrance is a personal signature. Discover RT Perfumes.",
    type: "website",
    url: "https://rt-perfumes.vercel.app",
    siteName: "RT Perfumes",
  },
  twitter: { card: "summary_large_image", title: "RT Perfumes — Where Elegance Becomes Identity" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#100d0b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <html lang="en" className={italiana.variable + " " + cormorant.variable + " " + jost.variable}>
        <body className="min-h-full bg-obsidian text-ivory">{children}</body>
      </html>
    </LenisProvider>
  );
}
