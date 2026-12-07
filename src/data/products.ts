export type Product = {
  id: string;
  name: string;
  collection: "him" | "her" | "unisex";
  slug: string;
  description: string;
  fragranceFamily: string;
  notes?: { top: string[]; middle: string[]; base: string[] };
  sizes: Array<{ ml: number; price: number }>;
  image: string;
  gallery: string[];
  isPlaceholder: boolean;
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "rt-001",
    name: "Day By Remvella",
    collection: "him",
    slug: "day-by-remvella",
    description: "A distinctive everyday signature from RT Perfumes. Enquire directly for the official fragrance profile, available sizes and current price.",
    fragranceFamily: "Details on enquiry",
    sizes: [],
    image: "/images/day-by-remvella.webp",
    gallery: ["/images/day-by-remvella.webp"],
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "rt-002",
    name: "Coco By Remvella",
    collection: "her",
    slug: "coco-by-remvella",
    description: "A softer expression of personal style from RT Perfumes. Enquire directly for the official fragrance profile, available sizes and current price.",
    fragranceFamily: "Details on enquiry",
    sizes: [],
    image: "/images/coco-by-remvella.webp",
    gallery: ["/images/coco-by-remvella.webp"],
    isPlaceholder: true,
    featured: true,
  },
];

export const PLACEHOLDER_NOTICE =
  "Official fragrance notes, available sizes, prices and stock are confirmed directly by RT Perfumes during enquiry.";
