"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useProductCatalog } from "@/lib/hooks/use-product-catalog";
import { formatKES } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";

export function StickyCartBar() {
  const { lines, itemCount, isHydrated } = useCart();
  const { byId } = useProductCatalog();

  if (!isHydrated || itemCount === 0) return null;

  const subtotal = lines.reduce((sum, l) => {
    const product = byId(l.productId);
    return sum + (product ? product.price * l.qty : 0);
  }, 0);

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 p-3 backdrop-blur dark:border-white/10 dark:bg-ink/95 md:hidden">
      <Link
        href="/cart"
        className="flex items-center justify-between rounded-xl bg-emerald-600 px-4 py-3 text-white"
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <ShoppingCart size={16} /> {itemCount} item{itemCount === 1 ? "" : "s"}
        </span>
        <span className="font-mono text-sm font-bold">{formatKES(subtotal)}</span>
      </Link>
    </div>
  );
}
