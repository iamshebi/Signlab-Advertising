import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Faq, Nav, ServiceList } from "@/components/client";
import { Cta, Library, Lit, Makes, Steps, Strip, Tag, WhyPanel, Words, Industries } from "@/components/ui";
import { generalFaq, QUOTE_MSG, wa } from "@/lib/site";
import { ph } from "@/lib/photos";

export default function Home() {
  return (
    <main>
      {/* Hero: black rounded card, blurred Signlab shopfront, red glow, headline lights up like a sign */}
      <section className="px-2.5 pt-2.5 md:px-4">
        <div className="relative flex min-h-[640px] flex-col overflow-hidden rounded-[18px] bg-ink text-white md:min-h-[800px] md:rounded-[24px]">
          <div data-parallax="0.18" className="absolute -inset-[60px]" aria-hidden="true"><div className="settle absolute inset-0">
            <Image src={ph("p18")} alt="" fill priority sizes="100vw" className="object-cover opacity-55 blur-[10px] saturate-[1.1]" />
          </div></div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,.6),rgba(10,10,10,.15)_45%,rgba(10,10,10,.85))]" aria-hidden="true" />
          <div className="glow pointer-events-none absolute -inset-[10%] bg-[radial-gradient(45%_60%_at_100%_100%,rgba(237,28,36,.35),transparent_60%)]" aria-hidden="true" />
          <div className="sheen" aria-hidden="true" />
          <div className="relative flex flex-1 flex-col">
            <Nav />
            <div data-heroout className="wrap flex flex-1 flex-col justify-between pb-10 pt-10 will-change-transform">
              <div>
                <Tag className="rise text-white/85">Signage &amp; printing studio, RAK</Tag>
                <h1 className="h1 mt-[26px] text-[clamp(44px,6.8vw,100px)]">
                  <span className="sr-only">Your complete signage &amp; branding partner.</span>
                  <Lit text="Your complete" from={0.2} />
                  <Lit text="signage & branding" from={0.55} />
                  <Lit text="partner." from={1.0} className="text-red" />
                </h1>
              </div>
              <div className="mt-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
                <div className="rise flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-white/75 md:gap-x-10" style={{ ["--d" as string]: "1.5s" }}>
                  {["Design", "Print", "Fabricate", "Install"].map((x) => <span key={x}>+ {x}</span>)}
                  <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white backdrop-blur"><span className="h-2 w-2 animate-pulse rounded-full bg-red" />Seen day &amp; night.</span>
                </div>
                <div className="rise" style={{ ["--d" as string]: "1.3s" }}>
                  <p className="max-w-[34ch] text-[17px] leading-[1.45] text-white/85 md:text-[19px]">We design, print and install everything your brand needs to be seen, from business cards to signage letters, LED screens, uniforms and full vehicle wraps.</p>
                  <div className="mt-[22px] flex flex-wrap gap-2.5">
                    <a href={wa(QUOTE_MSG)} target="_blank" rel="noreferrer" className="btn b-red">Get a free quote <ArrowUp /></a>
                    <Link href="/services" className="btn b-w">Explore services <ArrowUp /></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Strip />

      {/* Who we are */}
      <section className="wrap pb-20 pt-20 md:pb-28 md:pt-28">
        <Tag className="rv">Who we are</Tag>
        <div className="mt-[26px] grid gap-10 md:grid-cols-[1.6fr_1fr] md:items-end">
          <Words as="h2" className="h2 max-w-[26ch] !text-[clamp(30px,3.3vw,46px)]" text="From a single business card to a full shopfront, Signlab designs, prints and installs everything your brand needs to be seen," grey="under one roof in RAK." />
          <div className="rv">
            <p className="text-ink/60">We work with shops, restaurants, offices, contractors and event teams across Ras Al Khaimah and the UAE. Tell us what you need and we take it from design to installation.</p>
            <Link href="/about" className="group mt-6 inline-flex border-b border-dashed border-red pb-1.5 text-[15px] font-bold uppercase">
              <span className="mr-2 inline-block transition-transform duration-500 group-hover:translate-x-1">→</span> About Signlab
            </Link>
          </div>
        </div>
      </section>

      {/* Brand statement */}
      <section className="wrap pb-20 md:pb-28">
        <div className="grid gap-4 md:grid-cols-[1fr_1.25fr]">
          <div className="rvi relative min-h-[360px] overflow-hidden rounded-[16px] bg-soft md:min-h-[520px]"><div className="absolute inset-0"><Image src={ph("p15")} alt="Signlab shop signage" fill sizes="(min-width:768px) 42vw, 92vw" className="object-cover" /></div></div>
          <div className="flex flex-col justify-between gap-10 rounded-[16px] bg-soft p-7 md:p-12">
            <Tag className="rv">Creative Signs. Strong Brands.</Tag>
            <div>
              <h2 className="h2 rv max-w-[16ch]">We make brands <span className="text-red">impossible to ignore.</span></h2>
              <p className="rv mt-6 max-w-[56ch] text-[17px] text-ink/60">Every business has a story worth seeing. Signlab turns it into signs, print and displays that catch the eye, build trust and bring customers through the door. Sharp design, quality materials and careful installation, all from one team in RAK.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services (black) */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="wrap">
          <Tag className="rv">Services</Tag>
          <div className="mb-14 mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="h2 rv">Everything your <span className="g">brand needs.</span></h2>
            <Link href="/services" className="rv btn b-w self-start md:self-auto">All services <ArrowUp /></Link>
          </div>
          <ServiceList />
        </div>
      </section>

      <Makes />
      <Steps soft />
      <div className="h-6 md:h-8" />
      <WhyPanel />
      <Industries />
      <Library />

      {/* Questions */}
      <section className="bg-soft py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_1.7fr] md:gap-16">
          <div>
            <Tag className="rv">FAQ</Tag>
            <h2 className="h2 rv mt-5">Questions, <span className="g">answered.</span></h2>
            <Link href="/faq" className="rv btn b-k mt-8">All questions <ArrowUp /></Link>
          </div>
          <Faq items={generalFaq.slice(0, 4)} />
        </div>
      </section>

      <Cta />
    </main>
  );
}
