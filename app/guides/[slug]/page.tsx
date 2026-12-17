import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS_ID, meta } from "@/lib/seo";
import { Cta, PageHead } from "@/components/ui";
import { guides } from "@/lib/guides";
import { services, wa } from "@/lib/site";
import { SITE_URL } from "@/lib/url";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  return g ? meta(g.title, g.description, `/guides/${g.slug}`, `/ar/guides/${g.slug}`) : {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const svc = services.find((s) => s.slug === g.service);
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 4);
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, url: `${SITE_URL}/guides/${g.slug}`, mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`, image: `${SITE_URL}/opengraph-image`, datePublished: "2026-12-17", dateModified: "2026-12-17", author: { "@id": BUSINESS_ID }, publisher: { "@id": BUSINESS_ID }, inLanguage: "en" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <PageHead label="Guide" title={g.title} intro={g.description} crumb={[{ href: "/guides", name: "Guides" }, { href: `/guides/${g.slug}`, name: g.short }]} />
      <article className="wrap grid gap-12 py-16 md:grid-cols-[2fr_1fr] md:gap-16 md:py-24">
        <div className="max-w-[720px]">
          <Link href={`/ar/guides/${g.slug}`} hrefLang="ar" lang="ar" className="mb-8 inline-block text-[15px] font-semibold text-red">اقرأ هذا الدليل بالعربية ←</Link>
          {g.sections.map((s) => (
            <section key={s.h} className="mb-10">
              <h2 className="text-[24px] font-semibold leading-tight md:text-[28px]">{s.h}</h2>
              {s.p.map((p, i) => <p key={i} className="mt-4 text-[16.5px] leading-[1.7] text-ink/75">{p}</p>)}
            </section>
          ))}
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="text-[24px] font-semibold md:text-[28px]">Quick answers</h2>
            <dl className="mt-6 space-y-6">
              {g.faq.map((f) => (
                <div key={f.q}>
                  <dt className="text-[17px] font-semibold">{f.q}</dt>
                  <dd className="mt-2 text-[16px] leading-[1.7] text-ink/70">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <aside className="md:sticky md:top-28 md:self-start">
          <div className="rounded-[18px] bg-ink p-6 text-white">
            <p className="text-[20px] font-semibold">Need help choosing?</p>
            <p className="mt-2 text-[15px] text-white/70">Send a photo and rough measurements on WhatsApp for a free quote.</p>
            <a href={wa(`Hello Signlab, I read your guide "${g.short}" and would like a quote.`)} target="_blank" rel="noreferrer" className="btn b-red mt-5">Message us on WhatsApp</a>
          </div>
          {svc && <Link href={`/services/${svc.slug}`} className="mt-5 block rounded-[18px] border border-line p-6 hover:border-ink"><span className="text-[13px] text-ink/50">Related service</span><span className="mt-1 block text-[18px] font-semibold">{svc.title} →</span></Link>}
          <div className="mt-5 rounded-[18px] border border-line p-6">
            <p className="text-[13px] text-ink/50">More guides</p>
            <ul className="mt-2 space-y-2">{others.map((o) => <li key={o.slug}><Link href={`/guides/${o.slug}`} className="text-[15.5px] font-medium hover:text-red">{o.title}</Link></li>)}</ul>
          </div>
        </aside>
      </article>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
