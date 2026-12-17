import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Intro, Motion } from "@/components/client";
import { Fab, Footer } from "@/components/ui";

import { SITE_URL as URL_ } from "@/lib/url";

export const metadata: Metadata = {
  metadataBase: new URL(URL_),
  title: { default: "Signlab Advertising | Signage, Printing & Branding in RAK, UAE", template: "%s | Signlab Advertising" },
  description: "Signlab Advertising designs, prints and installs signage letters, LED screens, shop signs, vehicle wraps, exhibition stands, uniforms, menus and print. Based in Al Dhait, RAK, serving the whole UAE.",
  openGraph: { type: "website", siteName: "Signlab Advertising", url: URL_, title: "Signlab Advertising | Your complete signage & branding partner", description: "Signage, printing and branding from RAK, across the UAE. Design, print and install, all under one roof." },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

const ld = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Signlab Advertising",
  telephone: "+971553363202",
  email: "info@signlabadvertising.ae",
  url: URL_,
  areaServed: "AE",
  address: { "@type": "PostalAddress", addressLocality: "Al Dhait", addressRegion: "Ras Al Khaimah", addressCountry: "AE" },
  sameAs: ["https://www.instagram.com/signlab.ae", "https://maps.app.goo.gl/1tJJwbiU12ri4ohn8"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Show the logo intro once per visit; decided before the page paints so nothing flashes. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(!sessionStorage.getItem("sl-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-on");sessionStorage.setItem("sl-intro","1")}}catch(e){}` }} />
      </head>
      <body>
        <Intro />
        <Motion />
        {children}
        <Footer />
        <Fab />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Analytics />
      </body>
    </html>
  );
}
