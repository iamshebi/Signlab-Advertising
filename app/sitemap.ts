import type { MetadataRoute } from "next";
import { areas, services } from "@/lib/site";
import { SITE_URL } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/work", "/about", ...areas.map((a) => `/areas/${a.slug}`), "/faq", "/contact"];
  return paths.map((p) => ({ url: SITE_URL + p, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
