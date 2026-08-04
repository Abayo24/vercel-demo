import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getAllProducts, createProduct } from "@/lib/data/store";
import { verifyAdminSession, ADMIN_COOKIE_NAME } from "@/lib/auth";
import { productFormSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { Product } from "@/lib/types";

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json(
    { products },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = token ? await verifyAdminSession(token) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = productFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid product data.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const product: Product = {
    id: randomUUID(),
    slug: `${slugify(d.name)}-${Math.random().toString(36).slice(2, 6)}`,
    name: d.name,
    brand: d.brand,
    category: d.category as Product["category"],
    price: d.price,
    oldPrice: d.oldPrice ?? null,
    rating: 0,
    reviewCount: 0,
    stock: d.stock,
    flavors: d.flavors.split(",").map((f) => f.trim()).filter(Boolean),
    sizes: d.sizes.split(",").map((s) => s.trim()).filter(Boolean),
    proteinPerServing: null,
    badge: (d.badge as Product["badge"]) || null,
    images: ["/products/whey.svg"],
    benefits: d.benefits,
    ingredients: d.ingredients,
    nutrition: d.nutrition,
    usage: d.usage,
    warnings: d.warnings,
    reviews: [],
  };

  await createProduct(product);
  return NextResponse.json({ ok: true, product });
}
