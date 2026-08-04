"use client";

import { useRecentlyViewed } from "@/lib/hooks/use-recently-viewed";
import { useProductCatalog } from "@/lib/hooks/use-product-catalog";
import { ProductGrid } from "@/components/product-card";
import { Section } from "@/components/section";

export function RecentlyViewedSection({ excludeId }: { excludeId?: string }) {
  const { ids } = useRecentlyViewed();
  const { products } = useProductCatalog();

  const items = ids
    .filter((id) => id !== excludeId)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <Section title="Recently viewed">
      <ProductGrid products={items} />
    </Section>
  );
}
