"use client";

import Lenis from "lenis";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LogoBase, LogoWord, MarkBase } from "./ui-logo";
import { services, site, wa, generalFaq, QUOTE_MSG, LANGS, langLine } from "@/lib/site";
import { keepCats, ph, serviceImg, workCats, workItems } from "@/lib/photos";

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/ar", label: "العربية" },
];

export const ArrowUp = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" /></svg>
);

let lenis: Lenis | null = null;
let firstPage = true;

/**
 * All scroll motion in one place, run on every animation frame:
 * smooth scrolling (Lenis), reveals (.rv, .rvi), statement words lighting up,
 * photo rows drifting, gentle parallax, the hero easing away, and a product strip
 * whose speed follows the scroll.
 */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && !lenis) {
      lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), wheelMultiplier: 0.9 });
    }
    let id = 0;
    let mx = 0;
    const vh = () => window.innerHeight;
    const frame = (t: number) => {
      lenis?.raf(t);
      const v = lenis ? lenis.velocity : 0;
      const h = vh();
      // Statement words: fully lit by the time the block is in the upper half of the screen.
      document.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.bottom < -50 || b.top > h + 50) return;
        const p = Math.min(1, Math.max(0, (h * 0.92 - b.top) / (h * 0.45 + b.height * 0.4)));
        const ws = el.querySelectorAll<HTMLElement>(".word");
        ws.forEach((w, i) => w.style.setProperty("--w", Math.min(1, Math.max(0, p * ws.length * 1.1 - i)).toFixed(3)));
      });
      // Photo rows drift sideways as you scroll past.
      document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.bottom < 0 || b.top > h) return;
        const p = (h - b.top) / (h + b.height);
        el.style.transform = `translate3d(${(-p * Number(el.dataset.drift)).toFixed(1)}px,0,0)`;
      });
      // Gentle parallax: element moves at a fraction of the scroll.
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const b = el.parentElement!.getBoundingClientRect();
        if (b.bottom < 0 || b.top > h) return;
        const off = (b.top + b.height / 2 - h / 2) * Number(el.dataset.parallax);
        el.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`;
      });
      // Hero content eases up and fades as it scrolls away.
      document.querySelectorAll<HTMLElement>("[data-heroout]").forEach((el) => {
        const y = window.scrollY;
        const k = Math.min(1, y / (h * 0.8));
        el.style.transform = `translate3d(0,${(-k * 60).toFixed(1)}px,0)`;
        el.style.opacity = String(1 - k * 0.85);
      });
      // Product strip: steady drift that speeds up with scrolling.
      document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((el) => {
        mx -= 0.45 + Math.min(6, Math.abs(v) * 0.25);
        const half = el.scrollWidth / 2;
        if (half && -mx > half) mx += half;
        el.style.transform = `translate3d(${mx.toFixed(1)}px,0,0)`;
      });
      id = requestAnimationFrame(frame);
    };
    if (!reduced) id = requestAnimationFrame(frame);
    else document.querySelectorAll<HTMLElement>(".word").forEach((w) => w.style.setProperty("--w", "1"));
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    const t = setTimeout(() => document.querySelectorAll(".rv:not(.in), .rvi:not(.in)").forEach((el) => io.observe(el)), 60);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [path]);
  return null;
}

/** First visit: the logo builds itself on black, then the screen lifts away to the page. */
export function Intro() {
  // Visible from the first paint; CSS hides it entirely on visits without the intro.
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (!document.documentElement.classList.contains("intro-on")) { setShow(false); return; }
    window.scrollTo(0, 0);
    lenis?.stop();
    const t = setTimeout(() => { setShow(false); lenis?.start(); }, 700);
    return () => clearTimeout(t);
  }, []);
  return (
    <div id="intro" aria-hidden="true" className={`intro fixed inset-0 z-[200] grid place-items-center bg-ink ${show ? "" : "intro-done"}`}>
      <div className="flex items-center gap-4">
        <MarkBase className="intro-mark h-16 w-auto md:h-20" />
        <div className="overflow-hidden"><LogoWord className="intro-word h-[46px] w-auto md:h-[58px]" /></div>
      </div>
      <span className="intro-bar absolute bottom-0 left-0 h-[3px] bg-red" />
    </div>
  );
}

/** Between pages: a dark panel with a thin red light lifts off the new page. */
export function PageCurtain() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (firstPage) { firstPage = false; return; }
    setOn(true);
    const t = setTimeout(() => setOn(false), 1200);
    return () => clearTimeout(t);
  }, []);
  if (!on) return null;
  return <div aria-hidden="true" className="curtain pointer-events-none fixed inset-0 z-[150] bg-ink"><span className="absolute inset-x-0 bottom-0 h-[3px] bg-red" /></div>;
}

/** Navigation inside the dark hero card, plus a compact bar that slides in after scrolling. */
export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 520);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop(); else lenis?.start();
  }, [open]);

  const bar = (compact: boolean) => (
    <div className={`flex items-center justify-between gap-6 ${compact ? "h-16" : "h-[84px]"}`}>
      <Link href="/" aria-label="Signlab Advertising home"><LogoBase className={compact ? "h-9 w-auto" : "h-[42px] w-auto"} word="#ffffff" /></Link>
      <nav className="hidden items-center gap-8 md:flex" aria-label={compact ? "Main, compact" : "Main"}>
        {navLinks.map((l) => {
          const on = path === l.href || path.startsWith(l.href + "/");
          return (
            <Link key={l.href} href={l.href} className={`group relative text-[15px] transition-opacity ${on ? "opacity-100" : "opacity-75 hover:opacity-100"}`}>
              {l.label}
              <span className={`absolute -bottom-[5px] left-0 h-[2px] bg-red transition-all duration-500 ${on ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center gap-2.5">
        <a href={wa(QUOTE_MSG)} target="_blank" rel="noreferrer" className="btn b-w hidden !h-[42px] sm:inline-flex">Get a quote <ArrowUp /></a>
        <Link href="/ar" hrefLang="ar" lang="ar" className="grid h-11 place-items-center rounded-full border border-white/25 px-4 text-[15px] font-semibold md:hidden">العربية</Link>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} className="relative grid h-11 w-11 place-items-center rounded-full border border-white/25 md:hidden">
          <span className={`absolute h-[2px] w-5 bg-white transition duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
          <span className={`absolute h-[2px] w-5 bg-white transition duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
        </button>
      </div>
    </div>
  );

  return (
    <>
      <header className="relative z-20 w-full px-5 text-white md:px-12">{bar(false)}</header>
      <div className={`fixed inset-x-0 top-3 z-50 px-3 text-white transition-all duration-700 [transition-timing-function:var(--ease-out)] md:px-6 ${stuck || open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-24 opacity-0"}`}>
        <div className="mx-auto max-w-[1312px] rounded-[16px] bg-ink/90 px-4 shadow-[0_12px_40px_-14px_rgba(0,0,0,.55)] backdrop-blur-md md:px-6">{bar(true)}</div>
      </div>
      <div className={`fixed inset-0 z-40 flex flex-col bg-ink px-5 pt-24 text-white transition-[clip-path] duration-700 [transition-timing-function:var(--ease-out)] md:hidden ${open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"}`} aria-hidden={!open}>
        <nav className="flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...navLinks].map((l, i) => (
            <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1} className="flex items-baseline gap-4 py-1 text-[11vw] font-semibold tracking-[-0.03em]" style={{ transition: `opacity .6s ${0.1 + i * 0.05}s, transform .6s ${0.1 + i * 0.05}s`, opacity: open ? 1 : 0, transform: open ? "none" : "translateY(20px)" }}>
              <span className="text-[13px] font-semibold tracking-normal text-red">0{i + 1}</span>{l.label}
            </Link>
          ))}
        </nav>
        <div className="grid grid-cols-2 gap-3 border-t border-white/10 py-7 text-[15px] text-white/70">
          <a href={site.phoneHref} tabIndex={open ? 0 : -1}>{site.phone}</a>
          <a href={site.whatsapp} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>WhatsApp</a>
          <a href={`mailto:${site.email}`} className="[overflow-wrap:anywhere]" tabIndex={open ? 0 : -1}>{site.email}</a>
          <a href={site.instagram} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>{site.instagramHandle}</a>
        </div>
      </div>
    </>
  );
}

/** Numbers count up once they come into view. */
export function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1400); setV(Math.round(to * (1 - Math.pow(1 - k, 4)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

/** Home services list: numbered rows on red dotted rules; hovering a row swaps the photo. */
export function ServiceList() {
  const [a, setA] = useState(0);
  return (
    <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
      <div>
        {services.map((s, i) => {
          const on = a === i;
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              onMouseEnter={() => setA(i)}
              onFocus={() => setA(i)}
              className="group grid grid-cols-1 items-center gap-3 border-t border-dashed border-red/50 py-[26px] md:grid-cols-[80px_1fr_44px]"
            >
              <span className={`text-[14px] font-semibold transition-colors duration-500 ${on ? "text-red" : "text-white/60"}`}>[{String(i + 1).padStart(2, "0")}]</span>
              <span>
                <span className={`block text-[22px] font-semibold tracking-[-0.02em] transition-colors duration-500 md:text-[34px] ${on ? "text-white" : "text-white/55"}`}>{s.title}</span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-700 [transition-timing-function:var(--ease-out)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="overflow-hidden"><span className="block max-w-[52ch] pt-2 text-white/55">{s.short}</span></span>
                </span>
              </span>
              <span className={`hidden h-[42px] w-[42px] place-items-center rounded-full transition-all duration-500 md:grid ${on ? "scale-100 bg-red" : "scale-90 bg-white/8"}`}><ArrowUp /></span>
            </Link>
          );
        })}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-28 h-[560px] overflow-hidden rounded-[16px] bg-coal">
          {services.map((s, i) => (
            <Image key={s.slug} src={ph(serviceImg[s.slug])} alt={s.title} fill sizes="34vw" className={`object-cover transition-[opacity,transform,clip-path] duration-[1100ms] [transition-timing-function:var(--ease-out)] ${a === i ? "scale-100 opacity-100 [clip-path:inset(0_0_0_0)]" : "scale-110 opacity-0 [clip-path:inset(0_0_100%_0)]"}`} />
          ))}
          <span className="absolute bottom-4 left-4 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink">{services[a].items.length} {services[a].itemsLabel ? "categories" : "products"}</span>
        </div>
      </div>
    </div>
  );
}

/** Work gallery with category filter; items fade and settle when the filter changes. */
export function WorkGrid() {
  const [cat, setCat] = useState("All");
  const items = workItems.filter((w) => cat === "All" || w.cat === cat);
  const cols: typeof items[] = [[], [], []];
  items.forEach((w, i) => cols[i % 3].push(w));
  const hts = ["h-[440px]", "h-[340px]", "h-[400px]", "h-[360px]", "h-[460px]"];
  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter work">
        {workCats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-[9px] text-[14px] font-semibold transition-colors duration-300 ${cat === c ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>{c}</button>
        ))}
      </div>
      {items.length === 0 && keepCats[cat] && (
        <div className="rounded-[18px] border border-line p-8 md:p-10">
          <p className="text-[20px] font-semibold">New {cat.toLowerCase()} photos are on the way.</p>
          <p className="mt-2 max-w-[56ch] text-ink/70">We design and print boxes, bags, cups, labels and gift packaging. See the service or message us for samples.</p>
          <Link href={`/services/${keepCats[cat]}`} className="mt-5 inline-block font-semibold text-[#d7131b] hover:underline">View {cat} service →</Link>
        </div>
      )}
      <div key={cat} className="grid gap-[22px] md:grid-cols-3">
        {cols.map((col, ci) => (
          <div key={ci} className="flex flex-col gap-[22px]">
            {col.map((w, j) => (
              <figure key={w.p} className="rise group" style={{ ["--d" as string]: `${(ci * 0.08 + j * 0.1).toFixed(2)}s` }}>
                <div className={`relative overflow-hidden rounded-[16px] bg-soft ${hts[(ci + j) % 5]}`}>
                  <Image src={ph(w.p)} alt={w.title} fill sizes="(min-width:768px) 30vw, 92vw" className="object-cover transition-transform duration-1000 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.05]" />
                </div>
                <figcaption className="mt-2.5 flex justify-between text-[15px]"><b className="font-semibold">{w.title}</b><span className="text-[13px] text-ink/65">{w.cat}</span></figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

/** FAQ list: one open at a time, smooth open and close. */
export function Faq({ items = generalFaq }: { items?: typeof generalFaq }) {
  const [o, setO] = useState(0);
  return (
    <div>
      {items.map((f, i) => (
        <div key={i} className="border-t border-line">
          <button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} className="grid w-full grid-cols-[1fr_36px] items-center gap-5 py-[26px] text-left">
            <span className="text-[19px] font-semibold md:text-[21px]">{f.q}</span>
            <span className={`grid h-[34px] w-[34px] place-items-center rounded-full text-[18px] transition-all duration-500 ${o === i ? "rotate-45 bg-red text-white" : "border border-line"}`}>+</span>
          </button>
          <div className={`grid transition-[grid-template-rows] duration-700 [transition-timing-function:var(--ease-out)] ${o === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden"><p className="max-w-[70ch] pb-7 text-ink/65">{f.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Quote form: builds a WhatsApp message (nothing is stored or sent to a server). */
const QF = {
  en: {
    title: "Request a quote",
    intro: "Share a few details. Your request reaches our team by email and opens in WhatsApp, ready to send.",
    name: "Your name", phone: "Phone number", need: "What do you need?", other: "Something else",
    details: "Tell us about the project: sizes, quantity, location, deadline",
    send: "Send on WhatsApp", or: "or email",
    thanks: "Thank you. We have received your request by email, and WhatsApp opened with it too. Just press send there.",
    hello: QUOTE_MSG, pref: "Preferred language for our reply", short: "Reply in", otherLang: "Which language?", lName: "Name", lPhone: "Phone", lService: "Service", lProject: "Project",
  },
  ar: {
    title: "اطلب عرض سعر",
    intro: "شاركنا بعض التفاصيل. يصل طلبك إلى فريقنا عبر البريد الإلكتروني، ويُفتح في واتساب جاهزاً للإرسال.",
    name: "الاسم", phone: "رقم الهاتف", need: "ما الذي تحتاجه؟", other: "شيء آخر",
    details: "أخبرنا عن المشروع: المقاسات والكمية والموقع والموعد",
    send: "أرسل عبر واتساب", or: "أو راسلنا على",
    thanks: "شكراً لك. وصلنا طلبك عبر البريد الإلكتروني، وفُتح واتساب بالطلب أيضاً. فقط اضغط إرسال هناك.",
    hello: "مرحباً ساين لاب، أرغب في الحصول على عرض سعر.", pref: "اللغة المفضلة للرد", short: "الرد بـ", otherLang: "ما هي اللغة؟", lName: "الاسم", lPhone: "الهاتف", lService: "الخدمة", lProject: "المشروع",
  },
};

/** Quote form: opens WhatsApp with the request and emails a copy to info@ (FormSubmit). Used on Contact and in the closing section of every page. */
export function QuoteForm({ dark = false, lang = "en", idp = "q", options }: { dark?: boolean; lang?: "en" | "ar"; idp?: string; options?: string[] }) {
  const [sent, setSent] = useState(false);
  const [pl, setPl] = useState<string>(lang);
  const t = QF[lang];
  const opts = options ?? services.map((s) => s.title);
  const f = dark
    ? "h-[54px] w-full rounded-[12px] border border-white/15 bg-white/[.06] px-[18px] text-[15px] text-white placeholder:text-white/60 outline-none transition-colors focus:border-red [&>option]:text-ink"
    : "h-[54px] w-full rounded-[12px] border border-line bg-white px-[18px] text-[15px] outline-none transition-colors focus:border-red";
  return (
    <form
      className={dark ? "rounded-[16px] border border-white/12 bg-white/[.04] p-6 backdrop-blur-sm md:p-8" : "rounded-[16px] border border-line bg-soft p-6 md:p-9"}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const d = new FormData(form);
        if (d.get("_honey")) return; // spam bots fill the hidden field
        const msg = [t.hello, `${t.lName}: ${d.get("name")}`, `${t.lPhone}: ${d.get("phone")}`, `${t.lService}: ${d.get("service")}`, d.get("details") ? `${t.lProject}: ${d.get("details")}` : "", langLine(pl, String(d.get("otherLang") || ""))].filter(Boolean).join("\n");
        const prefLang = langLine(pl, String(d.get("otherLang") || "")).replace("Preferred language: ", "");
        // WhatsApp first (browsers only allow a new tab straight from the click), then the email copy.
        window.open(wa(msg), "_blank", "noopener");
        const payload = { name: d.get("name"), phone: d.get("phone"), service: d.get("service"), details: d.get("details") || "", lang: prefLang, page: window.location.href };
        // Email copy to info@: Signlab's Zoho mailbox first; if that is not set up or fails, FormSubmit from the browser.
        const viaFormSubmit = () =>
          fetch(`https://formsubmit.co/ajax/${site.email}`, {
            method: "POST",
            keepalive: true,
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ _subject: `New quote request: ${payload.service} (${payload.name})`, _template: "table", _captcha: "false", Name: payload.name, Phone: payload.phone, Service: payload.service, Project: payload.details || "-", "Preferred language": prefLang, Page: payload.page }),
          }).catch(() => {});
        fetch("/api/quote", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
          .then((r) => { if (!r.ok) viaFormSubmit(); })
          .catch(viaFormSubmit);
        setSent(true);
        form.reset();
        setPl(lang);
      }}
    >
      <h2 className={`font-bold tracking-[-0.02em] ${dark ? "text-[24px] md:text-[26px]" : "text-[28px]"}`}>{t.title}</h2>
      <p className={`mt-1 ${dark ? "text-[14.5px] text-white/55" : "text-ink/65"}`}>{t.intro}</p>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor={`${idp}1`}>{t.name}</label><input id={`${idp}1`} name="name" required placeholder={t.name} autoComplete="name" className={f} />
        <label className="sr-only" htmlFor={`${idp}2`}>{t.phone}</label><input id={`${idp}2`} name="phone" required type="tel" placeholder={t.phone} autoComplete="tel" className={f} />
        <label className="sr-only" htmlFor={`${idp}3`}>{t.need}</label>
        <select id={`${idp}3`} name="service" required className={`${f} sm:col-span-2`} defaultValue="">
          <option value="" disabled>{t.need}</option>
          {opts.map((o) => <option key={o}>{o}</option>)}<option>{t.other}</option>
        </select>
        <label className="sr-only" htmlFor={`${idp}5`}>{t.pref}</label>
        <select id={`${idp}5`} name="prefLang" value={pl} onChange={(e) => setPl(e.target.value)} className={`${f} ${pl === "other" ? "" : "sm:col-span-2"}`}>
          {LANGS.map((l) => <option key={l.id} value={l.id}>{t.short}: {l.id === "other" ? (lang === "ar" ? "لغة أخرى" : "Other language") : l.native}</option>)}
        </select>
        {pl === "other" && <><label className="sr-only" htmlFor={`${idp}6`}>{t.otherLang}</label><input id={`${idp}6`} name="otherLang" required placeholder={t.otherLang} className={f} /></>}
        <label className="sr-only" htmlFor={`${idp}4`}>{t.details}</label><textarea id={`${idp}4`} name="details" rows={3} placeholder={t.details} className={`${f} h-auto py-4 sm:col-span-2`} />
      </div>
      <button type="submit" className="btn b-red mt-5">{t.send} <ArrowUp /></button>
      <p className={`mt-3 text-[13.5px] ${dark ? "text-white/55" : "text-ink/65"}`} aria-live="polite">{sent ? t.thanks : <>{t.or} <a href={`mailto:${site.email}`} dir="ltr" className={`font-semibold underline decoration-red underline-offset-4 ${dark ? "text-white" : "text-ink"}`}>{site.email}</a></>}</p>
    </form>
  );
}


/** "What we make" cards: each fills black on hover and a photo of that category follows the cursor (mouse only). */
export function MakesGrid({ items }: { items: { name: string; label: string; slug: string; img: string }[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    setFine(mq.matches && !still.matches);
    let raf = 0;
    const tick = () => {
      cur.current.x += (target.current.x - cur.current.x) * 0.14;
      cur.current.y += (target.current.y - cur.current.y) * 0.14;
      const dx = target.current.x - cur.current.x;
      if (box.current) box.current.style.transform = `translate3d(${cur.current.x}px, ${cur.current.y}px, 0) translate(-50%, -50%) rotate(${Math.max(-8, Math.min(8, dx * 0.08))}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const move = (e: React.MouseEvent) => {
    target.current = { x: e.clientX, y: e.clientY };
    if (active === null) cur.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <div className="relative" onMouseMove={move} onMouseLeave={() => setActive(null)}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {items.map((m, i) => (
          <Link key={m.name} href={`/services/${m.slug}`} onMouseEnter={() => setActive(i)} className={`rv group relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-[16px] border border-line bg-white p-5 transition-colors duration-500 hover:border-ink hover:bg-ink md:min-h-[200px] md:p-7 ${fine ? "md:cursor-none" : ""}`} style={{ ["--rd" as string]: `${(i % 3) * 0.07}s` }}>
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-soft px-3 py-1 text-[12px] font-semibold text-ink/65 transition-colors duration-500 group-hover:bg-white/10 group-hover:text-white/70">{m.label}</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-soft transition-colors duration-500 group-hover:bg-red group-hover:text-white"><ArrowUp /></span>
            </div>
            <p className="text-[21px] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-500 group-hover:text-white md:text-[30px]">{m.name}</p>
          </Link>
        ))}
      </div>
      {fine && createPortal(
        <div ref={box} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block">
          <div className={`relative h-[260px] w-[200px] overflow-hidden rounded-[14px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10 transition-[opacity,transform] duration-300 ease-out ${active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}>
            {items.map((m, i) => (
              <img key={m.name} src={ph(m.img)} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}


/**
 * Language picker for every WhatsApp link on the site. A click on any wa.me link to Signlab
 * first asks which language the customer wants replies in, then opens WhatsApp with
 * "Preferred language: ..." added to the message, so staff know from the first message.
 */
export function WaLangPicker() {
  const [pending, setPending] = useState<string | null>(null);
  const [other, setOther] = useState(false);
  const [otherText, setOtherText] = useState("");
  const first = useRef<HTMLButtonElement>(null);
  const num = site.whatsapp.replace("https://wa.me/", "");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.dataset.nolang !== undefined) return;
      let u: URL;
      try { u = new URL(a.href); } catch { return; }
      if (!/(^|\.)wa\.me$/.test(u.hostname) || !u.pathname.includes(num)) return;
      e.preventDefault();
      setOther(false); setOtherText("");
      setPending(u.searchParams.get("text") ?? QUOTE_MSG);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [num]);

  useEffect(() => {
    if (pending === null) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPending(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pending]);

  if (pending === null) return null;
  const go = (id: string, txt = "") => {
    const url = wa(`${pending}\n${langLine(id, txt)}`);
    setPending(null);
    const w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url;
  };
  const btn = "flex h-[52px] w-full items-center justify-between rounded-[12px] border border-line bg-white px-5 text-[16px] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white focus-visible:border-red";
  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/55 p-3 backdrop-blur-[2px] sm:items-center" onClick={() => setPending(null)}>
      <div role="dialog" aria-modal="true" aria-labelledby="wl-t" className="w-full max-w-[420px] rounded-[18px] bg-soft p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p id="wl-t" className="text-[20px] font-bold tracking-[-0.02em]">Which language should we reply in?</p>
            <p className="mt-1 text-left text-[15px] text-ink/60" dir="rtl" lang="ar">بأي لغة تفضل أن نرد عليك؟</p>
          </div>
          <button onClick={() => setPending(null)} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-[18px]">×</button>
        </div>
        <div className="mt-5 grid gap-2.5">
          {LANGS.filter((l) => l.id !== "other").map((l, i) => (
            <button key={l.id} ref={i === 0 ? first : undefined} onClick={() => go(l.id)} className={btn}>
              <span lang={l.id === "hi" ? "hi" : l.id}>{l.native}</span>
              {l.native !== l.label && <span className="text-[13px] font-medium opacity-55">{l.label}</span>}
            </button>
          ))}
          {!other ? (
            <button onClick={() => setOther(true)} className={btn}><span>Other language</span><span className="text-[13px] font-medium opacity-55">لغة أخرى</span></button>
          ) : (
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (otherText.trim()) go("other", otherText); }}>
              <label htmlFor="wl-o" className="sr-only">Which language?</label>
              <input id="wl-o" autoFocus required value={otherText} onChange={(e) => setOtherText(e.target.value.slice(0, 40))} placeholder="e.g. Tamil, Tagalog, Urdu" className="h-[52px] min-w-0 flex-1 rounded-[12px] border border-line bg-white px-4 text-[15px] outline-none focus:border-red" />
              <button type="submit" className="btn b-red !h-[52px] shrink-0">Go</button>
            </form>
          )}
        </div>
        <p className="mt-4 text-[13px] text-ink/65">WhatsApp opens with your choice added to the message.</p>
      </div>
    </div>,
    document.body
  );
}


/** Phone menu for the Arabic pages: button plus a full-screen list of links. */
export function ArMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop(); else lenis?.start();
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);
  return (
    <>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} className="relative z-[60] grid h-11 w-11 place-items-center rounded-full border border-white/25 lg:hidden">
        <span className={`absolute h-[2px] w-5 bg-white transition duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
        <span className={`absolute h-[2px] w-5 bg-white transition duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
      </button>
      {mounted && createPortal(
        <div dir="rtl" lang="ar" className={`fixed inset-0 z-50 flex flex-col bg-ink px-6 pb-8 pt-24 text-white transition-[clip-path] duration-700 [transition-timing-function:var(--ease-out)] lg:hidden ${open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"}`} aria-hidden={!open}>
          <nav className="flex flex-1 flex-col justify-center gap-2" aria-label="القائمة">
            {links.map((l, i) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="flex items-baseline gap-4 py-1.5 text-[9vw] font-bold" style={{ transition: `opacity .6s ${0.1 + i * 0.05}s, transform .6s ${0.1 + i * 0.05}s`, opacity: open ? 1 : 0, transform: open ? "none" : "translateY(20px)" }}>
                <span className="text-[13px] font-semibold text-red">0{i + 1}</span>{l.label}
              </Link>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-7 text-[15px] text-white/70">
            <a href={site.phoneHref} dir="ltr" className="text-right" tabIndex={open ? 0 : -1}>{site.phone}</a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>واتساب</a>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}


/** Marks the whole document as Arabic on Arabic pages (the root layout says English), and puts it back on leaving. */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const el = document.documentElement, prev = el.lang;
    el.lang = lang;
    return () => { el.lang = prev; };
  }, [lang]);
  return null;
}


/** Silent looping brand reel: no controls, no sound. Paused for visitors who ask their device for less motion. */
export function BrandReel({ className = "" }: { className?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Load and play only when the reel is near the screen, so it does not slow the first load.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !still.matches) {
        if (!el.src) { el.src = "/video/brand-reel.mp4"; el.load(); }
        el.play().catch(() => {});
      } else el.pause();
    }, { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={v} className={className} poster="/video/brand-reel-poster.jpg" muted loop playsInline preload="none" disablePictureInPicture disableRemotePlayback aria-hidden="true" tabIndex={-1} />
  );
}
