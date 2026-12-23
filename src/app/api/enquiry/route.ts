import { getSite } from "@/lib/liveSite";
import { enquiryToText, validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * Receives enquiry-form submissions and emails them to the business.
 *
 * Configure ONE of these in Vercel → Project → Settings → Environment Variables:
 *   RESEND_API_KEY        (https://resend.com)  + optional ENQUIRY_FROM_EMAIL, ENQUIRY_TO_EMAIL
 *   WEB3FORMS_ACCESS_KEY  (https://web3forms.com — free, no domain setup needed)
 * Without either, the form still works through WhatsApp; email is skipped.
 */

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Partial<Enquiry>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (body.company) return Response.json({ ok: true, emailed: false });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many enquiries. Please call or WhatsApp us." }, { status: 429 });
  }

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const enquiry: Enquiry = {
    name: String(body.name).slice(0, 120),
    phone: String(body.phone).slice(0, 30),
    email: body.email ? String(body.email).slice(0, 160) : undefined,
    eventType: String(body.eventType).slice(0, 80),
    eventDate: body.eventDate ? String(body.eventDate).slice(0, 20) : undefined,
    guests: String(body.guests).slice(0, 10),
    food: String(body.food ?? "").slice(0, 60),
    service: String(body.service ?? "").slice(0, 60),
    location: String(body.location).slice(0, 160),
    message: body.message ? String(body.message).slice(0, 2000) : undefined,
    dishes: Array.isArray(body.dishes) ? body.dishes.slice(0, 80).map((d) => String(d).slice(0, 100)) : undefined,
  };

  const subject = `New enquiry: ${enquiry.eventType} · ${enquiry.guests} guests · ${enquiry.name}`;
  const text = enquiryToText(enquiry);
  const to = process.env.ENQUIRY_TO_EMAIL ?? (await getSite()).business.email;

  try {
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL ?? "ARK Caterers Website <onboarding@resend.dev>",
          to: [to],
          reply_to: enquiry.email || undefined,
          subject,
          text,
          html: `<div style="font-family:Arial,sans-serif;color:#261E1D"><h2 style="color:#4A121C">${esc(subject)}</h2><pre style="font-family:inherit;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(text)}</pre></div>`,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return Response.json({ ok: true, emailed: true });
    }

    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: "ARK Caterers Website",
          replyto: enquiry.email,
          message: text,
        }),
      });
      if (!res.ok) throw new Error(`Web3Forms ${res.status}`);
      return Response.json({ ok: true, emailed: true });
    }
  } catch (err) {
    console.error("Enquiry email failed", err);
    return Response.json({ ok: true, emailed: false });
  }

  return Response.json({ ok: true, emailed: false });
}
