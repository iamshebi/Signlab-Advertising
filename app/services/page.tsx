import type { Metadata } from "next";
import { meta } from "@/lib/seo";
import { ArrowUp } from "@/components/client";
import { Cta, PageHead, ServiceCard, Steps } from "@/components/ui";
import { services, wa } from "@/lib/site";

export const metadata: Metadata = meta("Services", "Signage, large format printing, vehicle and office branding, exhibitions, corporate print and merchandise, packaging, uniforms, menus, creative design and digital solutions, from Signlab in Ras Al Khaimah.", "/services");

export default function Services() {
  return (
    <main>
      <PageHead label="Services" title="Ten ways to be seen." intro="Signlab covers the whole journey: creative design, printing, fabrication and installation. Choose a category to see everything we produce." crumb={[{ href: "/services", name: "Services" }]}>
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-bold"><span className="text-red">{services.length}</span> services</p>
      </PageHead>
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <ServiceCard key={s.slug} slug={s.slug} i={i} delay={(i % 3) * 0.08} />)}
          <div className="rv flex flex-col justify-between gap-6 rounded-[16px] bg-soft p-7 sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center">
            <div>
              <p className="text-[28px] font-semibold leading-tight">Not sure what you need? Ask us.</p>
              <p className="mt-2 text-ink/55">Send a photo or a short description and we will suggest the right options.</p>
            </div>
            <a href={wa("Hello Signlab, I am not sure what I need. Can you suggest options?")} target="_blank" rel="noreferrer" className="btn b-red self-start lg:self-auto">Chat on WhatsApp <ArrowUp /></a>
          </div>
        </div>
      </section>
      <Steps soft />
      <div className="h-6 md:h-8" />
      <Cta />
    </main>
  );
}
