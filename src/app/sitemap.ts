type Route = {
  url: string;
  lastModified: string;
  changeFrequency?: string;
  priority?: number;
};

const baseUrl = "https://rt-perfumes.vercel.app";

const routes: Route[] = [
  { url: `${baseUrl}/`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 1 },
  { url: `${baseUrl}/shop`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.8 },
  { url: `${baseUrl}/shop/obsidian-nocturne`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.6 },
  { url: `${baseUrl}/shop/champagne-rose`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.6 },
  { url: `${baseUrl}/him`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.8 },
  { url: `${baseUrl}/her`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.8 },
  { url: `${baseUrl}/story`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.7 },
  { url: `${baseUrl}/contact`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.7 },
  { url: `${baseUrl}/faq`, lastModified: new Date().toISOString(), changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): Route[] {
  return routes;
}
