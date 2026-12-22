import type { Metadata } from "next";
import Link from "next/link";
import { ArCta, ArHead } from "@/components/ar";
import { OG } from "@/lib/seo";
import { rakPages } from "@/lib/rak";
import { wa } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "اللافتات والطباعة والهوية في رأس الخيمة | ساين لاب" },
  description: "كل خدمات ساين لاب في رأس الخيمة: لافتات المحلات وشاشات LED والنيون والفليكس وتغليف السيارات والمعارض والمطبوعات والتغليف والزي الموحد والقوائم والهوية والتسويق الرقمي.",
  alternates: { canonical: "/ar/ras-al-khaimah", languages: { en: "/areas/ras-al-khaimah", ar: "/ar/ras-al-khaimah", "x-default": "/areas/ras-al-khaimah" } },
  openGraph: { type: "website", siteName: "Signlab Advertising", url: "/ar/ras-al-khaimah", locale: "ar_AE", images: [OG] },
};

export default function ArRakHub() {
  return (
    <main>
      <ArHead label="رأس الخيمة" title="اللافتات والطباعة والهوية في رأس الخيمة" intro="مكتبنا وورشتنا في الظيت الجنوبي، رأس الخيمة. زرنا أو أرسل طلبك على واتساب، ونخدم جميع أنحاء الإمارات." crumb={[{ href: "/ar/ras-al-khaimah", name: "رأس الخيمة" }]} en="/areas/ras-al-khaimah">
        <a href={wa("مرحباً ساين لاب، لدي مشروع في رأس الخيمة.")} target="_blank" rel="noreferrer" className="btn b-red">راسلنا على واتساب</a>
      </ArHead>
      <section className="wrap py-16 md:py-24">
        <h2 className="text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.3]">كل خدماتنا في رأس الخيمة</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rakPages.map((r) => <li key={r.slug}><Link href={`/ar/ras-al-khaimah/${r.slug}`} className="group block h-full rounded-[18px] border border-line p-6 hover:border-ink"><span className="block text-[19px] font-semibold group-hover:text-red">{r.ar.short}</span><span className="mt-2 block text-[14.5px] leading-[1.7] text-ink/65">{r.ar.intro}</span></Link></li>)}
        </ul>
      </section>
      <ArCta />
    </main>
  );
}
