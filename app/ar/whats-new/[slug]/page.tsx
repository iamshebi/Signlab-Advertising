import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArCta, ArHead } from "@/components/ar";
import { Pic } from "@/components/ui";
import { BUSINESS_ID, OG, clamp } from "@/lib/seo";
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
  if (!p) return {};
  const ar = `/ar/whats-new/${p.slug}`;
  const en = `/whats-new/${p.slug}`;
  return {
    title: { absolute: `${p.ar.title} | ساين لاب` },
    description: clamp(p.ar.description),
    alternates: { canonical: ar, languages: { en, ar, "x-default": en } },
    openGraph: { type: "article", siteName: "Signlab Advertising", url: ar, locale: "ar_AE", images: [OG], title: p.ar.title, description: clamp(p.ar.description) },
  };
}

export default async function ArPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const rak = rakOf(p.rak);
  const others = posts.filter((x) => x.slug !== p.slug).slice(0, 4);
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.ar.title, description: clamp(p.ar.description), url: `${SITE_URL}/ar/whats-new/${p.slug}`, image: `${SITE_URL}/img/${p.img}.jpg`, datePublished: p.date, dateModified: p.date, author: { "@id": BUSINESS_ID }, publisher: { "@id": BUSINESS_ID }, inLanguage: "ar" };
  return (
    <main>
      <ArHead label="الجديد" title={p.ar.title} intro={p.ar.description} crumb={[{ href: "/ar/whats-new", name: "الجديد" }, { href: `/ar/whats-new/${p.slug}`, name: p.ar.short }]} en={`/whats-new/${p.slug}`} />
      <article className="wrap grid gap-12 py-16 md:grid-cols-[2fr_1fr] md:gap-16 md:py-24">
        <div className="max-w-[720px]">
          <time dateTime={p.date} className="mb-8 block text-[14px] text-ink/65">{fmtDate(p.date, true)}</time>
          <Pic p={p.img} alt={p.ar.title} sizes="(min-width:768px) 60vw, 92vw" className="mb-10 h-[280px] md:h-[400px]" />
          {p.ar.sections.map((s) => (
            <section key={s.h} className="mb-10">
              <h2 className="text-[24px] font-bold leading-[1.4] md:text-[28px]">{s.h}</h2>
              {s.p.map((t, i) => <p key={i} className="mt-4 text-[16.5px] leading-[1.9] text-ink/75">{t}</p>)}
            </section>
          ))}
        </div>
        <aside className="md:sticky md:top-28 md:self-start">
          <div className="rounded-[18px] bg-ink p-6 text-white">
            <p className="text-[20px] font-semibold">تريد هذا لأعمالك؟</p>
            <p className="mt-2 text-[15px] leading-[1.8] text-white/70">راسلنا على واتساب للاستشارة وعرض سعر مجاني.</p>
            <a href={wa(`مرحباً ساين لاب، قرأت "${p.ar.short}" وأرغب في معرفة المزيد.`)} target="_blank" rel="noreferrer" className="btn b-red mt-5">راسلنا على واتساب</a>
          </div>
          {rak && <Link href={`/ar/ras-al-khaimah/${rak.slug}`} className="mt-5 block rounded-[18px] border border-line p-6 hover:border-ink"><span className="text-[13px] text-ink/65">خدمة ذات صلة</span><span className="mt-1 block text-[18px] font-semibold">{rak.ar.short} في رأس الخيمة ←</span></Link>}
          <div className="mt-5 rounded-[18px] border border-line p-6">
            <p className="text-[13px] text-ink/65">المزيد من الجديد</p>
            <ul className="mt-2 space-y-2">{others.map((o) => <li key={o.slug}><Link href={`/ar/whats-new/${o.slug}`} className="text-[15.5px] font-medium hover:text-red">{o.ar.title}</Link></li>)}</ul>
          </div>
        </aside>
      </article>
      <ArCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
