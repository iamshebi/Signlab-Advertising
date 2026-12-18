import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const maxDuration = 30;

const clean = (v: unknown, max = 2000) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);

/**
 * Quote form email. Sends through Signlab's Zoho mailbox (smtp.zoho.com) using two
 * Vercel environment variables: ZOHO_SMTP_USER (info@signlabadvertising.ae) and
 * ZOHO_SMTP_PASS (a Zoho app password). Nothing secret lives in the code.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (body._honey) return Response.json({ ok: true }); // spam bot
  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  if (!name || !phone) return Response.json({ ok: false, error: "missing" }, { status: 400 });
  const service = clean(body.service, 160) || "-";
  const details = clean(body.details) || "-";
  const page = clean(body.page, 300);
  const lang = clean(body.lang, 10);

  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;

  // Fallback: FormSubmit, sent from the server (used until Zoho SMTP is set, or if it fails).
  const viaFormSubmit = async () => {
    const r = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Origin: "https://signlabadvertising.ae", Referer: page || "https://signlabadvertising.ae/" },
      body: JSON.stringify({ _subject: `New quote request: ${service} (${name})`, _template: "table", _captcha: "false", Name: name, Phone: phone, Service: service, Project: details, Language: lang === "ar" ? "Arabic" : "English", Page: page }),
      signal: AbortSignal.timeout(20000),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String((j as { success?: unknown }).success) !== "true") console.error("FormSubmit said", r.status, JSON.stringify(j));
    return r.ok && String((j as { success?: unknown }).success) === "true";
  };
  if (!user || !pass) {
    const ok = await viaFormSubmit().catch(() => false);
    return Response.json({ ok }, { status: ok ? 200 : 502 });
  }

  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const rows: [string, string][] = [["Name", name], ["Phone", phone], ["Service", service], ["Project", details], ["Language", lang === "ar" ? "Arabic" : "English"], ["Page", page]];
  const transporter = nodemailer.createTransport({ host: process.env.ZOHO_SMTP_HOST || "smtp.zoho.com", port: 465, secure: true, auth: { user, pass } });
  try {
    await transporter.sendMail({
      from: `"Signlab Website" <${user}>`,
      to: site.email,
      subject: `New quote request: ${service} (${name})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2 style="font-family:Arial">New quote request from signlabadvertising.ae</h2><table style="font-family:Arial;font-size:14px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:6px 12px;border:1px solid #ddd;font-weight:bold">${k}</td><td style="padding:6px 12px;border:1px solid #ddd">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table><p style="font-family:Arial">Reply on WhatsApp: <a href="https://wa.me/${phone.replace(/[^0-9]/g, "")}">${esc(phone)}</a></p>`,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error("quote email via Zoho failed, trying FormSubmit", e);
    const ok = await viaFormSubmit().catch(() => false);
    return Response.json({ ok }, { status: ok ? 200 : 502 });
  }
}
