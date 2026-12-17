import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";

/** Arabic section: right to left, Arabic typeface. */
export default function ArLayout({ children }: { children: React.ReactNode }) {
  return <div lang="ar" dir="rtl" style={{ fontFamily: '"IBM Plex Sans Arabic", "Urbanist Variable", system-ui, sans-serif' }}>{children}</div>;
}
