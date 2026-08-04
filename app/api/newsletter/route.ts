import { NextRequest, NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const { ok } = rateLimit(`newsletter:${ip}`, 5, 10 * 60 * 1000);
  if (!ok) {
    return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }
  if (parsed.data.company) {
    // Honeypot tripped — silently pretend success so bots don't learn.
    return NextResponse.json({ ok: true });
  }

  // In production, forward `parsed.data.email` to your email provider
  // (Mailchimp, Resend audiences, etc.) here.
  console.log("[newsletter] new subscriber:", parsed.data.email);

  return NextResponse.json({ ok: true });
}
