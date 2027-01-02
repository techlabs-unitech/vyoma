import { NextResponse } from "next/server";
import { sendEnquiryEmail, rateLimited, MailNotConfiguredError } from "../_lib/mail";
import { audienceOptions, interestOptions, contactMethodOptions } from "../../enquiry-options";

export const runtime = "nodejs";
const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let d: Record<string, unknown>;
  try { d = await req.json(); } catch { return bad("Invalid request."); }
  const s = (k: string, max = 200) => String(d[k] ?? "").trim().slice(0, max);

  if (s("website")) return NextResponse.json({ ok: true }); // honeypot: silently accept bots
  const name = s("name"), audience = s("audience"), phone = s("phone", 30), email = s("email"), interest = s("interest"), method = s("method"), message = s("message", 2000);
  if (!name || !audienceOptions.includes(audience) || !interestOptions.includes(interest) || !contactMethodOptions.includes(method)) return bad("Please complete all required fields.");
  if (!/^\d{10,15}$/.test(phone.replace(/[\s()+-]/g, ""))) return bad("Invalid phone number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Invalid email address.");
  if (method === "Email" && !email) return bad("Email is required when Email is the preferred contact method.");
  if (d.consent !== true) return bad("Consent is required.");
  if (rateLimited(req)) return bad("Too many enquiries. Please try again later.", 429);

  const rows: [string, string][] = [["Name", name], ["Audience type", audience], ["Phone / WhatsApp", phone], ["Email", email || "Not provided"], ["Area of interest", interest], ["Preferred contact method", method], ["Message", message || "None"], ["Privacy consent", "Given"]];

  try {
    await sendEnquiryEmail({
      heading: "New enquiry from the Vyoma website",
      subject: `Website enquiry: ${interest} (${audience}) - ${name}`,
      rows,
      replyTo: email || undefined,
    });
  } catch (err) {
    if (err instanceof MailNotConfiguredError) return bad("Enquiry delivery is not configured.", 503);
    console.error("Enquiry email failed:", err instanceof Error ? err.message : "unknown error");
    return bad("Could not deliver the enquiry.", 502);
  }
  return NextResponse.json({ ok: true });
}
