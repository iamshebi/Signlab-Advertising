import type { Metadata } from "next";
import { OG } from "@/lib/seo";
import Link from "next/link";
import { ArCta, ArHead } from "@/components/ar";
import { site, wa } from "@/lib/site";
import { arFaq, arIndustries, arServices, arSite, arSteps, arWhy } from "@/lib/site-ar";

export const metadata: Metadata = {
  title: { absolute: "ساين لاب للإعلان | لوحات وطباعة وهوية تجارية في رأس الخيمة" },
  description: "ساين لاب للإعلان في الظيت، رأس الخيمة: تصميم وطباعة وتركيب اللوحات والحروف البارزة وشاشات LED وتغليف المركبات والمعارض والزي الموحد وقوائم الطعام لكل الإمارات.",
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar", "x-default": "/" } },
  openGraph: { type: "website", siteName: "Signlab Advertising", url: "/ar", locale: "ar_AE", images: [OG], title: "ساين لاب للإعلان | شريكك المتكامل في اللوحات والهوية التجارية", description: "لوحات إعلانية وطباعة وهوية تجارية من رأس الخيمة لجميع الإمارات. تصميم وطباعة وتركيب تحت سقف واحد." },
};

export default function ArHome() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar", mainEntity: arFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main>
      <ArHead label="ساين لاب للإعلان" title="شريكك المتكامل في اللوحات الإعلانية والهوية التجارية." intro="من الظيت في رأس الخيمة، نصمم ونطبع ونصنّع ونركّب اللوحات والمطبوعات والهوية التجارية للأعمال في جميع أنحاء الإمارات. فريق واحد من المعاينة حتى التركيب." crumb={[]} en="/">
        <div className="flex flex-wrap gap-2.5">
          <a href={wa(arSite.quoteMsg)} target="_blank" rel="noreferrer" className="btn b-red">احصل على عرض سعر مجاني</a>
          <a href="#services" className="btn b-w">استعرض الخدمات</a>
        </div>
        <p className="mt-6 text-[14px] text-white/60">تصميم + طباعة + تصنيع + تركيب</p>
      </ArHead>

      <section id="services" className="wrap scroll-mt-24 py-16 md:py-24">
        <p className="tag">خدماتنا</p>
        <h2 className="mt-4 text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.3]">عشر طرق لتكون مرئياً.</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {arServices.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/ar/services/${s.slug}`} className="group flex h-full flex-col rounded-[18px] border border-line p-6 transition-colors hover:border-ink">
                <span className="text-[13px] text-ink/65">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-3 text-[21px] font-semibold leading-snug group-hover:text-red">{s.title}</span>
                <span className="mt-2 text-[15px] leading-[1.8] text-ink/60">{s.short}</span>
                <span className="mt-auto pt-5 text-[14px] font-semibold text-[#d7131b]">التفاصيل ←</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-semibold">
          <Link href="/ar/ras-al-khaimah" className="text-[#d7131b] hover:underline">كل خدماتنا في رأس الخيمة ←</Link>
          <Link href="/ar/whats-new" className="text-[#d7131b] hover:underline">أحدث الاتجاهات والأفكار ←</Link>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24">
        <div className="wrap">
          <p className="tag">كيف نعمل</p>
          <h2 className="mt-4 text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.3]">من الفكرة إلى التركيب.</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {arSteps.map((s, i) => (
              <li key={s.t} className="border-t-2 border-ink pt-4">
                <span className="text-[13px] text-red">0{i + 1}</span>
                <p className="mt-1 text-[20px] font-semibold">{s.t}</p>
                <p className="mt-2 text-[15px] leading-[1.8] text-ink/65">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="p-2.5 md:p-4">
        <div className="relative overflow-hidden rounded-[18px] bg-ink px-5 py-16 text-white md:rounded-[24px] md:px-12 md:py-20">
          <div className="glow pointer-events-none absolute -inset-[10%] bg-[radial-gradient(55%_70%_at_95%_10%,rgba(237,28,36,.4),transparent_60%)]" aria-hidden="true" />
          <div className="sheen" aria-hidden="true" />
          <div className="relative">
          <p className="tag text-white/85">لماذا ساين لاب</p>
          <div className="mt-8 grid gap-8 md:grid-cols-4">
            {arWhy.map((w) => (
              <div key={w.t} className="border-t border-white/20 pt-4">
                <p className="text-[20px] font-semibold">{w.t}</p>
                <p className="mt-2 text-[15px] leading-[1.8] text-white/65">{w.d}</p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="wrap pt-16 md:pt-24">
        <p className="tag">القطاعات التي نخدمها</p>
        <h2 className="mt-4 text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.3]">لوحات ومطبوعات لكل أنواع الأعمال.</h2>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {arIndustries.map((x) => <li key={x} className="rounded-full border border-line px-4 py-2.5 text-[15px] font-medium transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white">{x}</li>)}
        </ul>
      </section>

      <section id="faq" className="wrap scroll-mt-24 py-16 md:py-24">
        <p className="tag">الأسئلة الشائعة</p>
        <h2 className="mt-4 text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.3]">إجابات واضحة.</h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {arFaq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none text-[18px] font-semibold">{f.q}</summary>
              <p className="mt-3 max-w-[70ch] text-[16px] leading-[1.9] text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-[15px] text-ink/60">هل عملت معنا؟ <a href={site.reviews} target="_blank" rel="noreferrer" className="font-semibold text-red">شاركنا تقييمك على Google</a></p>
      </section>
      <ArCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
