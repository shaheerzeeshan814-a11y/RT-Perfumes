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
    description: "A distinctive everyday signature from RT Perfumes, created for a confident and considered presence.",
    fragranceFamily: "Signature fragrance",
    sizes: [],
    image: "/images/day-by-remvella.avif",
    gallery: ["/images/day-by-remvella.avif"],
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "rt-002",
    name: "Coco By Remvella",
    collection: "her",
    slug: "coco-by-remvella",
    description: "A softer expression of personal style from RT Perfumes, defined by an elegant and expressive character.",
    fragranceFamily: "Signature fragrance",
    sizes: [],
    image: "/images/coco-by-remvella.avif",
    gallery: ["/images/coco-by-remvella.avif"],
    isPlaceholder: true,
    featured: true,
  },
];

export const PLACEHOLDER_NOTICE =
  "For fragrance details, sizes, pricing and availability, contact RT Perfumes directly.";

