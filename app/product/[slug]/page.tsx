import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/data/store";
import { formatKES } from "@/lib/utils";
import { ProductDetailClient } from "@/components/product-detail";
import { ProductGrid } from "@/components/product-card";
import { RecentlyViewedSection } from "@/components/recently-viewed-section";
import { Section } from "@/components/section";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nguvuke.co.ke";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const title = `${product.name} — ${product.brand}`;
  const description = `${product.name} by ${product.brand}, ${formatKES(product.price)}. ${product.benefits.slice(0, 120)}`;

  return {
    title,
    description,
    alternates: { canonical: `/product/${slug}` },
    openGraph: { title, description, images: [{ url: product.images[0] }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: product.brand },
    description: product.benefits,
    image: `${SITE_URL}${product.images[0]}`,
    sku: product.id,
    aggregateRating: product.reviewCount
      ? { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount }
      : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "KES",
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/product/${product.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop` },
      { "@type": "ListItem", position: 3, name: product.category, item: `${SITE_URL}/category/${product.category}` },
      { "@type": "ListItem", position: 4, name: product.name, item: `${SITE_URL}/product/${product.slug}` },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <ProductDetailClient product={product} />

      {related.length > 0 && (
        <Section title="Related products">
          <ProductGrid products={related} />
        </Section>
      )}

      {/* Frequently bought together — shown as a simple curated pair for now */}
      {related.length > 0 && (
        <Section title="Frequently bought together" subtitle="Popular with this product">
          <ProductGrid products={related.slice(0, 2)} cols="grid-cols-2 sm:grid-cols-2" />
        </Section>
      )}

      <RecentlyViewedSection excludeId={product.id} />
    </div>
  );
}
