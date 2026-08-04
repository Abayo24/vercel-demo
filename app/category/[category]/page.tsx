import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProductsByCategory } from "@/lib/data/store";
import { CATEGORIES } from "@/lib/data/categories";
import { slugify } from "@/lib/utils";
import { Category } from "@/lib/types";
import { ProductGrid } from "@/components/product-card";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nguvuke.co.ke";

function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => slugify(c) === slug);
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: slugify(c) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = findCategory(slug);
  if (!category) return {};
  return {
    title: category,
    description: `Shop genuine ${category.toLowerCase()} supplements in Kenya. KES pricing, delivery countrywide, orders confirmed on WhatsApp.`,
    alternates: { canonical: `/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = findCategory(slug);
  if (!category) notFound();

  const products = await getProductsByCategory(category);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop` },
      { "@type": "ListItem", position: 3, name: category, item: `${SITE_URL}/category/${slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="hover:text-emerald-600">Home</Link>
        <ChevronRight size={12} />
        <Link href="/shop" className="hover:text-emerald-600">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-neutral-800 dark:text-neutral-200">{category}</span>
      </nav>
      <h1 className="font-display text-2xl font-bold">{category}</h1>
      <p className="mt-1 text-xs text-neutral-500">
        {products.length} product{products.length === 1 ? "" : "s"}
      </p>
      <div className="mt-5">
        <ProductGrid products={products} cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" />
      </div>
    </div>
  );
}
