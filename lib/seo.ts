import type { Metadata } from "next";
import { services, site } from "./site";
import { SITE_URL } from "./url";

/** Page metadata with matching Google, WhatsApp and social preview text. */
export function meta(title: string, description: string, path: string, ar?: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, ...(ar ? { languages: { en: path, ar, "x-default": path } } : {}) },
    openGraph: { type: "website", siteName: site.name, url: path, title: `${title} | ${site.name}`, description, locale: "en_AE" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export const BUSINESS_ID = `${SITE_URL}/#business`;

/** The business, as Google reads it. Only facts the client has confirmed. */
export const businessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: site.name,
  description: "Signage, printing and branding company in Al Dhait, Ras Al Khaimah. Design, print, fabrication and installation for businesses across the UAE.",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  telephone: "+971553363202",
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Al Dhait", addressRegion: "Ras Al Khaimah", addressCountry: "AE" },
  hasMap: site.maps,
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "21:00" }],
  areaServed: ["Ras Al Khaimah", "Dubai", "Sharjah", "Abu Dhabi", "Ajman", "Umm Al Quwain", "Fujairah"].map((name) => ({ "@type": "AdministrativeArea", name })),
  knowsLanguage: ["en", "ar"],
  sameAs: [site.instagram, site.maps, site.reviews],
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
