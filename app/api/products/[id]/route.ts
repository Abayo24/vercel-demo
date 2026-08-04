import { NextRequest, NextResponse } from "next/server";
import { getProductById, updateProduct, deleteProduct } from "@/lib/data/store";
import { verifyAdminSession, ADMIN_COOKIE_NAME } from "@/lib/auth";
import { productFormSchema } from "@/lib/validations";
import { Product } from "@/lib/types";

async function requireAdmin(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return token ? verifyAdminSession(token) : null;
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = productFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid product data.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const updates: Partial<Product> = {
    name: d.name,
    brand: d.brand,
    category: d.category as Product["category"],
    price: d.price,
    oldPrice: d.oldPrice ?? null,
    stock: d.stock,
    flavors: d.flavors.split(",").map((f) => f.trim()).filter(Boolean),
    sizes: d.sizes.split(",").map((s) => s.trim()).filter(Boolean),
    badge: (d.badge as Product["badge"]) || null,
    benefits: d.benefits,
    ingredients: d.ingredients,
    nutrition: d.nutrition,
    usage: d.usage,
    warnings: d.warnings,
  };

  const updated = await updateProduct(id, updates);
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true, product: updated });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const ok = await deleteProduct(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
