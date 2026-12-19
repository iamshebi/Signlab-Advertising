import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";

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
  const lang = clean(body.lang, 60) || "English";

  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;

  // Not set up: the browser falls back to FormSubmit (FormSubmit refuses server requests).
  if (!user || !pass) return Response.json({ ok: false, error: "email-not-configured" }, { status: 503 });

  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const rows: [string, string][] = [["Name", name], ["Phone", phone], ["Service", service], ["Project", details], ["Preferred language", lang], ["Page", page]];
  const transporter = nodemailer.createTransport({ host: process.env.ZOHO_SMTP_HOST || "smtp.zoho.com", port: 465, secure: true, auth: { user, pass } });
  try {
    await transporter.sendMail({
      from: `"Signlab Website" <${user}>`,
      to: site.email,
      subject: `New quote request: ${service} (${name}) - reply in ${lang}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2 style="font-family:Arial">New quote request from signlabadvertising.ae</h2><table style="font-family:Arial;font-size:14px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:6px 12px;border:1px solid #ddd;font-weight:bold">${k}</td><td style="padding:6px 12px;border:1px solid #ddd">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table><p style="font-family:Arial">Reply on WhatsApp: <a href="https://wa.me/${phone.replace(/[^0-9]/g, "")}">${esc(phone)}</a></p>`,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error("quote email via Zoho failed", e);
    return Response.json({ ok: false, error: "send-failed" }, { status: 502 });
  }
}
