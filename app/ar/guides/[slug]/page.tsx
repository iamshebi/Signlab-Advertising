import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArCta, ArHead } from "@/components/ar";
import { BUSINESS_ID, OG } from "@/lib/seo";
import { wa } from "@/lib/site";
import { arServices } from "@/lib/site-ar";
import { arGuides } from "@/lib/guides-ar";
import { SITE_URL } from "@/lib/url";

export function generateStaticParams() {
  return arGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = arGuides.find((x) => x.slug === slug);
  if (!g) return {};
  return {
    title: { absolute: `${g.title} | ساين لاب` },
    description: g.description,
    alternates: { canonical: `/ar/guides/${g.slug}`, languages: { en: `/guides/${g.slug}`, ar: `/ar/guides/${g.slug}`, "x-default": `/guides/${g.slug}` } },
    openGraph: { type: "article", siteName: "Signlab Advertising", url: `/ar/guides/${g.slug}`, locale: "ar_AE", images: [OG], title: g.title, description: g.description },
  };
}

export default async function ArGuide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = arGuides.find((x) => x.slug === slug);
  if (!g) notFound();
  const svc = arServices.find((s) => s.slug === g.service);
  const others = arGuides.filter((x) => x.slug !== g.slug).slice(0, 4);
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", inLanguage: "ar", headline: g.title, description: g.description, url: `${SITE_URL}/ar/guides/${g.slug}`, mainEntityOfPage: `${SITE_URL}/ar/guides/${g.slug}`, image: `${SITE_URL}/opengraph-image`, datePublished: "2026-12-17", dateModified: "2026-12-17", author: { "@id": BUSINESS_ID }, publisher: { "@id": BUSINESS_ID } },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <ArHead label="دليل" title={g.title} intro={g.description} crumb={[{ href: "/ar/guides", name: "الأدلة" }, { href: `/ar/guides/${g.slug}`, name: g.short }]} en={`/guides/${g.slug}`} />
      <article className="wrap grid gap-12 py-16 md:grid-cols-[2fr_1fr] md:gap-16 md:py-24">
        <div className="max-w-[720px]">
          {g.sections.map((s) => (
            <section key={s.h} className="mb-10">
              <h2 className="text-[24px] font-semibold leading-snug md:text-[28px]">{s.h}</h2>
              {s.p.map((p, i) => <p key={i} className="mt-4 text-[17px] leading-[1.9] text-ink/75">{p}</p>)}
            </section>
          ))}
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="text-[24px] font-semibold md:text-[28px]">إجابات سريعة</h2>
            <dl className="mt-6 space-y-6">
              {g.faq.map((f) => (
                <div key={f.q}>
                  <dt className="text-[17px] font-semibold">{f.q}</dt>
                  <dd className="mt-2 text-[16px] leading-[1.9] text-ink/70">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <aside className="md:sticky md:top-28 md:self-start">
          <div className="rounded-[18px] bg-ink p-6 text-white">
            <p className="text-[20px] font-semibold">تحتاج مساعدة في الاختيار؟</p>
            <p className="mt-2 text-[15px] leading-[1.8] text-white/70">أرسل صورة ومقاسات تقريبية على واتساب لتحصل على عرض سعر مجاني.</p>
            <a href={wa(`مرحباً ساين لاب، قرأت دليل "${g.short}" وأرغب في عرض سعر.`)} target="_blank" rel="noreferrer" className="btn b-red mt-5">راسلنا على واتساب</a>
          </div>
          {svc && <Link href={`/ar/services/${svc.slug}`} className="mt-5 block rounded-[18px] border border-line p-6 hover:border-ink"><span className="text-[13px] text-ink/65">خدمة ذات صلة</span><span className="mt-1 block text-[18px] font-semibold">{svc.title} ←</span></Link>}
          <div className="mt-5 rounded-[18px] border border-line p-6">
            <p className="text-[13px] text-ink/65">أدلة أخرى</p>
            <ul className="mt-2 space-y-2">{others.map((o) => <li key={o.slug}><Link href={`/ar/guides/${o.slug}`} className="text-[15.5px] font-medium hover:text-red">{o.title}</Link></li>)}</ul>
          </div>
        </aside>
      </article>
      <ArCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
