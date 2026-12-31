import { NextResponse } from "next/server";
import { sendEnquiryEmail, rateLimited, MailNotConfiguredError } from "../_lib/mail";
import { institutionTypeOptions, partnershipAreaOptions } from "../../enquiry-options";

export const runtime = "nodejs";
const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let d: Record<string, unknown>;
  try { d = await req.json(); } catch { return bad("Invalid request."); }
  const s = (k: string, max = 200) => String(d[k] ?? "").trim().slice(0, max);

  if (s("website")) return NextResponse.json({ ok: true }); // honeypot: silently accept bots
  const name = s("name"), institution = s("institution"), designation = s("designation"), email = s("email"), phone = s("phone", 30), type = s("type"), area = s("area"), message = s("message", 2000);
  if (!name || !institution || !designation || !email || !institutionTypeOptions.includes(type) || !partnershipAreaOptions.includes(area)) return bad("Please complete all required fields.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Invalid email address.");
  if (!/^\d{10,15}$/.test(phone.replace(/[\s()+-]/g, ""))) return bad("Invalid mobile number.");
  if (rateLimited(req)) return bad("Too many enquiries. Please try again later.", 429);

  const rows: [string, string][] = [["Name", name], ["Institution name", institution], ["Designation", designation], ["Email", email], ["Mobile number", phone], ["Type of institution", type], ["Area of partnership interest", area], ["Requirement", message || "Not provided"]];

  try {
    await sendEnquiryEmail({
      heading: "New Academic Partnership Enquiry (Vyoma website)",
      subject: `Academic Partnership Enquiry: ${institution} (${type})`,
      rows,
      replyTo: email,
    });
  } catch (err) {
    if (err instanceof MailNotConfiguredError) return bad("Enquiry delivery is not configured.", 503);
    console.error("Academic enquiry email failed:", err instanceof Error ? err.message : "unknown error");
    return bad("Could not deliver the enquiry.", 502);
  }
  return NextResponse.json({ ok: true });
}
