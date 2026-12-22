import type { Metadata } from "next";
import { OG } from "@/lib/seo";
import { ArHead } from "@/components/ar";
import { QuoteForm } from "@/components/client";
import { site, wa } from "@/lib/site";
import { arServices, arSite } from "@/lib/site-ar";

export const metadata: Metadata = {
  title: { absolute: "تواصل معنا | ساين لاب للإعلان، الظيت، رأس الخيمة" },
  description: "اتصل أو راسل ساين لاب للإعلان على واتساب ‎+971 55 336 3202، أو عبر البريد info@signlabadvertising.ae، أو زورنا في الظيت، رأس الخيمة.",
  openGraph: { type: "website", siteName: "Signlab Advertising", url: "/ar/contact", locale: "ar_AE", images: [OG] },
  alternates: { canonical: "/ar/contact", languages: { en: "/contact", ar: "/ar/contact", "x-default": "/contact" } },
};

const arContactFaq = [
  { q: "ما هي ساعات العمل؟", a: "نعمل يومياً من 9 صباحاً حتى 9 مساءً، بما في ذلك عطلة نهاية الأسبوع. واتساب هو أسرع طريقة للتواصل معنا." },
  { q: "أين يقع مقر ساين لاب للإعلان؟", a: "مكتبنا وورشتنا في الظيت الجنوبي، رأس الخيمة. لدينا موقع واحد فقط، ونقوم بالتوصيل والتركيب في جميع أنحاء الإمارات." },
  { q: "متى أحصل على عرض السعر؟", a: "أرسل صورة الموقع والمقاسات التقريبية وشعارك على واتساب. في معظم اللوحات وأعمال الطباعة نرد بفكرة تصميم وعرض سعر واضح في نفس اليوم." },
  { q: "هل تزورون الموقع قبل تنفيذ اللوحة؟", a: "نعم. في لوحات المحلات وجرافيكس الجدران والتركيبات نزور الموقع لأخذ المقاسات الدقيقة قبل الإنتاج، حتى تكون اللوحة مناسبة تماماً." },
  { q: "هل تساعدون في تصريح اللوحة في رأس الخيمة؟", a: "يجب أن تقدم طلب تصريح اللوحة في رأس الخيمة شركة إعلانات مرخصة. اسألنا عن التصريح عند طلب عرض السعر وسنوضح لك المستندات والمدة." },
];

export default function ArContact() {
  const cards: [string, string, string, boolean][] = [
    ["اتصل", site.phone, site.phoneHref, true],
    ["واتساب", "تحدث معنا", wa(arSite.quoteMsg), false],
    ["البريد الإلكتروني", site.email, `mailto:${site.email}`, true],
    ["زورنا", `${arSite.address} (الاتجاهات)`, site.maps, false],
    ["إنستغرام", site.instagramHandle, site.instagram, true],
    ["هل عملت معنا؟", "شاركنا تقييمك على Google", site.reviews, false],
  ];
  return (
    <main>
      <ArHead label="تواصل معنا" title="لنتحدث عن مشروعك." intro="أرسل لنا صورة الموقع والمقاسات التقريبية على واتساب، وسنرد عليك بعرض سعر واضح. نعمل يومياً من 9 صباحاً حتى 9 مساءً." crumb={[{ href: "/ar/contact", name: "تواصل معنا" }]} en="/contact" />
      <section className="wrap grid gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
        {cards.map(([k, v, h, ltr]) => (
          <div key={k} className="border-t border-line py-[22px]">
            <p className="text-[13px] font-bold text-ink/65">{k}</p>
            <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" dir={ltr ? "ltr" : undefined} className="mt-1 block [overflow-wrap:anywhere] text-[22px] font-semibold hover:text-red">{v}</a>
          </div>
        ))}
        </div>
        <QuoteForm lang="ar" idp="arq" options={arServices.map((x) => x.title)} />
      </section>
      <section className="wrap grid gap-10 pb-16 md:grid-cols-3 md:pb-24">
        <div className="border-t border-line pt-6">
          <h2 className="text-[22px] font-semibold">كيف تصل إلينا</h2>
          <p className="mt-3 text-ink/70">يقع مقر ساين لاب للإعلان في الظيت الجنوبي، رأس الخيمة. استخدم رابط خرائط Google للوصول إلى مكتبنا وورشتنا. لدينا موقع واحد ونخدم العملاء في جميع أنحاء الإمارات.</p>
        </div>
        <div className="border-t border-line pt-6">
          <h2 className="text-[22px] font-semibold">ساعات العمل</h2>
          <p className="mt-3 text-ink/70">يومياً من 9 صباحاً حتى 9 مساءً. نرد على رسائل واتساب التي تصل بعد هذه الساعات في صباح اليوم التالي.</p>
        </div>
        <div className="border-t border-line pt-6">
          <h2 className="text-[22px] font-semibold">ما الذي ترسله للحصول على عرض سريع</h2>
          <ul className="mt-3 list-disc space-y-1 pr-5 text-ink/70">
            <li>صورة للمحل أو الجدار أو المركبة</li>
            <li>المقاسات التقريبية إن وجدت</li>
            <li>شعارك أو الاسم التجاري</li>
            <li>موقعك والموعد المطلوب</li>
          </ul>
        </div>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <h2 className="h2 mb-6">أسئلة قبل التواصل معنا</h2>
        {arContactFaq.map((f) => (
          <details key={f.q} className="group border-t border-line py-5">
            <summary className="cursor-pointer list-none text-[19px] font-semibold">{f.q}</summary>
            <p className="mt-3 text-ink/70">{f.a}</p>
          </details>
        ))}
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ar", mainEntity: arContactFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
    </main>
  );
}
