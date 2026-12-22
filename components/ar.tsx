import Link from "next/link";
import { LogoBase, MarkBase } from "./ui-logo";
import { Tag } from "./ui";
import { ArMenu, QuoteForm } from "./client";
import { site, wa } from "@/lib/site";
import { arServices, arSite } from "@/lib/site-ar";
import { SITE_URL } from "@/lib/url";

const links = [
  { href: "/ar", label: "الرئيسية" },
  { href: "/ar#services", label: "الخدمات" },
  { href: "/ar/guides", label: "الأدلة" },
  { href: "/ar/whats-new", label: "الجديد" },
  { href: "/ar#faq", label: "الأسئلة الشائعة" },
  { href: "/ar/contact", label: "تواصل معنا" },
];

/** Arabic page header: dark card with red glow, Arabic menu and a link back to English. */
export function ArHead({ label, title, intro, crumb, en, children }: { label: string; title: string; intro?: string; crumb: { href: string; name: string }[]; en: string; children?: React.ReactNode }) {
  const all = [{ href: "/ar", name: "الرئيسية" }, ...crumb];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + c.href })) };
  return (
    <section className="px-2.5 pt-2.5 md:px-4">
      <div className="relative overflow-hidden rounded-[18px] bg-ink text-white md:rounded-[24px]">
        <div className="glow pointer-events-none absolute -inset-[20%] bg-[radial-gradient(50%_75%_at_8%_15%,rgba(237,28,36,.45),transparent_60%)]" aria-hidden="true" />
        <div className="sheen" aria-hidden="true" />
        <MarkBase className="pointer-events-none absolute -left-16 bottom-[-60px] h-[300px] w-auto opacity-[.07] md:h-[460px]" />
        <div className="relative">
          <div className="wrap flex h-[84px] items-center justify-between gap-6">
            <Link href="/ar" aria-label="ساين لاب للإعلان"><LogoBase className="h-[42px] w-auto" word="#ffffff" /></Link>
            <nav className="hidden items-center gap-7 lg:flex" aria-label="القائمة">
              {links.map((l) => <Link key={l.href} href={l.href} className="text-[15px] opacity-80 hover:opacity-100">{l.label}</Link>)}
            </nav>
            <div className="flex items-center gap-2.5">
              <Link href={en} hrefLang="en" lang="en" className="grid h-11 place-items-center rounded-full border border-white/25 px-4 text-[14px] font-semibold transition-colors hover:bg-white hover:text-ink md:h-10">English</Link>
              <a href={wa(arSite.quoteMsg)} target="_blank" rel="noreferrer" className="btn b-w hidden !h-10 sm:inline-flex">اطلب عرض سعر</a>
              <ArMenu links={links} />
            </div>
          </div>
          <div className="wrap pb-16 pt-8 md:pb-20 md:pt-12">
            {crumb.length > 0 && <nav aria-label="مسار التنقل" className="mb-7 text-[13px] text-white/60">
              {all.map((c, i) => <span key={c.href}>{i > 0 && " / "}<Link href={c.href} className="hover:text-white">{c.name}</Link></span>)}
            </nav>}
            <Tag className="text-white/85">{label}</Tag>
            <h1 className="mt-5 max-w-[20ch] text-[clamp(38px,4.6vw,68px)] font-bold leading-[1.25]">{title}</h1>
            {intro && <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.8] text-white/70 md:text-[19px]">{intro}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}

export function ArCta() {
  const rows: [string, string, string][] = [
    ["البريد الإلكتروني", site.email, `mailto:${site.email}`],
    ["إنستغرام", site.instagramHandle, site.instagram],
    ["العنوان", arSite.address, site.maps],
    ["الهاتف وواتساب", site.phone, site.phoneHref],
  ];
  return (
    <section className="p-2.5 md:p-4">
      <div className="relative overflow-hidden rounded-[18px] bg-ink px-5 py-16 text-white md:rounded-[24px] md:px-12 md:py-24">
        <div className="glow pointer-events-none absolute -inset-[10%] bg-[radial-gradient(70%_120%_at_100%_100%,rgba(237,28,36,.55),transparent_60%)]" aria-hidden="true" />
        <div className="sheen" aria-hidden="true" />
        <div className="relative grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Tag className="text-white/85">ابدأ مشروعك</Tag>
            <h2 className="mt-[22px] max-w-[16ch] text-[clamp(36px,4.6vw,64px)] font-bold leading-[1.25]">لنجعل علامتك التجارية لا تُنسى.</h2>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href={wa(arSite.quoteMsg)} target="_blank" rel="noreferrer" className="btn b-red">تواصل عبر واتساب</a>
              <a href={site.phoneHref} className="btn b-w">اتصل <span dir="ltr">{site.phone}</span></a>
            </div>
          <dl className="mt-12 grid grid-cols-1 gap-[22px] sm:grid-cols-2">
            {rows.map(([k, v, h]) => (
              <div key={k} className="border-t border-white/20 pt-3.5">
                <dt className="text-[13px] text-white/50">{k}</dt>
                <dd className="mt-1"><a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" dir={k === "العنوان" ? undefined : "ltr"} className="[overflow-wrap:anywhere] font-semibold hover:text-red">{v}</a></dd>
              </div>
            ))}
          </dl>
          </div>
          <QuoteForm dark lang="ar" idp="arcta" options={arServices.map((x) => x.title)} />
        </div>
      </div>
    </section>
  );
}
