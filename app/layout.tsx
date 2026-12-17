import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Intro, Motion } from "@/components/client";
import { Fab, Footer } from "@/components/ui";

import { SITE_URL as URL_ } from "@/lib/url";
import { businessLd } from "@/lib/seo";

// Google Search Console HTML-tag code (only the content="..." value). Leave empty when verifying by DNS.
const GOOGLE_VERIFY = "";

export const metadata: Metadata = {
  metadataBase: new URL(URL_),
  title: { default: "Signlab Advertising | Signage, Printing & Branding Company in Ras Al Khaimah, UAE", template: "%s | Signlab Advertising" },
  description: "Signlab Advertising designs, prints and installs signage letters, LED screens, shop signs, vehicle wraps, exhibition stands, uniforms, menus and print. Based in Al Dhait, RAK, serving the whole UAE.",
  openGraph: { type: "website", siteName: "Signlab Advertising", url: "/", locale: "en_AE", title: "Signlab Advertising | Your complete signage & branding partner", description: "Signage, printing and branding from RAK, across the UAE. Design, print and install, all under one roof." },
  twitter: { card: "summary_large_image" },
  ...(GOOGLE_VERIFY ? { verification: { google: GOOGLE_VERIFY } } : {}),
  keywords: ["signage company Ras Al Khaimah", "sign boards RAK", "printing press RAK", "LED screens UAE", "vehicle branding RAK", "exhibition stands UAE", "uniform printing RAK", "menu printing", "Signlab Advertising"],
  alternates: { canonical: "/", languages: { en: "/", ar: "/ar", "x-default": "/" } },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#ffffff" };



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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessLd) }} />
        <Analytics />
      </body>
    </html>
  );
}
