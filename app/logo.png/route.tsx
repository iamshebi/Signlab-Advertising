import { ImageResponse } from "next/og";
import { MARK_PATHS, WORD_PATHS, LOGO_VB } from "@/components/LogoBase";

export const dynamic = "force-static";

/** Square PNG logo for Google (structured data) and other services that need a raster logo. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <svg viewBox={LOGO_VB} width={440} height={151}>
          {MARK_PATHS.map((d, i) => <path key={i} d={d} fill="#ED1C24" />)}
          {WORD_PATHS.map((d, i) => <path key={"w" + i} d={d} fill="#030201" />)}
        </svg>
      </div>
    ),
    { width: 512, height: 512 }
  );
}
