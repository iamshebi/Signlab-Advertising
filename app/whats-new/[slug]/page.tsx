import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS_ID, meta } from "@/lib/seo";
import { Cta, PageHead, Pic } from "@/components/ui";
import { fmtDate, posts } from "@/lib/news";
import { rakOf } from "@/lib/rak";
import { wa } from "@/lib/site";
import { SITE_URL } from "@/lib/url";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? meta(p.en.title, p.en.description, `/whats-new/${p.slug}`, `/ar/whats-new/${p.slug}`) : {};
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const rak = rakOf(p.rak);
  const others = posts.filter((x) => x.slug !== p.slug).slice(0, 4);
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.en.title, description: p.en.description, url: `${SITE_URL}/whats-new/${p.slug}`, mainEntityOfPage: `${SITE_URL}/whats-new/${p.slug}`, image: `${SITE_URL}/img/${p.img}.jpg`, datePublished: p.date, dateModified: p.date, author: { "@id": BUSINESS_ID }, publisher: { "@id": BUSINESS_ID }, inLanguage: "en" };
  return (
    <main>
      <PageHead label="What's new" title={p.en.title} intro={p.en.description} crumb={[{ href: "/whats-new", name: "What's new" }, { href: `/whats-new/${p.slug}`, name: p.en.short }]} />
      <article className="wrap grid gap-12 py-16 md:grid-cols-[2fr_1fr] md:gap-16 md:py-24">
        <div className="max-w-[720px]">
          <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
            <time dateTime={p.date} className="text-ink/65">{fmtDate(p.date)}</time>
            <Link href={`/ar/whats-new/${p.slug}`} hrefLang="ar" lang="ar" className="font-semibold text-[#d7131b]">اقرأ بالعربية ←</Link>
          </div>
          <Pic p={p.img} alt={p.en.title} sizes="(min-width:768px) 60vw, 92vw" className="mb-10 h-[280px] md:h-[400px]" />
          {p.en.sections.map((s) => (
            <section key={s.h} className="mb-10">
              <h2 className="text-[24px] font-semibold leading-tight md:text-[28px]">{s.h}</h2>
              {s.p.map((t, i) => <p key={i} className="mt-4 text-[16.5px] leading-[1.7] text-ink/75">{t}</p>)}
            </section>
          ))}
        </div>
        <aside className="md:sticky md:top-28 md:self-start">
          <div className="rounded-[18px] bg-ink p-6 text-white">
            <p className="text-[20px] font-semibold">Want this for your business?</p>
            <p className="mt-2 text-[15px] text-white/70">Message us on WhatsApp for advice and a free quote.</p>
            <a href={wa(`Hello Signlab, I read "${p.en.short}" and would like to know more.`)} target="_blank" rel="noreferrer" className="btn b-red mt-5">Message us on WhatsApp</a>
          </div>
          {rak && <Link href={`/ras-al-khaimah/${rak.slug}`} className="mt-5 block rounded-[18px] border border-line p-6 hover:border-ink"><span className="text-[13px] text-ink/65">Related service</span><span className="mt-1 block text-[18px] font-semibold">{rak.en.short} in Ras Al Khaimah →</span></Link>}
          <div className="mt-5 rounded-[18px] border border-line p-6">
            <p className="text-[13px] text-ink/65">More from What&apos;s new</p>
            <ul className="mt-2 space-y-2">{others.map((o) => <li key={o.slug}><Link href={`/whats-new/${o.slug}`} className="text-[15.5px] font-medium hover:text-red">{o.en.title}</Link></li>)}</ul>
          </div>
        </aside>
      </article>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
