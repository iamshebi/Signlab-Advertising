import type { Metadata } from "next";
import Link from "next/link";
import { meta } from "@/lib/seo";
import { Cta, PageHead } from "@/components/ui";
import { guides } from "@/lib/guides";

export const metadata: Metadata = meta("Signage & Branding Guides", "Practical guides from Signlab Advertising on choosing shop signs, flex vs ACP vs LED signage, and vehicle branding in the UAE.", "/guides", "/ar/guides");

export default function GuidesPage() {
  return (
    <main>
      <PageHead label="Guides" title="Know before you order." intro="Short, practical guides to help you choose the right sign, print or branding for your business." crumb={[{ href: "/guides", name: "Guides" }]} />
      <section className="wrap py-16 md:py-24">
        <ul className="divide-y divide-line border-y border-line">
          {guides.map((g, i) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="group grid gap-3 py-8 md:grid-cols-[80px_1fr_auto] md:items-center md:gap-8">
                <span className="text-[14px] text-ink/65">0{i + 1}</span>
                <span>
                  <span className="block text-[24px] font-semibold leading-tight md:text-[30px] group-hover:text-red">{g.title}</span>
                  <span className="mt-2 block max-w-[640px] text-[15.5px] text-ink/60">{g.description}</span>
                </span>
                <span className="text-[14px] font-semibold text-[#d7131b]">Read guide →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </main>
  );
}
