import type { Metadata } from "next";
import Link from "next/link";
import { meta } from "@/lib/seo";
import { Cta, PageHead, Pic } from "@/components/ui";
import { fmtDate, posts } from "@/lib/news";

export const metadata: Metadata = meta("What's New: Signage & Print Trends", "The latest signage, printing and branding trends, materials and ideas from Signlab Advertising in Ras Al Khaimah. Updated every month.", "/whats-new", "/ar/whats-new");

export default function WhatsNew() {
  return (
    <main>
      <PageHead label="What's new" title="Latest trends, materials and ideas." intro="We keep up with new sign styles, print materials and digital tools so your business does too. New posts every month." crumb={[{ href: "/whats-new", name: "What's new" }]} />
      <section className="wrap py-16 md:py-24">
        <ul className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/whats-new/${p.slug}`} className="group block">
                <Pic p={p.img} alt={p.en.title} sizes="(min-width:768px) 45vw, 92vw" className="h-[260px] md:h-[320px]" />
                <time dateTime={p.date} className="mt-5 block text-[13px] text-ink/65">{fmtDate(p.date)}</time>
                <span className="mt-1 block text-[24px] font-semibold leading-tight group-hover:text-red md:text-[28px]">{p.en.title}</span>
                <span className="mt-2 block max-w-[60ch] text-[15.5px] text-ink/65">{p.en.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </main>
  );
}
