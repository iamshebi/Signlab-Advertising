import type { Metadata } from "next";
import { meta } from "@/lib/seo";
import { ArrowUp, WorkGrid } from "@/components/client";
import { Cta, PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = meta("Our Work: Signs, Print & Branding", "Signage, print and branding by Signlab Advertising, from shopfronts and vehicles to exhibitions, packaging, uniforms and menus.", "/work");

export default function Work() {
  return (
    <main>
      <PageHead label="Work" title="Made to be noticed." intro="A look at the signage, print and branding we produce, from shopfronts and vehicles to exhibitions, packaging and uniforms." crumb={[{ href: "/work", name: "Work" }]} />
      <section className="wrap py-16 md:py-24">
        <WorkGrid />
        <div className="rv mt-16 flex flex-col items-start justify-between gap-5 border-t border-line pt-10 md:flex-row md:items-center">
          <p className="text-[24px] font-semibold tracking-[-0.02em] md:text-[30px]">See our latest jobs on Instagram.</p>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="btn b-k">{site.instagramHandle} <ArrowUp /></a>
        </div>
      </section>
      <Cta />
    </main>
  );
}
