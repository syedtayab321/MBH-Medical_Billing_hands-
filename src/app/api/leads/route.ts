import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rateWindow = 10 * 60 * 1000;
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function clean(value: unknown, max = 500) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function escapeHtml(value: string) {
  const entities: Record<string, string> = {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};
  return value.replace(/[&<>"']/g, char => entities[char] ?? char);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20000) return NextResponse.json({ error: "The form submission is too large." }, { status: 413 });
  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (entry && entry.resetAt > now && entry.count >= 5) {
    return NextResponse.json({ error: "Too many requests. Please try again later or contact us by phone." }, { status: 429 });
  }
  if (!entry || entry.resetAt <= now) rateLimit.set(ip, { count: 1, resetAt: now + rateWindow });
  else entry.count += 1;

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid form submission." }, { status: 400 }); }

  // Honeypot: bots often fill hidden fields; silently accept without sending email.
  if (clean(body.website, 200)) return NextResponse.json({ success: true });
  const firstName = clean(body.firstName, 80);
  const lastName = clean(body.lastName, 80);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 60);
  const organization = clean(body.organization, 160);
  const service = clean(body.service, 120);
  const message = clean(body.message, 1500);
  if (!firstName || !lastName || !emailPattern.test(email) || !phone) {
    return NextResponse.json({ error: "Please provide your first name, last name, a valid work email and phone number." }, { status: 400 });
  }
  if (/\b(date of birth|dob|member id|medical record|diagnosis|ssn|social security)\b/i.test(message)) {
    return NextResponse.json({ error: "Please remove any patient or protected health information before submitting." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  const from = process.env.LEADS_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return NextResponse.json({ error: "The consultation form is not connected yet. Please contact us using the phone or email listed on this website." }, { status: 503 });
  }

  const html = `<h2>New MBH website consultation request</h2><p><b>Name:</b> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Phone:</b> ${escapeHtml(phone)}</p><p><b>Organization:</b> ${escapeHtml(organization || "Not provided")}</p><p><b>Service:</b> ${escapeHtml(service || "Not selected")}</p><p><b>Message:</b><br/>${escapeHtml(message || "No message supplied").replace(/\n/g,"<br/>")}</p><hr/><p>Submitted through the MBH website. Do not reply with or request patient information through this email thread.</p>`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Website consultation request — ${firstName} ${lastName}`, html }),
      cache: "no-store",
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("Lead email provider error:", response.status, detail.slice(0, 500));
      return NextResponse.json({ error: "We could not send your request right now. Please use the phone or email on this website." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead email delivery failed:", error);
    return NextResponse.json({ error: "We could not send your request right now. Please try again later." }, { status: 502 });
  }
}
