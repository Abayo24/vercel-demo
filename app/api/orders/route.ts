import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { checkoutSchema } from "@/lib/validations";
import { createOrder, getOrders, getProductById } from "@/lib/data/store";
import { verifyAdminSession, ADMIN_COOKIE_NAME } from "@/lib/auth";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { Order } from "@/lib/types";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const { ok } = rateLimit(`order:${ip}`, 10, 10 * 60 * 1000);
  if (!ok) {
    return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  if (!body || !Array.isArray(body.lines) || body.lines.length === 0) {
    return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body.form);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid checkout details.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  if (parsed.data.company) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  const lines: Order["lines"] = [];
  let total = 0;
  for (const raw of body.lines) {
    const product = await getProductById(raw.productId);
    if (!product) continue;
    lines.push({
      productId: product.id,
      name: product.name,
      size: raw.size,
      flavor: raw.flavor,
      qty: raw.qty,
      price: product.price,
    });
    total += product.price * raw.qty;
  }

  if (lines.length === 0) {
    return NextResponse.json({ error: "No valid products in cart." }, { status: 400 });
  }

  const order: Order = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    customer: { name: parsed.data.name, phone: parsed.data.phone, email: parsed.data.email || undefined },
    delivery: {
      county: parsed.data.county,
      town: parsed.data.town,
      address: parsed.data.address,
      notes: parsed.data.notes || undefined,
    },
    lines,
    total,
    status: "pending",
    source: "whatsapp",
  };

  await createOrder(order);

  return NextResponse.json({ ok: true, orderId: order.id });
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = token ? await verifyAdminSession(token) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = await getOrders();
  return NextResponse.json({ orders });
}
