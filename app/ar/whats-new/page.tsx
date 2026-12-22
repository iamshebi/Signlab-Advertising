import type { Metadata } from "next";
import Link from "next/link";
import { ArCta, ArHead } from "@/components/ar";
import { Pic } from "@/components/ui";
import { OG } from "@/lib/seo";
import { fmtDate, posts } from "@/lib/news";

export const metadata: Metadata = {
  title: { absolute: "جديد ساين لاب: أحدث اتجاهات اللافتات والطباعة | ساين لاب" },
  description: "أحدث اتجاهات ومواد وأفكار اللافتات والطباعة والهوية من ساين لاب للإعلان في رأس الخيمة. تحديث كل شهر.",
  alternates: { canonical: "/ar/whats-new", languages: { en: "/whats-new", ar: "/ar/whats-new", "x-default": "/whats-new" } },
  openGraph: { type: "website", siteName: "Signlab Advertising", url: "/ar/whats-new", locale: "ar_AE", images: [OG] },
};

export default function ArWhatsNew() {
  return (
    <main>
      <ArHead label="الجديد" title="أحدث الاتجاهات والمواد والأفكار." intro="نتابع أنماط اللافتات الجديدة ومواد الطباعة والأدوات الرقمية لتبقى أعمالك متجددة. منشورات جديدة كل شهر." crumb={[{ href: "/ar/whats-new", name: "الجديد" }]} en="/whats-new" />
      <section className="wrap py-16 md:py-24">
        <ul className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/ar/whats-new/${p.slug}`} className="group block">
                <Pic p={p.img} alt={p.ar.title} sizes="(min-width:768px) 45vw, 92vw" className="h-[260px] md:h-[320px]" />
                <time dateTime={p.date} className="mt-5 block text-[13px] text-ink/65">{fmtDate(p.date, true)}</time>
                <span className="mt-1 block text-[24px] font-bold leading-[1.4] group-hover:text-red md:text-[28px]">{p.ar.title}</span>
                <span className="mt-2 block max-w-[60ch] text-[15.5px] leading-[1.8] text-ink/65">{p.ar.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ArCta />
    </main>
  );
}
