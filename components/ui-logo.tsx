// Signlab logo from the client's master file (exact paths in LogoBase.tsx). Never retype the wordmark.
import { MARK_PATHS, WORD_PATHS, MARK_VB, LOGO_VB } from "./LogoBase";

export function LogoBase({ className = "", word = "#030201" }: { className?: string; word?: string }) {
  return (
    <svg viewBox={LOGO_VB} className={className} role="img" aria-label="Signlab Advertising">
      {MARK_PATHS.map((d, i) => <path key={i} d={d} fill="#ED1C24" />)}
      {WORD_PATHS.map((d, i) => <path key={"w" + i} d={d} fill={word} />)}
    </svg>
  );
}

export function MarkBase({ className = "", color = "#ED1C24" }: { className?: string; color?: string }) {
  return (
    <svg viewBox={MARK_VB} className={className} aria-hidden="true">
      {MARK_PATHS.map((d, i) => <path key={i} d={d} fill={color} />)}
    </svg>
  );
}

/** The wordmark on its own, white, for the intro. */
export function LogoWord({ className = "", color = "#ffffff" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="461 470 321 140" className={className} aria-hidden="true">
      {WORD_PATHS.map((d, i) => <path key={i} d={d} fill={color} />)}
    </svg>
  );
}
