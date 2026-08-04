import { NextRequest, NextResponse } from "next/server";
import { updateOrderStatus } from "@/lib/data/store";
import { verifyAdminSession, ADMIN_COOKIE_NAME } from "@/lib/auth";
import { Order } from "@/lib/types";

const VALID_STATUSES: Order["status"][] = ["pending", "confirmed", "delivered", "cancelled"];

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = token ? await verifyAdminSession(token) : null;
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || !VALID_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = await updateOrderStatus(id, body.status);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true, order: updated });
}
