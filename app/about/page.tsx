import type { Metadata } from "next";
import { meta } from "@/lib/seo";
import { ArrowUp } from "@/components/client";
import { Cta, PageHead, Pic, Tag, Industries } from "@/components/ui";
import { MarkBase } from "@/components/ui-logo";
import { site, values, wa } from "@/lib/site";

export const metadata: Metadata = meta("About Us: Sign Company in RAK", "Signlab Advertising is a full-service signage, printing and branding company based in Al Dhait, RAK, serving Ras Al Khaimah and the whole UAE.", "/about");

const glance: [string, string][] = [
  ["Company", "Signlab Advertising"],
  ["What we do", "Signage, large format printing, vehicle and office branding, exhibition displays, corporate print and merchandise, packaging, uniforms, menus for outlets, creative design and digital solutions"],
  ["Based in", "Al Dhait, RAK, UAE"],
  ["Serving", "Ras Al Khaimah and across the UAE"],
  ["Phone & WhatsApp", site.phone],
  ["Email", site.email],
  ["Languages", "English, Arabic"],
];

export default function About() {
  return (
    <main>
      <PageHead label="About Signlab" title="We put brands where people look." intro="Signlab Advertising is a full-service signage, printing and branding company based in RAK. We bring design, production and installation together so our clients deal with one team and get one consistent brand." crumb={[{ href: "/about", name: "About" }]} />

      <section className="wrap grid gap-12 py-20 md:grid-cols-[1fr_1fr] md:gap-16 md:py-28">
        <div className="grid grid-cols-2 gap-3.5">
          <Pic p="letterhead" alt="Signlab letterhead" sizes="(min-width:768px) 24vw, 46vw" className="h-[300px] md:h-[460px]" />
          <Pic p="id-cards" alt="Signlab ID cards and lanyards" sizes="(min-width:768px) 24vw, 46vw" className="mt-10 h-[300px] md:h-[460px]" delay={0.1} />
        </div>
        <div className="flex flex-col justify-center">
          <Tag className="rv">Who we are</Tag>
          <p className="rv mt-6 text-[20px] leading-[1.5] md:text-[23px]">Whether it&apos;s a new shopfront, a fleet of branded vehicles, an exhibition stand, staff uniforms or a box of business cards, every job gets the same attention: the right material, accurate colour and a clean, careful finish.</p>
          <p className="rv mt-5 text-ink/60">We work with retailers, restaurants, offices, contractors, schools and event organisers, and we&apos;re happy to advise when you&apos;re not sure what you need.</p>
          <a href={wa("Hello Signlab, I would like to talk about a project.")} target="_blank" rel="noreferrer" className="rv btn b-red mt-8 self-start">Talk to us <ArrowUp /></a>
        </div>
      </section>

      <section className="bg-soft py-20 md:py-28">
        <div className="wrap">
          <Tag className="rv">What we stand for</Tag>
          <h2 className="h2 rv mb-12 mt-5">Signs that <span className="g">work as hard as you do.</span></h2>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.t} className="rv rounded-[16px] bg-white p-7" style={{ ["--rd" as string]: `${i * 0.08}s` }}>
                <p className="text-[13px] font-bold text-red">0{i + 1}</p>
                <p className="mt-6 text-[26px] font-bold tracking-[-0.02em]">{v.t}</p>
                <p className="mt-2 text-ink/60">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-28">
        <div><Tag className="rv">At a glance</Tag><h2 className="h2 rv mt-5">Signlab <span className="g">in brief.</span></h2></div>
        <dl>
          {glance.map(([k, v], i) => (
            <div key={k} className="rv grid gap-1 border-t border-line py-5 sm:grid-cols-[180px_1fr] sm:gap-6" style={{ ["--rd" as string]: `${i * 0.04}s` }}>
              <dt className="text-[14px] font-bold uppercase tracking-[.04em] text-ink/45">{k}</dt>
              <dd className="text-[17px] font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap pb-20 md:pb-28">
        <a href={site.maps} target="_blank" rel="noreferrer" className="rv group relative grid min-h-[380px] place-items-center overflow-hidden rounded-[18px] bg-soft p-8 text-center">
          <div className="relative">
            <Tag>Visit us</Tag>
            <p className="h2 mt-5">Al Dhait, RAK.</p>
            <MarkBase className="mx-auto mt-6 h-12 w-auto transition-transform duration-700 group-hover:-translate-y-1.5" />
            <span className="btn b-k mt-6">Open in Google Maps <ArrowUp /></span>
          </div>
        </a>
      </section>
      <Industries />
      <Cta />
    </main>
  );
}
