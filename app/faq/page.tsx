import type { Metadata } from "next";
import { meta } from "@/lib/seo";
import { ArrowUp, Faq } from "@/components/client";
import { Cta, PageHead, Pic } from "@/components/ui";
import { generalFaq, wa } from "@/lib/site";

export const metadata: Metadata = meta("FAQ: Signage & Printing in RAK", "Answers about Signlab Advertising: services, location, areas served, quotes, design, installation, timings and file formats.", "/faq");

export default function FaqPage() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: generalFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <main>
      <PageHead label="FAQ" title="Questions, answered." intro="Straight answers to what customers ask us most. Can’t find yours? Message us on WhatsApp." crumb={[{ href: "/faq", name: "FAQ" }]} />
      <section className="wrap grid gap-12 py-16 md:grid-cols-[1fr_2fr] md:gap-16 md:py-24">
        <div className="md:sticky md:top-28 md:self-start">
          <Pic p="shurafa" alt="Illuminated wall display for Al Shurafa Bakery" sizes="(min-width:768px) 30vw, 92vw" className="h-[340px]" />
          <p className="rv mt-5 text-[22px] font-semibold">Still have a question?</p>
          <a href={wa("Hello Signlab, I have a question.")} target="_blank" rel="noreferrer" className="rv btn b-red mt-3.5">Message us on WhatsApp <ArrowUp /></a>
        </div>
        <Faq />
      </section>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
