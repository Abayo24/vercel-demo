"use client";

import Link from "next/link";
import { Package, Minus, Plus } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useProductCatalog } from "@/lib/hooks/use-product-catalog";
import { formatKES } from "@/lib/utils";
import { ProductImage } from "@/components/product-visuals";
import { Skeleton } from "@/components/ui/skeleton";

export function CartView() {
  const { lines, updateQty, removeItem, isHydrated } = useCart();
  const { byId, loading: catalogLoading } = useProductCatalog();

  if (!isHydrated || catalogLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-6">
        <h1 className="font-display text-2xl font-bold">Your cart</h1>
        <div className="mt-5 flex flex-col gap-3">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      </div>
    );
  }

  const resolvedLines = lines
    .map((line, index) => ({ ...line, index, product: byId(line.productId) }))
    .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product));

  const subtotal = resolvedLines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="font-display text-2xl font-bold">Your cart</h1>

      {resolvedLines.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <Package size={40} className="text-neutral-300" aria-hidden="true" />
          <p className="text-sm text-neutral-500">Your cart is empty.</p>
          <Link href="/shop" className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white">
            Continue shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-5 flex flex-col gap-3">
            {resolvedLines.map((l) => (
              <div key={`${l.productId}-${l.size}-${l.flavor}`} className="flex items-center gap-3 rounded-xl border border-black/10 p-3 dark:border-white/10">
                <ProductImage product={l.product} className="h-16 w-16 shrink-0 rounded-lg" sizes="64px" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{l.product.name}</p>
                  <p className="text-xs text-neutral-500">{l.size} · {l.flavor}</p>
                  <p className="mt-1 font-mono text-sm font-bold">{formatKES(l.product.price)}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center rounded-lg border border-black/15 dark:border-white/15">
                    <button aria-label={`Decrease quantity of ${l.product.name}`} onClick={() => updateQty(l.index, -1)} className="p-1.5">
                      <Minus size={12} />
                    </button>
                    <span className="w-6 text-center text-xs font-semibold" aria-live="polite">{l.qty}</span>
                    <button aria-label={`Increase quantity of ${l.product.name}`} onClick={() => updateQty(l.index, 1)} className="p-1.5">
                      <Plus size={12} />
                    </button>
                  </div>
                  <button onClick={() => removeItem(l.index)} className="text-xs font-medium text-red-600 hover:underline">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl border border-black/10 p-4 dark:border-white/10">
            <span className="text-sm font-medium text-neutral-500">Estimated total</span>
            <span className="font-mono text-lg font-bold">{formatKES(subtotal)}</span>
          </div>

          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
            <Link href="/shop" className="rounded-lg border border-black/15 px-5 py-3 text-center text-sm font-semibold dark:border-white/15">
              Continue shopping
            </Link>
            <Link href="/checkout" className="rounded-lg bg-emerald-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-700">
              Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
