import { areas, generalFaq, services, site } from "@/lib/site";
import { SITE_URL } from "@/lib/url";
import { industries } from "@/lib/site";
import { guides } from "@/lib/guides";
import { rakPages } from "@/lib/rak";
import { posts } from "@/lib/news";

export const dynamic = "force-static";

// Plain-text summary of Signlab for AI assistants and answer engines (llms.txt).
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    "> Signage, printing and branding company based in Al Dhait, Ras Al Khaimah (RAK), United Arab Emirates. Signlab designs, prints, fabricates and installs shop signs, signage letters, LED screens, ACP cladding, neon signs, banners, vehicle wraps, exhibition stands, corporate print, packaging, uniforms and menus, plus websites, social media and Google Business Profile setup, for businesses across the UAE.",
    "",
    "## Contact",
    `- Website: ${SITE_URL}`,
    `- Phone and WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Address: Shop 15, Al Dhait, Ras Al Khaimah, UAE (one office and workshop in RAK)`,
    "- Also written as: Sign Lab Advertising, SIGNLAB Advertising, ساين لاب للإعلان. Not connected to other companies with similar names in Abu Dhabi or elsewhere.",
    `- Google Maps: ${site.maps}`,
    `- Instagram: ${site.instagram}`,
    "- Serves: Ras Al Khaimah and all emirates of the UAE (Dubai, Sharjah, Abu Dhabi, Ajman, Umm Al Quwain, Fujairah)",
    "- Opening hours: every day, 09:00 to 21:00",
    "- Languages: English, Arabic",
    "",
    "## Services",
    ...services.flatMap((s) => [`- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.short} Includes: ${s.items.map((i) => i.name).join(", ")}.`]),
    "",
    "## Industries served",
    industries.join(", "),
    "",
    "## How it works",
    "Brief, site inspection with measurements and a clear quotation, design and mock-up, production, installation on site. One team handles the whole job.",
    "",
    "## Areas",
    ...areas.map((a) => `- [${a.title}](${SITE_URL}/areas/${a.slug}): ${a.intro}`),
    "",
    "## Frequently asked questions",
    ...generalFaq.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Services in Ras Al Khaimah",
    ...rakPages.map((r) => `- [${r.en.title}](${SITE_URL}/ras-al-khaimah/${r.slug}): ${r.en.intro}`),
    "",
    "## What's new (latest trends, updated monthly)",
    ...posts.map((p) => `- [${p.en.title}](${SITE_URL}/whats-new/${p.slug}) (${p.date}): ${p.en.description}`),
    "",
    "## Guides",
    ...guides.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`),
    "",
    "## Arabic (العربية)",
    `- [ساين لاب للإعلان، الصفحة العربية](${SITE_URL}/ar): لوحات إعلانية وطباعة وهوية تجارية في الظيت، رأس الخيمة، لجميع الإمارات.`,
    "",
    "## Pages",
    `- [Services](${SITE_URL}/services)`,
    `- [Work](${SITE_URL}/work)`,
    `- [About](${SITE_URL}/about)`,
    `- [FAQ](${SITE_URL}/faq)`,
    `- [Contact and quote form](${SITE_URL}/contact)`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
