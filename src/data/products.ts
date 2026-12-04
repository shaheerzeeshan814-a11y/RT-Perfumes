import { formatPricePKR } from "@/lib/utils";

export type Product = {
  id: string;
  name: string;
  collection: "him" | "her" | "unisex";
  slug: string;
  description: string;
  fragranceFamily: string;
  notes?: {
    top: string[];
    middle: string[];
    base: string[];
  };
  sizes: Array<{ ml: number; price: number }>;
  image: string;
  gallery: string[];
  isPlaceholder: boolean;
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "rt-001",
    name: "Obsidian Nocturne",
    collection: "him",
    slug: "obsidian-nocturne",
    description:
      "A deep, nocturnal fragrance built around aged oud, smoky resins and black amber. Temporary placeholder — official description to be supplied by RT Perfumes.",
    fragranceFamily: "Oriental Woody",
    notes: {
      top: ["Bergamot", "Black Pepper"],
      middle: ["Oud", "Incense", "Rose"],
      base: ["Amber", "Musk", "Vanilla"],
    },
    sizes: [{ ml: 50, price: 18500 }, { ml: 100, price: 31000 }],
    image: "/images/products/obsidian-nocturne.jpg",
    gallery: ["/images/products/obsidian-nocturne.jpg"],
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "rt-002",
    name: "Champagne Rose",
    collection: "her",
    slug: "champagne-rose",
    description:
      "An expressive floral centered on Bulgarian rose, peony and a whisper of champagne accord. Temporary placeholder — official description to be supplied by RT Perfumes.",
    fragranceFamily: "Floral",
    notes: {
      top: ["Lychee", "Bergamot"],
      middle: ["Bulgarian Rose", "Peony", "Jasmine"],
      base: ["Musk", "Amberwood", "Vanilla"],
    },
    sizes: [{ ml: 50, price: 19500 }, { ml: 100, price: 33000 }],
    image: "/images/products/champagne-rose.jpg",
    gallery: ["/images/products/champagne-rose.jpg"],
    isPlaceholder: true,
    featured: true,
  },
];

export const PLACEHOLDER_NOTICE =
  "All products, prices and descriptions shown above are temporary placeholders. They will be replaced with the official RT Perfumes catalogue once supplied.";
