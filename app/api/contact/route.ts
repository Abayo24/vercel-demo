import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const { ok } = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!ok) {
    return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  // In production, forward this to email (Resend/SES) or save to your CRM.
  console.log("[contact] new message:", parsed.data);

  return NextResponse.json({ ok: true });
}
