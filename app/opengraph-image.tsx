import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { MARK_PATHS, WORD_PATHS, MARK_VB, LOGO_VB } from "@/components/LogoBase";

export const alt = "Signlab Advertising — Your complete signage & branding partner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (w: number) => readFile(join(process.cwd(), `node_modules/@fontsource/urbanist/files/urbanist-latin-${w}-normal.woff`));

// The preview card shown when the link is shared on WhatsApp, Instagram, etc.
export default async function OG() {
  const [bold, medium] = await Promise.all([font(700), font(500)]);
  const mark = (w: number, h: number, style?: React.CSSProperties) => (
    <svg viewBox={MARK_VB} width={w} height={h} style={style}>
      {MARK_PATHS.map((d, i) => <path key={i} d={d} fill="#ED1C24" />)}
    </svg>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: 72, color: "#0a0a0a", fontFamily: "Urbanist", position: "relative" }}>
        {mark(440, 534, { position: "absolute", right: -150, top: 48, opacity: 0.12 })}
        <svg viewBox={LOGO_VB} width={262} height={90}>
          {MARK_PATHS.map((d, i) => <path key={i} d={d} fill="#ED1C24" />)}
          {WORD_PATHS.map((d, i) => <path key={"w" + i} d={d} fill="#030201" />)}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 86, fontWeight: 700, lineHeight: 0.98, letterSpacing: -3 }}>
          <div>Your complete</div>
          <div>signage &amp; branding</div>
          <div style={{ color: "#ED1C24" }}>partner.</div>
        </div>
        <div style={{ display: "flex", fontSize: 27, fontWeight: 500, color: "rgba(10,10,10,.6)" }}>Design · Print · Install — RAK, UAE · +971 55 336 3202</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Urbanist", data: bold, weight: 700 }, { name: "Urbanist", data: medium, weight: 500 }] }
  );
}
