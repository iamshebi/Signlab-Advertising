import type { Metadata } from "next";
import { services, site } from "./site";
import { SITE_URL } from "./url";

/** Page metadata with matching Google, WhatsApp and social preview text. */
export function meta(title: string, description: string, path: string, ar?: string): Metadata {
  const full = fitTitle(title);
  const desc = clamp(description);
  return {
    title: { absolute: full },
    description: desc,
    alternates: { canonical: path, ...(ar ? { languages: { en: path, ar, "x-default": path } } : {}) },
    openGraph: { type: "website", siteName: site.name, url: path, title: full, description: desc, locale: "en_AE", images: [OG] },
    twitter: { card: "summary_large_image", title: full, description: desc, images: [OG.url] },
  };
}

/** Share image used for every page (WhatsApp, LinkedIn, X, Facebook previews). */
export const OG = { url: "/opengraph-image", width: 1200, height: 630, alt: "Signlab Advertising, signage, printing and branding in Ras Al Khaimah" };

/** Keep titles inside what Google shows (about 60 characters): full brand if it fits, short brand if not. */
export function fitTitle(title: string, brand = site.name, short = "Signlab") {
  if (`${title} | ${brand}`.length <= 60) return `${title} | ${brand}`;
  if (`${title} | ${short}`.length <= 62) return `${title} | ${short}`;
  return title;
}

/** Trim a description to what Google shows (about 158 characters), ending on a full sentence or word. */
export function clamp(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const dot = cut.lastIndexOf(". ");
  if (dot > 90) return cut.slice(0, dot + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

export const BUSINESS_ID = `${SITE_URL}/#business`;

/** The business, as Google reads it. Only facts the client has confirmed. */
export const businessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: site.name,
  legalName: "SIGN LAB ADVERTISING",
  alternateName: ["Signlab", "SIGNLAB Advertising", "Sign Lab Advertising", "SIGN LAB ADVERTISING", "ساين لاب للإعلان"],
  description: "Signage, printing and branding company in Al Dhait, Ras Al Khaimah. Design, print, fabrication and installation for businesses across the UAE.",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
  image: [`${SITE_URL}/opengraph-image`, `${SITE_URL}/logo.png`],
  telephone: "+971553363202",
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "Shop 15", addressLocality: "Al Dhait", addressRegion: "Ras Al Khaimah", addressCountry: "AE" },
  hasMap: site.maps,
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "21:00" }],
  areaServed: ["Ras Al Khaimah", "Dubai", "Sharjah", "Abu Dhabi", "Ajman", "Umm Al Quwain", "Fujairah"].map((name) => ({ "@type": "AdministrativeArea", name })),
  knowsLanguage: ["en", "ar"],
  knowsAbout: ["Signage", "LED screens", "Shop signs", "Large format printing", "Vehicle wraps", "Exhibition stands", "Corporate printing", "Packaging", "Uniform printing", "Menu design", "Branding"],
  sameAs: [site.instagram, "https://www.facebook.com/profile.php?id=61597702412564", site.maps, site.reviews],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Signage, printing and branding services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${SITE_URL}/services/${s.slug}` } })),
  },
};

export function breadcrumbLd(crumb: { href: string; name: string }[]) {
  const all = [{ href: "/", name: "Home" }, ...crumb];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + (c.href === "/" ? "" : c.href) })),
  };
}
