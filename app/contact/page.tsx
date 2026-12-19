import type { Metadata } from "next";
import { meta } from "@/lib/seo";
import { ArrowUp, QuoteForm } from "@/components/client";
import { PageHead, Tag } from "@/components/ui";
import { MarkBase } from "@/components/ui-logo";
import { QUOTE_MSG, site, wa } from "@/lib/site";

export const metadata: Metadata = meta("Contact", `Call or WhatsApp Signlab Advertising on ${site.phone}, email ${site.email}, or visit us in Al Dhait, RAK.`, "/contact", "/ar/contact");

export default function Contact() {
  const cards: [string, string, string][] = [
    ["Call", site.phone, site.phoneHref],
    ["WhatsApp", "Chat with us", wa(QUOTE_MSG)],
    ["Email", site.email, `mailto:${site.email}`],
    ["Visit", `${site.address} (Get directions)`, site.maps],
    ["Instagram", site.instagramHandle, site.instagram],
    ["Worked with us?", "Leave a Google review", site.reviews],
  ];
  return (
    <main>
      <PageHead label="Contact" title="Let’s talk about your project." crumb={[{ href: "/contact", name: "Contact" }]} />
      <section className="wrap grid gap-12 py-16 md:grid-cols-[1fr_1.15fr] md:gap-16 md:py-24">
        <div>
          {cards.map(([k, v, h], i) => (
            <div key={k} className="rv border-t border-line py-[22px]" style={{ ["--rd" as string]: `${i * 0.06}s` }}>
              <p className="text-[13px] font-bold uppercase tracking-[.05em] text-ink/45">{k}</p>
              <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-1 block [overflow-wrap:anywhere] text-[22px] font-semibold transition-colors hover:text-red">{v}</a>
            </div>
          ))}
        </div>
        <div className="rv"><QuoteForm /></div>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <a href={site.maps} target="_blank" rel="noreferrer" className="rv group relative grid min-h-[380px] place-items-center overflow-hidden rounded-[18px] bg-soft p-8 text-center">
          <div className="relative">
            <Tag>Map</Tag>
            <p className="h2 mt-5">Visit us</p>
            <p className="mt-2 text-ink/60">Signlab Advertising, Al Dhait, RAK</p>
            <MarkBase className="mx-auto mt-6 h-12 w-auto transition-transform duration-700 group-hover:-translate-y-1.5" />
            <span className="btn b-k mt-6">Open in Google Maps <ArrowUp /></span>
          </div>
        </a>
      </section>
    </main>
  );
}
