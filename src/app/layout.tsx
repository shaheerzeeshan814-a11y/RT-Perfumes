import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Italiana, Jost } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const italiana = Italiana({ variable: "--font-italiana", subsets: ["latin"], weight: "400", display: "swap" });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["300", "400"], display: "swap" });

export const metadata: Metadata = {
  title: {
    template: "%s — RT Perfumes",
    default: "RT Perfumes — Where Elegance Becomes Identity",
  },
  description: "RT Perfumes — Discover two signature fragrance expressions. Explore the collection and enquire directly via WhatsApp.",
  metadataBase: new URL("https://rt-perfumes.vercel.app"),
  alternates: { canonical: "https://rt-perfumes.vercel.app" },
  openGraph: {
    title: "RT Perfumes — Where Elegance Becomes Identity",
    description: "A fragrance is a personal signature. Discover the RT Perfumes collection.",
    type: "website",
    url: "https://rt-perfumes.vercel.app",
    siteName: "RT Perfumes",
  },
  twitter: {
    card: "summary_large_image",
    title: "RT Perfumes — Where Elegance Becomes Identity",
    description: "Discover the RT Perfumes collection.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#151311",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <html lang="en" className={cormorant.variable + " " + dmSans.variable + " " + italiana.variable + " " + jost.variable}>
        <body className="min-h-full flex flex-col bg-obsidian text-ivory">{children}</body>
      </html>
    </LenisProvider>
  );
}
