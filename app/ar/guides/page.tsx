import type { Metadata } from "next";
import { OG } from "@/lib/seo";
import Link from "next/link";
import { ArCta, ArHead } from "@/components/ar";
import { arGuides } from "@/lib/guides-ar";

export const metadata: Metadata = {
  title: { absolute: "أدلة اللوحات الإعلانية والهوية التجارية | ساين لاب للإعلان" },
  description: "أدلة عملية من ساين لاب للإعلان لاختيار لوحات المحلات، والفرق بين الفليكس وACP وLED، وتغليف المركبات، والقوائم ثنائية اللغة، والزي الموحد في الإمارات.",
  openGraph: { type: "website", siteName: "Signlab Advertising", url: "/ar/guides", locale: "ar_AE", images: [OG] },
  alternates: { canonical: "/ar/guides", languages: { en: "/guides", ar: "/ar/guides", "x-default": "/guides" } },
};

export default function ArGuides() {
  return (
    <main>
      <ArHead label="الأدلة" title="اعرف قبل أن تطلب." intro="أدلة قصيرة وعملية تساعدك على اختيار اللوحة أو المطبوعات أو الهوية المناسبة لعملك." crumb={[{ href: "/ar/guides", name: "الأدلة" }]} en="/guides" />
      <section className="wrap py-16 md:py-24">
        <ul className="divide-y divide-line border-y border-line">
          {arGuides.map((g, i) => (
            <li key={g.slug}>
              <Link href={`/ar/guides/${g.slug}`} className="group grid gap-3 py-8 md:grid-cols-[80px_1fr_auto] md:items-center md:gap-8">
                <span className="text-[14px] text-ink/65">0{i + 1}</span>
                <span>
                  <span className="block text-[22px] font-semibold leading-snug md:text-[28px] group-hover:text-red">{g.title}</span>
                  <span className="mt-2 block max-w-[640px] text-[15.5px] leading-[1.8] text-ink/60">{g.description}</span>
                </span>
                <span className="text-[14px] font-semibold text-[#d7131b]">اقرأ الدليل ←</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ArCta />
    </main>
  );
}
