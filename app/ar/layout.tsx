import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/tajawal/800.css";

import { HtmlLang } from "@/components/client";

/** Arabic section: right to left, Arabic typeface. */
export default function ArLayout({ children }: { children: React.ReactNode }) {
  return <div lang="ar" dir="rtl" style={{ fontFamily: '"Tajawal", "Urbanist Variable", system-ui, sans-serif' }}><HtmlLang lang="ar" />{children}</div>;
}
