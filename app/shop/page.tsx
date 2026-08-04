import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { getAllProducts } from "@/lib/data/store";
import { Category } from "@/lib/types";
import { ProductGrid } from "@/components/product-card";
import { SortSelect, CategoryFilters } from "@/components/shop-controls";

const PAGE_SIZE = 12;

interface ShopSearchParams {
  category?: string;
  brand?: string;
  q?: string;
  sort?: string;
  page?: string;
}

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse whey protein, creatine, pre-workout, vitamins, and more — genuine supplements delivered across Kenya.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<ShopSearchParams>;
}) {
  const sp = await searchParams;
  const allProducts = await getAllProducts();

  let products = allProducts;
  if (sp.category) products = products.filter((p) => p.category === (sp.category as Category));
  if (sp.brand) products = products.filter((p) => p.brand === sp.brand);
  if (sp.q) {
    const q = sp.q.toLowerCase();
    products = products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }

  switch (sp.sort) {
    case "price-asc":
      products = [...products].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      products = [...products].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      products = [...products].sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      products = [...products].sort((a, b) => (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0));
      break;
    default:
      products = [...products].sort((a, b) => b.reviewCount - a.reviewCount);
  }

  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = products.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const pageLink = (p: number) => {
    const params = new URLSearchParams();
    if (sp.category) params.set("category", sp.category);
    if (sp.brand) params.set("brand", sp.brand);
    if (sp.q) params.set("q", sp.q);
    if (sp.sort) params.set("sort", sp.sort);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return `/shop${qs ? `?${qs}` : ""}`;
  };

  const activeLabel = sp.category ?? "All";

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="hover:text-emerald-600">Home</Link>
        <ChevronRight size={12} />
        <span className="text-neutral-800 dark:text-neutral-200">Shop</span>
        {sp.category && (
          <>
            <ChevronRight size={12} />
            <span className="text-neutral-800 dark:text-neutral-200">{sp.category}</span>
          </>
        )}
      </nav>

      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">
          {sp.q ? `Results for "${sp.q}"` : activeLabel === "All" ? "All products" : activeLabel}
        </h1>
        <SortSelect current={sp.sort ?? "popularity"} />
      </div>
      <p className="mt-1 text-xs text-neutral-500">
        {products.length} product{products.length === 1 ? "" : "s"}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr]">
        <CategoryFilters active={activeLabel} />
        <div>
          <ProductGrid products={paged} cols="grid-cols-2 sm:grid-cols-2 lg:grid-cols-3" />

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
              <Link
                href={pageLink(Math.max(1, currentPage - 1))}
                aria-disabled={currentPage === 1}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border border-black/15 dark:border-white/15 ${
                  currentPage === 1 ? "pointer-events-none opacity-40" : "hover:border-emerald-500"
                }`}
              >
                <ChevronLeft size={15} />
              </Link>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={pageLink(p)}
                  aria-current={p === currentPage ? "page" : undefined}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium ${
                    p === currentPage
                      ? "bg-emerald-600 text-white"
                      : "border border-black/15 hover:border-emerald-500 dark:border-white/15"
                  }`}
                >
                  {p}
                </Link>
              ))}
              <Link
                href={pageLink(Math.min(totalPages, currentPage + 1))}
                aria-disabled={currentPage === totalPages}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border border-black/15 dark:border-white/15 ${
                  currentPage === totalPages ? "pointer-events-none opacity-40" : "hover:border-emerald-500"
                }`}
              >
                <ChevronRight size={15} />
              </Link>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
