import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArCta, ArHead } from "@/components/ar";
import { Pic } from "@/components/ui";
import { BUSINESS_ID, OG, clamp } from "@/lib/seo";
import { RAK_UPDATED, rakPages } from "@/lib/rak";
import { posts, fmtDate } from "@/lib/news";
import { wa } from "@/lib/site";
import { SITE_URL } from "@/lib/url";

export function generateStaticParams() {
  return rakPages.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = rakPages.find((x) => x.slug === slug);
  if (!r) return {};
  const p = `/ar/ras-al-khaimah/${r.slug}`;
  const en = `/ras-al-khaimah/${r.slug}`;
  return {
    title: { absolute: `${r.ar.short} في رأس الخيمة | ساين لاب` },
    description: clamp(r.ar.intro),
    alternates: { canonical: p, languages: { en, ar: p, "x-default": en } },
    openGraph: { type: "website", siteName: "Signlab Advertising", url: p, locale: "ar_AE", images: [OG], title: r.ar.title, description: clamp(r.ar.intro) },
  };
}

export default async function ArRak({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = rakPages.find((x) => x.slug === slug);
  if (!r) notFound();
  const c = r.ar;
  const related = rakPages.filter((x) => x.slug !== r.slug).sort((a, b) => Number(b.service === r.service) - Number(a.service === r.service)).slice(0, 6);
  const news = posts.filter((p) => p.rak === r.slug);
  const url = `${SITE_URL}/ar/ras-al-khaimah/${r.slug}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", inLanguage: "ar", name: c.title, serviceType: c.short, description: clamp(c.intro), url, provider: { "@id": BUSINESS_ID }, areaServed: { "@type": "City", name: "رأس الخيمة" } },
    { "@context": "https://schema.org", "@type": "WebPage", url, name: c.title, dateModified: RAK_UPDATED, inLanguage: "ar" },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar", mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <ArHead label="رأس الخيمة" title={c.title} intro={c.intro} crumb={[{ href: `/ar/ras-al-khaimah/${r.slug}`, name: c.short }]} en={`/ras-al-khaimah/${r.slug}`}>
        <a href={wa(`مرحباً ساين لاب، أرغب في عرض سعر: ${c.short} في رأس الخيمة`)} target="_blank" rel="noreferrer" className="btn b-red">اطلب عرض سعر</a>
      </ArHead>
      <section className="wrap grid items-start gap-12 py-16 md:grid-cols-[1fr_1.25fr] md:gap-16 md:py-24">
        <Pic p={r.img} alt={`${c.short} في رأس الخيمة من ساين لاب`} sizes="(min-width:768px) 42vw, 92vw" className="h-[340px] md:sticky md:top-28 md:h-[520px]" />
        <div>
          {c.sections.map((s) => (
            <section key={s.h} className="mb-10">
              <h2 className="text-[26px] font-bold leading-[1.4] md:text-[32px]">{s.h}</h2>
              <p className="mt-4 max-w-[64ch] text-[17px] leading-[1.9] text-ink/75">{s.p}</p>
            </section>
          ))}
          <p className="text-[13px] text-ink/65">آخر تحديث {fmtDate(RAK_UPDATED, true)}</p>
        </div>
      </section>
      <section className="wrap grid gap-10 pb-16 md:grid-cols-2 md:pb-24">
        <div className="rounded-[18px] border border-line p-7 md:p-9">
          <h2 className="text-[22px] font-bold">الأكثر طلباً لـ</h2>
          <ul className="mt-5 space-y-3">{c.uses.map((u) => <li key={u} className="border-t border-line pt-3 text-[17px]">{u}</li>)}</ul>
        </div>
        <div className="rounded-[18px] bg-soft p-7 md:p-9">
          <h2 className="text-[22px] font-bold">ما الذي يحدد السعر</h2>
          <ul className="mt-5 space-y-3">{c.factors.map((u) => <li key={u} className="border-t border-line pt-3 text-[17px]">{u}</li>)}</ul>
          <p className="mt-6 text-[15px] leading-[1.8] text-ink/70">أرسل صورة والمقاسات التقريبية وما تحتاجه على واتساب لتحصل على عرض سعر في اليوم نفسه.</p>
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.3]">أسئلة شائعة</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {c.faq.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="text-[18px] font-semibold">{f.q}</h3>
              <p className="mt-3 max-w-[70ch] text-[16px] leading-[1.9] text-ink/70">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="text-[clamp(24px,2.6vw,36px)] font-bold">خدمات أخرى في رأس الخيمة</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => <li key={x.slug}><Link href={`/ar/ras-al-khaimah/${x.slug}`} className="group block h-full rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[19px] font-semibold group-hover:text-red">{x.ar.short}</span></Link></li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-semibold">
          <Link href={`/ar/services/${r.service}`} className="text-[#d7131b] hover:underline">كل خدمات هذا القسم ←</Link>
          {news.map((n) => <Link key={n.slug} href={`/ar/whats-new/${n.slug}`} className="text-[#d7131b] hover:underline">{n.ar.short} ←</Link>)}
          <Link href="/ar/ras-al-khaimah" className="text-[#d7131b] hover:underline">كل الخدمات في رأس الخيمة ←</Link>
        </div>
      </section>
      <ArCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
