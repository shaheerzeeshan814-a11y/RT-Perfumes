import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s — RT Perfumes",
    default: "RT Perfumes — Where Elegance Becomes Identity",
  },
  description:
    "RT Perfumes — Luxury fragrances from Pakistan. Where elegance becomes identity. Discover our collections and order via WhatsApp.",
  metadataBase: new URL("https://rt-perfumes.vercel.app"),
  alternates: { canonical: "https://rt-perfumes.vercel.app" },
  openGraph: {
    title: "RT Perfumes — Where Elegance Becomes Identity",
    description:
      "Luxury fragrances from Pakistan. Order via WhatsApp. Where elegance becomes identity.",
    type: "website",
    url: "https://rt-perfumes.vercel.app",
    siteName: "RT Perfumes",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RT Perfumes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RT Perfumes — Where Elegance Becomes Identity",
    description: "Luxury fragrances. Order via WhatsApp in Pakistan.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080706",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LenisProvider>
      <html
        lang="en"
        className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-obsidian text-ivory font-body selection:bg-rose-gold selection:text-obsidian">
          {children}
        </body>
      </html>
    </LenisProvider>
  );
}
