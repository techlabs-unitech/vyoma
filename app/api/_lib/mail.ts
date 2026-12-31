import nodemailer from "nodemailer";

// Server-side only. The SMTP password must come from the hosting
// environment (Vercel > Settings > Environment Variables) — never commit it.
const DEFAULTS = {
  host: "smtp.hostinger.com",
  port: 465,
  user: "vyoma@unitechlabs.io",
  to: "raj@vyomaeduventures.com",
};

export class MailNotConfiguredError extends Error {}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  );

// Best-effort in-memory throttle (per serverless instance): max 5 sends
// per IP per 10 minutes. The honeypot in each route handles simple bots.
const hits = new Map<string, number[]>();
export function rateLimited(req: Request): boolean {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function sendEnquiryEmail(opts: {
  heading: string;
  subject: string;
  rows: [string, string][];
  replyTo?: string;
}): Promise<void> {
  const pass = process.env.SMTP_PASS;
  if (!pass) throw new MailNotConfiguredError("SMTP_PASS is not set");

  const host = process.env.SMTP_HOST || DEFAULTS.host;
  const port = Number(process.env.SMTP_PORT || DEFAULTS.port);
  const user = process.env.SMTP_USER || DEFAULTS.user;
  const to = process.env.CONTACT_TO_EMAIL || process.env.ENQUIRY_TO || DEFAULTS.to;
  const from = process.env.CONTACT_FROM_EMAIL || user;
  // Port 465 uses implicit TLS; 587 uses STARTTLS. Allow explicit override.
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const html = `<h2>${esc(opts.heading)}</h2><table cellpadding="6">${opts.rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
  const text = opts.rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  await transporter.sendMail({
    from: `Vyoma Website <${from}>`,
    to,
    replyTo: opts.replyTo || undefined,
    subject: opts.subject,
    html,
    text,
  });
}
