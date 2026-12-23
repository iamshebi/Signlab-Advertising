import type { MetadataRoute } from "next";
import { areas, services } from "@/lib/site";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/url";
import { rakPages } from "@/lib/rak";
import { posts } from "@/lib/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/work", "/about", ...areas.map((a) => `/areas/${a.slug}`), "/guides", ...guides.map((g) => `/guides/${g.slug}`), "/faq", "/contact", "/ar", ...services.map((s) => `/ar/services/${s.slug}`), "/ar/contact", "/ar/guides", ...guides.map((g) => `/ar/guides/${g.slug}`), ...rakPages.flatMap((r) => [`/ras-al-khaimah/${r.slug}`, `/ar/ras-al-khaimah/${r.slug}`]), "/ar/ras-al-khaimah", "/whats-new", "/ar/whats-new", ...posts.flatMap((p) => [`/whats-new/${p.slug}`, `/ar/whats-new/${p.slug}`])];
  return paths.map((p) => ({ url: SITE_URL + p, lastModified: lastChanged(p), changeFrequency: "monthly", priority: p === "" ? 1 : p.startsWith("/services") || p.startsWith("/ras-al-khaimah") ? 0.9 : 0.7 }));
}

/** The date each page last really changed, so Google can trust the dates. Update SITE_UPDATED when page text changes. */
const SITE_UPDATED = "2026-12-23";
function lastChanged(path: string) {
  const p = path.replace(/^\/ar/, "");
  const post = posts.find((x) => p === `/whats-new/${x.slug}`);
  if (post) return new Date(post.date);
  if (p.startsWith("/guides/")) return new Date("2026-12-17");
  if (p.startsWith("/ras-al-khaimah/")) return new Date("2026-12-22");
  return new Date(SITE_UPDATED);
}
