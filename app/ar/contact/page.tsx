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
            <p className="text-[13px] font-bold text-ink/45">{k}</p>
            <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" dir={ltr ? "ltr" : undefined} className="mt-1 block [overflow-wrap:anywhere] text-[22px] font-semibold hover:text-red">{v}</a>
          </div>
        ))}
        </div>
        <QuoteForm lang="ar" idp="arq" options={arServices.map((x) => x.title)} />
      </section>
    </main>
  );
}
