import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUp } from "@/components/client";
import { Cta, PageHead, Pic, Tag } from "@/components/ui";
import { BUSINESS_ID, meta } from "@/lib/seo";
import { RAK_UPDATED, rakPages } from "@/lib/rak";
import { posts, fmtDate } from "@/lib/news";
import { services, wa } from "@/lib/site";
import { SITE_URL } from "@/lib/url";

export function generateStaticParams() {
  return rakPages.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = rakPages.find((x) => x.slug === slug);
  return r ? meta(r.en.title, r.en.intro, `/ras-al-khaimah/${r.slug}`, `/ar/ras-al-khaimah/${r.slug}`) : {};
}

export default async function RakPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = rakPages.find((x) => x.slug === slug);
  if (!r) notFound();
  const c = r.en;
  const svc = services.find((s) => s.slug === r.service);
  const related = rakPages.filter((x) => x.slug !== r.slug && true).sort((a, b) => Number(b.service === r.service) - Number(a.service === r.service)).slice(0, 6);
  const news = posts.filter((p) => p.rak === r.slug);
  const url = `${SITE_URL}/ras-al-khaimah/${r.slug}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: c.title, serviceType: c.short, description: c.intro, url, provider: { "@id": BUSINESS_ID }, areaServed: { "@type": "City", name: "Ras Al Khaimah" }, availableLanguage: ["en", "ar"] },
    { "@context": "https://schema.org", "@type": "WebPage", url, name: c.title, dateModified: RAK_UPDATED, inLanguage: "en", about: { "@id": BUSINESS_ID } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <PageHead label="Ras Al Khaimah" title={c.title} intro={c.intro} crumb={[{ href: "/areas/ras-al-khaimah", name: "Ras Al Khaimah" }, { href: `/ras-al-khaimah/${r.slug}`, name: c.short }]}>
        <div className="flex flex-wrap gap-2.5">
          <a href={wa(`Hello Signlab, I would like a quote for ${c.short} in Ras Al Khaimah.`)} target="_blank" rel="noreferrer" className="btn b-red">Ask for a quote <ArrowUp /></a>
          <Link href={`/ar/ras-al-khaimah/${r.slug}`} hrefLang="ar" lang="ar" className="btn b-w">العربية</Link>
        </div>
      </PageHead>

      <section className="wrap grid items-start gap-12 py-20 md:grid-cols-[1fr_1.25fr] md:gap-16 md:py-28">
        <Pic p={r.img} alt={`${c.short} in Ras Al Khaimah by Signlab`} sizes="(min-width:768px) 42vw, 92vw" className="h-[360px] md:sticky md:top-28 md:h-[560px]" />
        <div>
          {c.sections.map((s) => (
            <section key={s.h} className="rv mb-10">
              <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] md:text-[32px]">{s.h}</h2>
              <p className="mt-4 max-w-[64ch] text-[17px] leading-[1.7] text-ink/75">{s.p}</p>
            </section>
          ))}
          <p className="text-[13px] text-ink/65">Last updated {fmtDate(RAK_UPDATED)}</p>
        </div>
      </section>

      <section className="wrap grid gap-10 pb-20 md:grid-cols-2 md:pb-28">
        <div className="rv rounded-[18px] border border-line p-7 md:p-9">
          <Tag>Popular for</Tag>
          <ul className="mt-5 space-y-3">{c.uses.map((u) => <li key={u} className="border-t border-line pt-3 text-[17px]">{u}</li>)}</ul>
        </div>
        <div className="rv rounded-[18px] bg-soft p-7 md:p-9">
          <Tag>What affects the price</Tag>
          <ul className="mt-5 space-y-3">{c.factors.map((u) => <li key={u} className="border-t border-line pt-3 text-[17px]">{u}</li>)}</ul>
          <p className="mt-6 text-[15px] text-ink/70">Send a photo, rough sizes and what you need on WhatsApp for a quote the same day.</p>
        </div>
      </section>

      <section className="wrap grid gap-4 pb-20 md:grid-cols-3 md:pb-28">
        {r.gallery.map((p, i) => <Pic key={p} p={p} alt={`${c.short} by Signlab, Ras Al Khaimah`} sizes="(min-width:768px) 30vw, 92vw" className="h-[300px] md:h-[360px]" delay={i * 0.1} />)}
      </section>

      <section className="bg-soft py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <div><Tag className="rv">Common questions</Tag><h2 className="h2 rv mt-5 !text-[clamp(32px,3.2vw,44px)]">Good to <span className="g">know.</span></h2></div>
          <div>
            {c.faq.map((f) => (
              <div key={f.q} className="rv border-t border-line py-6">
                <h3 className="text-[20px] font-semibold">{f.q}</h3>
                <p className="mt-2.5 max-w-[70ch] text-ink/70">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <Tag className="rv">More in Ras Al Khaimah</Tag>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => <li key={x.slug}><Link href={`/ras-al-khaimah/${x.slug}`} className="rv group block h-full rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[19px] font-semibold group-hover:text-red">{x.en.short}</span><span className="mt-1 block text-[14px] text-ink/65">Ras Al Khaimah</span></Link></li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-semibold">
          {svc && <Link href={`/services/${svc.slug}`} className="text-[#d7131b] hover:underline">All {svc.title} services →</Link>}
          {news.map((n) => <Link key={n.slug} href={`/whats-new/${n.slug}`} className="text-[#d7131b] hover:underline">{n.en.short} →</Link>)}
          <Link href="/areas/ras-al-khaimah" className="text-[#d7131b] hover:underline">Every service in RAK →</Link>
        </div>
      </section>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
