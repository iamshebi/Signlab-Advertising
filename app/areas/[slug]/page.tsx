import type { Metadata } from "next";
import { meta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUp } from "@/components/client";
import { Cta, PageHead, ServiceCard, Tag } from "@/components/ui";
import { areas, services, wa } from "@/lib/site";
import { rakPages } from "@/lib/rak";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  return a ? meta(a.title, a.intro, `/areas/${a.slug}`, a.slug === "ras-al-khaimah" ? "/ar/ras-al-khaimah" : undefined) : {};
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  if (!a) notFound();
  const other = areas.find((x) => x.slug !== slug)!;
  return (
    <main>
      <PageHead label="Areas we serve" title={a.title} intro={a.intro} crumb={[{ href: `/areas/${a.slug}`, name: a.name }]}>
        <a href={wa(`Hello Signlab, I have a project in ${a.name === "Across the UAE" ? "the UAE" : a.name}.`)} target="_blank" rel="noreferrer" className="btn b-red">Chat on WhatsApp <ArrowUp /></a>
      </PageHead>
      <section className="wrap py-20 md:py-28">
        <p className="rv max-w-[62ch] text-[20px] leading-[1.55] md:text-[24px]">{a.body}</p>
      </section>
      {a.slug === "ras-al-khaimah" && (
        <section className="wrap pb-20 md:pb-28">
          <Tag className="rv">Every service in Ras Al Khaimah</Tag>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rakPages.map((r) => <li key={r.slug}><Link href={`/ras-al-khaimah/${r.slug}`} className="rv group block h-full rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[19px] font-semibold group-hover:text-red">{r.en.short}</span><span className="mt-2 block text-[14.5px] text-ink/65">{r.en.intro}</span></Link></li>)}
          </ul>
          <Link href="/ar/ras-al-khaimah" hrefLang="ar" lang="ar" className="mt-6 inline-block text-[15px] font-semibold text-[#d7131b]">كل خدماتنا في رأس الخيمة بالعربية ←</Link>
        </section>
      )}
      <section className="wrap pb-20 md:pb-28">
        <Tag className="rv">Popular here</Tag>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.popular.map((slug, i) => <ServiceCard key={slug} slug={slug} i={services.findIndex((s) => s.slug === slug)} delay={i * 0.07} />)}
        </div>
        <Link href={`/areas/${other.slug}`} className="rv group mt-12 flex items-center justify-between gap-6 rounded-[16px] border border-line p-6 transition-colors hover:border-ink md:p-8">
          <span><span className="block text-[13px] font-bold uppercase tracking-[.05em] text-ink/65">Also see</span><span className="mt-1 block text-[24px] font-semibold tracking-[-0.02em] md:text-[30px]">{other.title}</span></span>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-soft transition-colors group-hover:bg-red group-hover:text-white"><ArrowUp /></span>
        </Link>
      </section>
      <Cta />
    </main>
  );
}
