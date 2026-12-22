import type { MetadataRoute } from "next";
import { areas, services } from "@/lib/site";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/url";
import { rakPages } from "@/lib/rak";
import { posts } from "@/lib/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/work", "/about", ...areas.map((a) => `/areas/${a.slug}`), "/guides", ...guides.map((g) => `/guides/${g.slug}`), "/faq", "/contact", "/ar", ...services.map((s) => `/ar/services/${s.slug}`), "/ar/contact", "/ar/guides", ...guides.map((g) => `/ar/guides/${g.slug}`), ...rakPages.flatMap((r) => [`/ras-al-khaimah/${r.slug}`, `/ar/ras-al-khaimah/${r.slug}`]), "/ar/ras-al-khaimah", "/whats-new", "/ar/whats-new", ...posts.flatMap((p) => [`/whats-new/${p.slug}`, `/ar/whats-new/${p.slug}`])];
  return paths.map((p) => ({ url: SITE_URL + p, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : p.startsWith("/services") || p.startsWith("/ras-al-khaimah") ? 0.9 : 0.7 }));
}
