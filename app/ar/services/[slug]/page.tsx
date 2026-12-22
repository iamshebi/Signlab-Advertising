import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArCta, ArHead } from "@/components/ar";
import { BUSINESS_ID, OG, clamp } from "@/lib/seo";
import { wa } from "@/lib/site";
import { arServices } from "@/lib/site-ar";
import { arGuides } from "@/lib/guides-ar";
import { SITE_URL } from "@/lib/url";
import { rakPages } from "@/lib/rak";

export function generateStaticParams() {
  return arServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = arServices.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: { absolute: `${s.title} في رأس الخيمة | ساين لاب` },
    description: clamp(s.intro),
    alternates: { canonical: `/ar/services/${s.slug}`, languages: { en: `/services/${s.slug}`, ar: `/ar/services/${s.slug}`, "x-default": `/services/${s.slug}` } },
    openGraph: { type: "website", siteName: "Signlab Advertising", url: `/ar/services/${s.slug}`, locale: "ar_AE", images: [OG], title: s.title, description: clamp(s.intro) },
  };
}

export default async function ArService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = arServices.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const s = arServices[idx];
  const next = arServices[(idx + 1) % arServices.length];
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", inLanguage: "ar", name: s.title, description: clamp(s.intro), url: `${SITE_URL}/ar/services/${s.slug}`, provider: { "@id": BUSINESS_ID }, areaServed: { "@type": "Country", name: "United Arab Emirates" } },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <ArHead label={`الخدمة ${String(idx + 1).padStart(2, "0")}`} title={s.title} intro={s.intro} crumb={[{ href: `/ar/services/${s.slug}`, name: s.title }]} en={`/services/${s.slug}`}>
        <div className="flex flex-wrap gap-2.5">
          <a href={wa(`مرحباً ساين لاب، أرغب في عرض سعر لخدمة: ${s.title}`)} target="_blank" rel="noreferrer" className="btn b-red">اطلب عرض سعر</a>
          <Link href={`/ar/services/${next.slug}`} className="btn b-w">الخدمة التالية</Link>
        </div>
      </ArHead>
      <section className="wrap py-16 md:py-24">
        <h2 className="text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.3]">{s.itemsLabel ? "الفئات" : "ما نقدمه"}</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {s.items.map((it) => (
            <li key={it.name} className="border-t border-line pt-4">
              <p className="text-[19px] font-semibold">{it.name}</p>
              <p className="mt-2 text-[15.5px] leading-[1.8] text-ink/65">{it.text}</p>
            </li>
          ))}
        </ul>
        {s.note && <p className="mt-10 rounded-[14px] bg-soft p-5 text-[15.5px] leading-[1.8] text-ink/75">{s.note}</p>}
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.3]">أسئلة شائعة</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {s.faq.map((f) => (
            <div key={f.q} className="py-5">
              <p className="text-[18px] font-semibold">{f.q}</p>
              <p className="mt-3 max-w-[70ch] text-[16px] leading-[1.9] text-ink/70">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
      {rakPages.some((r) => r.service === s.slug) && (
        <section className="wrap pb-16 md:pb-24">
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.3]">في رأس الخيمة</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {rakPages.filter((r) => r.service === s.slug).map((r) => (
              <li key={r.slug}><Link href={`/ar/ras-al-khaimah/${r.slug}`} className="group block h-full rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[20px] font-semibold group-hover:text-red">{r.ar.short}</span><span className="mt-2 block text-[15px] leading-[1.8] text-ink/65">{r.ar.intro}</span></Link></li>
            ))}
          </ul>
        </section>
      )}
      {arGuides.some((g) => g.service === s.slug) && (
        <section className="wrap pb-16 md:pb-24">
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.3]">أدلة مفيدة</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {arGuides.filter((g) => g.service === s.slug).map((g) => (
              <li key={g.slug}><Link href={`/ar/guides/${g.slug}`} className="group block rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[20px] font-semibold group-hover:text-red">{g.title}</span><span className="mt-2 block text-[15px] leading-[1.8] text-ink/65">{g.description}</span></Link></li>
            ))}
          </ul>
        </section>
      )}
      <ArCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
