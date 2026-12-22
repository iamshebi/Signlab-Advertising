import type { Metadata } from "next";
import { meta } from "@/lib/seo";
import { ArrowUp, Faq, QuoteForm } from "@/components/client";
import { PageHead, Tag } from "@/components/ui";
import { MarkBase } from "@/components/ui-logo";
import { QUOTE_MSG, site, wa } from "@/lib/site";

export const metadata: Metadata = meta("Contact Us | Al Dhait, Ras Al Khaimah", `Call or WhatsApp Signlab Advertising on ${site.phone}, email ${site.email}, or visit us in Al Dhait, RAK.`, "/contact", "/ar/contact");

const contactFaq = [
  { q: "What are your working hours?", a: "We are open every day from 9 AM to 9 PM, including weekends. WhatsApp is the fastest way to reach us." },
  { q: "Where is Signlab Advertising located?", a: "Our office and workshop are in Al Dhait South, Ras Al Khaimah. We have one location and we deliver and install across the UAE." },
  { q: "How quickly will I get a quote?", a: "Send a photo of the location, rough sizes and your logo on WhatsApp. For most signs and print jobs we reply with a design idea and a clear quotation the same day." },
  { q: "Do you visit the site before making a sign?", a: "Yes. For shop signs, wall graphics and installations we visit to take exact measurements before production, so the finished sign fits properly." },
  { q: "Can you handle the signboard permit in Ras Al Khaimah?", a: "A RAK signboard permit has to be submitted by a licensed advertising company. Ask us about the permit when you request your quote and we will explain the documents and timing." },
];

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
              <p className="text-[13px] font-bold uppercase tracking-[.05em] text-ink/65">{k}</p>
              <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-1 block [overflow-wrap:anywhere] text-[22px] font-semibold transition-colors hover:text-red">{v}</a>
            </div>
          ))}
        </div>
        <div className="rv"><QuoteForm /></div>
      </section>
      <section className="wrap grid gap-10 pb-16 md:grid-cols-3 md:pb-24">
        <div className="rv border-t border-line pt-6">
          <h2 className="text-[22px] font-semibold">How to find us</h2>
          <p className="mt-3 text-ink/70">Signlab Advertising is in Al Dhait South, Ras Al Khaimah. Use the Google Maps link to get directions to our office and workshop. We have one location and serve customers across the UAE.</p>
        </div>
        <div className="rv border-t border-line pt-6">
          <h2 className="text-[22px] font-semibold">Opening hours</h2>
          <p className="mt-3 text-ink/70">Every day, 9 AM to 9 PM. Messages on WhatsApp outside these hours are answered the next morning.</p>
        </div>
        <div className="rv border-t border-line pt-6">
          <h2 className="text-[22px] font-semibold">What to send for a fast quote</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/70">
            <li>A photo of the shop, wall or vehicle</li>
            <li>Rough sizes, if you have them</li>
            <li>Your logo or trade name</li>
            <li>Your location and the date you need it by</li>
          </ul>
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="h2 rv mb-6">Questions before you contact us</h2>
        <Faq items={contactFaq} />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: contactFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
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
