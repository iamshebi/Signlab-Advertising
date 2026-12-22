import type { Metadata } from "next";
import { BUSINESS_ID, meta } from "@/lib/seo";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/url";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUp } from "@/components/client";
import { Cta, PageHead, Pic, Tag } from "@/components/ui";
import { services, wa } from "@/lib/site";
import { serviceGallery, serviceImg } from "@/lib/photos";
import { rakPages } from "@/lib/rak";

const words = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen"];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? meta(`${s.title} in Ras Al Khaimah`, s.intro, `/services/${s.slug}`, `/ar/services/${s.slug}`) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = services.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const s = services[idx];
  const next = services[(idx + 1) % services.length];
  const num = String(idx + 1).padStart(2, "0");
  const ld = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro, url: `${SITE_URL}/services/${s.slug}`, serviceType: s.title, provider: { "@id": BUSINESS_ID }, areaServed: { "@type": "Country", name: "United Arab Emirates" }, hasOfferCatalog: { "@type": "OfferCatalog", name: s.title, itemListElement: s.items.map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: it.name, description: it.text } })) } },
  ];
  return (
    <main>
      <PageHead label={`Service ${num}`} title={s.title} intro={s.intro} crumb={[{ href: "/services", name: "Services" }, { href: `/services/${s.slug}`, name: s.title }]}>
        <div className="flex flex-wrap gap-2.5">
          <a href={wa(`Hello Signlab, I would like a quote for ${s.title}.`)} target="_blank" rel="noreferrer" className="btn b-red">Ask for a quote <ArrowUp /></a>
          <Link href={`/services/${next.slug}`} className="btn b-w">Next service <ArrowUp /></Link>
        </div>
      </PageHead>

      <section className="wrap grid items-start gap-12 py-20 md:grid-cols-[1fr_1.25fr] md:gap-16 md:py-28">
        <Pic p={serviceImg[s.slug]} alt={s.title} sizes="(min-width:768px) 42vw, 92vw" className="h-[380px] md:sticky md:top-28 md:h-[620px]" />
        <div>
          <Tag className="rv">What&apos;s included</Tag>
          <h2 className="h2 rv mb-7 mt-5 !text-[clamp(32px,3.2vw,44px)]">{words[s.items.length]} ways <span className="g">we can help.</span></h2>
          {s.itemsLabel && <p className="rv -mt-3 mb-6 text-[14px] font-bold uppercase tracking-[.05em] text-ink/65">By {s.itemsLabel.toLowerCase()}</p>}
          <div className="grid gap-x-8 sm:grid-cols-2">
            {s.items.map((it, i) => (
              <div key={it.name} className="rv border-t border-line py-[22px]" style={{ ["--rd" as string]: `${(i % 2) * 0.08}s` }}>
                <p className="text-[13px] font-bold text-red">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1.5 text-[20px] font-semibold">{it.name}</h3>
                <p className="mt-1.5 text-[15px] text-ink/65">{it.text}</p>
              </div>
            ))}
          </div>
          {s.note && <p className="rv mt-6 rounded-[14px] bg-soft p-5 text-[15.5px] text-ink/70"><b className="text-ink">{s.note.split(":")[0]}:</b>{s.note.slice(s.note.indexOf(":") + 1)}</p>}
        </div>
      </section>

      <section className="wrap grid gap-4 pb-20 md:grid-cols-3 md:pb-28">
        {serviceGallery[s.slug].map((p, i) => <Pic key={p} p={p} alt={`${s.title} by Signlab`} sizes="(min-width:768px) 30vw, 92vw" className="h-[340px] md:h-[400px]" delay={i * 0.1} />)}
      </section>

      {rakPages.some((r) => r.service === s.slug) && (
        <section className="wrap pb-20 md:pb-28">
          <Tag className="rv">In Ras Al Khaimah</Tag>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {rakPages.filter((r) => r.service === s.slug).map((r) => (
              <li key={r.slug}><Link href={`/ras-al-khaimah/${r.slug}`} className="rv group block h-full rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[20px] font-semibold group-hover:text-red">{r.en.short} in RAK</span><span className="mt-2 block text-[15px] text-ink/65">{r.en.intro}</span></Link></li>
            ))}
          </ul>
        </section>
      )}

      {guides.some((g) => g.service === s.slug) && (
        <section className="wrap pb-20 md:pb-28">
          <Tag className="rv">Helpful guides</Tag>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {guides.filter((g) => g.service === s.slug).map((g) => (
              <li key={g.slug}><Link href={`/guides/${g.slug}`} className="rv group block rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[20px] font-semibold group-hover:text-red">{g.title}</span><span className="mt-2 block text-[15px] text-ink/65">{g.description}</span></Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="bg-soft py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <div><Tag className="rv">Common questions</Tag><h2 className="h2 rv mt-5 !text-[clamp(32px,3.2vw,44px)]">Good to <span className="g">know.</span></h2></div>
          <div>
            {s.faq.map((f, i) => (
              <div key={i} className="rv border-t border-line py-6" style={{ ["--rd" as string]: `${i * 0.08}s` }}>
                <h3 className="text-[20px] font-semibold">{f.q}</h3>
                <p className="mt-2.5 max-w-[70ch] text-ink/60">{f.a}</p>
              </div>
            ))}
            <div className="rv flex flex-wrap gap-2.5 border-t border-line pt-8">
              <a href={wa(`Hello Signlab, I would like a quote for ${s.title}.`)} target="_blank" rel="noreferrer" className="btn b-red">Ask for a quote <ArrowUp /></a>
              <Link href={`/services/${next.slug}`} className="btn b-o !h-auto min-h-12 !whitespace-normal py-3 text-left">Next service: {next.title} <ArrowUp /></Link>
            </div>
          </div>
        </div>
      </section>
      <div className="h-6 md:h-8" />
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
