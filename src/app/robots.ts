type Robots = {
  rules: Array<{ userAgent: string; allow: string }>;
  sitemap: string;
};

const baseUrl = "https://rt-perfumes.vercel.app";

export default function robots(): Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
