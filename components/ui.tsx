import Image from "next/image";
import Link from "next/link";
import { ArrowUp, MakesGrid, Nav, QuoteForm } from "./client";
import { LogoBase, MarkBase } from "./ui-logo";
import { areas, industries, makes, QUOTE_MSG, services, site, steps, strip, wa, why } from "@/lib/site";
import { library, ph, serviceImg, workItems } from "@/lib/photos";
import { breadcrumbLd } from "@/lib/seo";

export const Tag = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <p className={`tag ${className}`}>{children}</p>;

/** Photo that uncovers itself on scroll. */
export function Pic({ p, alt, sizes, className = "", delay = 0, priority = false }: { p: string; alt: string; sizes: string; className?: string; delay?: number; priority?: boolean }) {
  return (
    <div className={`rvi relative overflow-hidden rounded-[16px] bg-soft ${className}`} style={{ ["--rd" as string]: `${delay}s` }}>
      <div className="absolute inset-0"><Image src={ph(p)} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" /></div>
    </div>
  );
}

/** Headline whose letters switch on one by one, like a lit sign. */
export function Lit({ text, from = 0, className = "" }: { text: string; from?: number; className?: string }) {
  let n = 0;
  return (
    <span aria-hidden="true" className={`block ${className}`}>
      {text.split(" ").map((w, wi) => (
        <span key={wi}>
          {wi > 0 && " "}
          <span className="whitespace-nowrap">
            {[...w].map((c) => { const i = n++; return <span key={i} className="lit" style={{ ["--d" as string]: `${(from + i * 0.065 + ((i * 7) % 5) * 0.05).toFixed(2)}s` }}>{c}</span>; })}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Statement whose words light up as the reader scrolls. `grey` is the softer second part. */
export function Words({ text, grey, className = "", as: As = "p" }: { text: string; grey: string; className?: string; as?: "p" | "h2" }) {
  const words = [...text.split(" ").map((w) => [w, false] as const), ...grey.split(" ").map((w) => [w, true] as const)];
  return (
    <As data-words className={className}>
      <span className="sr-only">{text} {grey}</span>
      <span aria-hidden="true">
        {words.map(([w, g], i) => <span key={i} className="word" style={g ? { color: "color-mix(in srgb, currentColor 55%, transparent)" } : undefined}>{w}{" "}</span>)}
      </span>
    </As>
  );
}

/** Black rounded header card with a slow red glow, used at the top of every inner page. */
export function PageHead({ label, title, intro, crumb, children }: { label: string; title: string; intro?: string; crumb: { href: string; name: string }[]; children?: React.ReactNode }) {
  return (
    <section className="px-2.5 pt-2.5 md:px-4">
      <div className="relative overflow-hidden rounded-[18px] bg-ink text-white md:rounded-[24px]">
        <div data-parallax="-0.25" className="pointer-events-none absolute -inset-[20%]" aria-hidden="true"><div className="glow absolute inset-0 bg-[radial-gradient(50%_75%_at_92%_15%,rgba(237,28,36,.45),transparent_60%)]" /></div>
        <div className="sheen" aria-hidden="true" />
        <MarkBase className="pointer-events-none absolute -right-16 bottom-[-60px] h-[300px] w-auto opacity-[.07] md:h-[460px]" />
        <div className="relative">
          <Nav />
          <div className="wrap pb-16 pt-10 md:pb-20 md:pt-14">
            {crumb.length > 0 && <nav aria-label="Breadcrumb" className="rise mb-7 text-[13px] text-white/60">
              <Link href="/" className="hover:text-white">Home</Link>
              {crumb.map((c) => <span key={c.href} className="contents"> / <Link href={c.href} className="hover:text-white">{c.name}</Link></span>)}
            </nav>}
            <Tag className="rise text-white/85">{label}</Tag>
            <h1 className="h1 rise mt-5 max-w-[18ch] text-[clamp(44px,5.3vw,78px)]" style={{ ["--d" as string]: ".08s" }}>{title}</h1>
            {intro && <p className="rise mt-5 max-w-[58ch] text-[17px] text-white/70 md:text-[19px]" style={{ ["--d" as string]: ".16s" }}>{intro}</p>}
            {children && <div className="rise mt-8" style={{ ["--d" as string]: ".24s" }}>{children}</div>}
          </div>
        </div>
      </div>
      {crumb.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(crumb)) }} />}
    </section>
  );
}

/** Moving strip of what Signlab makes; speeds up with scrolling. */
export function Strip() {
  return (
    <section className="border-b border-line">
      <div className="wrap flex items-center gap-10 py-[26px]">
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <MarkBase className="h-9 w-auto" />
          <p className="max-w-[24ch] text-[12px] font-bold uppercase leading-[1.35] tracking-[.04em]">Designed, printed and installed across the UAE</p>
        </div>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_88%,transparent)]">
          <div data-marquee className="marquee flex w-max gap-11 will-change-transform">
            {[...strip, ...strip, ...strip].map((p, i) => <span key={i} className="flex items-center gap-11 whitespace-nowrap text-[19px] font-semibold text-ink/60">{p}<span className="h-1.5 w-1.5 rounded-full bg-red" /></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Home "What we make": nine cards, each linking to its service. */
export function Makes() {
  return (
    <section className="wrap py-20 md:py-28">
      <Tag className="rv">What we make</Tag>
      <h2 className="h2 rv mb-12 mt-5 max-w-[20ch]">From the first card <span className="g">to the full shopfront.</span></h2>
      <MakesGrid items={makes} />
    </section>
  );
}

/** The five-step process. */
export function Steps({ soft = false }: { soft?: boolean }) {
  return (
    <section className={`py-20 md:py-28 ${soft ? "bg-soft" : ""}`}>
      <div className="wrap">
        <Tag className="rv">How it works</Tag>
        <div className="mb-12 mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="h2 rv">From idea <span className="g">to installed.</span></h2>
          <p className="rv max-w-[40ch] text-ink/65">A simple five-step process, handled by one team from your first message to the final fitting.</p>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t} className="rv flex flex-col bg-white p-6 md:p-7" style={{ ["--rd" as string]: `${i * 0.08}s` }}>
              <span className="text-[52px] font-bold leading-none tracking-[-0.04em] text-red md:text-[60px]">0{i + 1}</span>
              <span className="mt-8 text-[21px] font-bold">{s.t}</span>
              <span className="mt-2 text-[15px] text-ink/65">{s.d}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Black panel: Why Signlab. */
/** Industries we serve. */
export function Industries() {
  return (
    <section className="wrap py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-end">
        <div>
          <Tag className="rv">Industries we serve</Tag>
          <h2 className="h2 rv mt-5 max-w-[14ch]">Signage and print <span className="g">for every kind of business.</span></h2>
        </div>
        <ul className="rv flex flex-wrap gap-2.5">
          {industries.map((x) => <li key={x} className="rounded-full border border-line px-4 py-2.5 text-[15px] font-medium transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white">{x}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function WhyPanel() {
  const pics = ["chickees", "signlab-brochure", "uaqu-rollup", "battot-cover"];
  const picAlt = ["Chickees Restaurant shopfront graphics by Signlab", "Signlab company profile brochure", "Umm Al Quwain University roll-up stand", "Battot Cafe menu designed and printed by Signlab"];
  return (
    <section className="p-2.5 md:p-4">
      <div className="relative overflow-hidden rounded-[18px] bg-ink px-5 py-20 text-white md:rounded-[24px] md:px-12 md:py-28">
        <div className="glow pointer-events-none absolute -inset-[10%] bg-[radial-gradient(60%_60%_at_8%_8%,rgba(237,28,36,.45),transparent_60%),radial-gradient(50%_55%_at_95%_95%,rgba(237,28,36,.28),transparent_60%)]" aria-hidden="true" />
        <div className="sheen" aria-hidden="true" />
        <div className="relative text-center">
          <p className="rv inline-flex items-center gap-2 rounded-[4px] bg-white px-2.5 py-[5px] text-[11.5px] font-semibold text-ink"><span className="h-[5px] w-[5px] rounded-full bg-red" />Why Signlab</p>
          <h2 className="h2 rv mx-auto mt-6 max-w-[18ch]">Quality you can see. <span className="g">Made to last.</span></h2>
        </div>
        <div className="relative mx-auto mt-14 grid max-w-[1240px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w, i) => (
            <div key={w.t} className="rv group rounded-[16px] bg-white p-2.5 text-ink transition-transform duration-700 [transition-timing-function:var(--ease-out)] hover:-translate-y-1.5" style={{ ["--rd" as string]: `${i * 0.08}s` }}>
              <div className="rvi relative h-[200px] overflow-hidden rounded-[10px]"><Image src={ph(pics[i])} alt={picAlt[i]} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" /></div>
              <div className="px-3 pb-4 pt-5">
                <p className="text-[13px] font-bold text-red">0{i + 1}</p>
                <p className="mt-1 text-[20px] font-bold">{w.t}</p>
                <p className="mt-2 text-[14.5px] text-ink/65">{w.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Home "Our library": a row of recent photos that drifts while scrolling. */
export function Library() {
  return (
    <section className="overflow-hidden py-20 md:py-28" aria-labelledby="lib-h">
      <div className="wrap mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Tag className="rv">Follow the work</Tag>
          <h2 id="lib-h" className="h2 rv mt-5">Our library.</h2>
        </div>
        <div className="rv flex flex-wrap gap-2.5">
          <Link href="/work" className="btn b-k">See all work <ArrowUp /></Link>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="btn b-o">{site.instagramHandle} <ArrowUp /></a>
        </div>
      </div>
      <div data-drift="200" className="rv flex gap-3.5 will-change-transform md:ml-[4vw]">
        {library.map((p) => (
          <div key={p} className="relative h-[320px] w-[256px] shrink-0 overflow-hidden rounded-[16px] bg-soft md:h-[460px] md:w-[368px]">
            <Image src={ph(p)} alt={`${workItems.find((w) => w.p === p)?.title ?? "Recent work"} by Signlab Advertising`} fill sizes="368px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

/** Black contact banner at the end of each page. */
export function Cta() {
  return (
    <section className="p-2.5 md:p-4">
      <div className="relative overflow-hidden rounded-[18px] bg-ink px-5 py-16 text-white md:rounded-[24px] md:px-12 md:py-24">
        <div className="glow pointer-events-none absolute -inset-[10%] bg-[radial-gradient(70%_120%_at_0%_100%,rgba(237,28,36,.55),transparent_60%),radial-gradient(50%_80%_at_100%_0%,rgba(237,28,36,.25),transparent_60%)]" aria-hidden="true" />
        <div className="sheen" aria-hidden="true" />
        <div className="relative grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Tag className="rv text-white/85">Start a project</Tag>
            <h2 className="h1 rv mt-[22px] max-w-[15ch] text-[clamp(44px,5.4vw,78px)]">Let&apos;s make your brand impossible to miss.</h2>
            <div className="rv mt-8 flex flex-wrap gap-2.5">
              <a href={wa(QUOTE_MSG)} target="_blank" rel="noreferrer" className="btn b-red">Chat on WhatsApp <ArrowUp /></a>
              <a href={site.phoneHref} className="btn b-w">Call {site.phone}</a>
            </div>
            <dl className="mt-12 grid grid-cols-1 gap-[22px] sm:grid-cols-2">
            {[["Email", site.email, `mailto:${site.email}`], ["Instagram", site.instagramHandle, site.instagram], ["Visit", site.address, site.maps], ["Phone & WhatsApp", site.phone, site.phoneHref]].map(([k, v, h], i) => (
              <div key={k} className="rv border-t border-white/20 pt-3.5" style={{ ["--rd" as string]: `${i * 0.06}s` }}>
                <dt className="text-[13px] text-white/50">{k}</dt>
                <dd className="mt-1"><a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="[overflow-wrap:anywhere] font-semibold transition-colors hover:text-red">{v}</a></dd>
              </div>
            ))}
          </dl>
          </div>
          <div className="rv"><QuoteForm dark idp="cta" /></div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const col = "text-[14.5px] text-ink/60 transition-colors hover:text-ink";
  return (
    <footer className="wrap pb-10 pt-16 md:pt-20">
      <div className="grid gap-12 border-b border-line pb-12 md:grid-cols-[1.2fr_1fr_.8fr_.8fr_1fr]">
        <div>
          <LogoBase className="h-[46px] w-auto" />
          <p className="mt-5 max-w-[24ch] text-[19px] font-semibold leading-snug">Design. Print. Install. All under one roof.</p>
        </div>
        <nav aria-label="Services in footer">
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[.06em]">Services</p>
          <ul className="space-y-2">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className={col}>{s.title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Pages">
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[.06em]">Pages</p>
          <ul className="space-y-2">{[["/", "Home"], ["/services", "Services"], ["/work", "Work"], ["/about", "About"], ["/guides", "Guides"], ["/whats-new", "What's new"], ["/faq", "FAQ"], ["/contact", "Contact"], ["/ar", "العربية"]].map(([h, t]) => <li key={h}><Link href={h} className={col}>{t}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Areas we serve">
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[.06em]">Areas we serve</p>
          <ul className="space-y-2">{areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}`} className={col}>{a.name}</Link></li>)}</ul>
        </nav>
        <div>
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[.06em]">Visit &amp; contact</p>
          <ul className="space-y-2">
            <li><a href={site.maps} target="_blank" rel="noreferrer" className={col}>{site.address}</a></li>
            <li><a href={site.phoneHref} className={col}>{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className={`${col} [overflow-wrap:anywhere]`}>{site.email}</a></li>
            <li><a href={site.instagram} target="_blank" rel="noreferrer" className={col}>Instagram {site.instagramHandle}</a></li>
            <li><a href={site.reviews} target="_blank" rel="noreferrer" className={`${col} font-semibold !text-[#d7131b]`}>Review us on Google</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-2 pt-7 text-[13px] text-ink/65 md:flex-row">
        <p>Signlab Advertising (Sign Lab Advertising, <span lang="ar">ساين لاب للإعلان</span>) · Signage, printing and branding · Shop 15, Al Dhait, Ras Al Khaimah, UAE.</p>
        <p>© {new Date().getFullYear()} Signlab Advertising. All rights reserved.</p>
      </div>
    </footer>
  );
}

/** Service cards with photo, used on the Services page and area pages. */
export function ServiceCard({ slug, i, delay = 0 }: { slug: string; i: number; delay?: number }) {
  const s = services.find((x) => x.slug === slug)!;
  return (
    <Link href={`/services/${s.slug}`} className="rv group overflow-hidden rounded-[16px] border border-line bg-white transition-shadow duration-700 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,.45)]" style={{ ["--rd" as string]: `${delay}s` }}>
      <div className="relative h-[260px] overflow-hidden bg-soft"><Image src={ph(serviceImg[s.slug])} alt={s.title} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-1000 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.06]" /></div>
      <div className="p-6">
        <p className="text-[13px] font-bold text-red">{String(i + 1).padStart(2, "0")}</p>
        <p className="mt-1.5 text-[23px] font-semibold leading-tight tracking-[-0.01em]">{s.title}</p>
        <p className="mt-2 text-[15px] text-ink/65">{s.short}</p>
        <p className="mt-[18px] text-[14px] font-bold">{s.items.length} {s.itemsLabel ? "categories" : "products"} <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span></p>
      </div>
    </Link>
  );
}

export function Fab() {
  return (
    <a href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-4 right-4 z-40 grid h-[58px] w-[58px] place-items-center rounded-full border-2 border-white bg-[#25D366] shadow-[0_8px_30px_-6px_rgba(0,0,0,.45)] transition-transform duration-500 hover:scale-105 md:bottom-7 md:right-7">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M12.05 21.5a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.03c0-5.2 4.23-9.44 9.44-9.44a9.4 9.4 0 0 1 9.43 9.45c0 5.2-4.23 9.44-9.44 9.44m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.03-1.58a11.3 11.3 0 0 0 5.42 1.38c6.26 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.33-8.02" /><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49 3.07 1.32 3.07.88 3.63.83.57-.05 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35" /></svg>
    </a>
  );
}
