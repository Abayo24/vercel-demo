"use client";

import Link from "next/link";
import { MessageCircle, Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { formatKES, cn } from "@/lib/utils";
import { ProductImage, Stars, StockBadge } from "@/components/product-visuals";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { buildProductInquiryUrl } from "@/lib/whatsapp";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2547XXXXXXXX";

export function ProductGrid({
  products,
  cols = "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4",
}: {
  products: Product[];
  cols?: string;
}) {
  if (products.length === 0) {
    return <p className="text-sm text-neutral-500">No products found.</p>;
  }
  return (
    <div className={cn("grid gap-3 sm:gap-4", cols)}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export function ProductCard({ product: p }: { product: Product }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const discount = p.oldPrice ? Math.round(100 - (p.price / p.oldPrice) * 100) : null;
  const wished = has(p.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
      <div className="relative">
        <Link href={`/product/${p.slug}`} className="block">
          <ProductImage product={p} className="h-32 w-full sm:h-36" />
        </Link>
        {p.badge && (
          <span
            className={cn(
              "absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold text-white",
              p.badge === "Low Stock" ? "bg-red-600" : p.badge === "New" ? "bg-volt-600" : "bg-emerald-600"
            )}
          >
            {p.badge}
          </span>
        )}
        {discount && (
          <span className="absolute right-2 top-2 rounded-full bg-ink px-2 py-0.5 text-[10px] font-bold text-white">
            -{discount}%
          </span>
        )}
        <button
          onClick={() => toggle(p.id)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
          className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow-sm hover:text-red-600"
        >
          <Heart size={14} className={wished ? "fill-red-600 text-red-600" : ""} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <span className="font-mono text-[10px] uppercase tracking-wide text-neutral-500">{p.brand}</span>
        <Link href={`/product/${p.slug}`} className="text-sm font-semibold leading-snug hover:text-emerald-600">
          {p.name}
        </Link>
        <Stars rating={p.rating} />
        <span className="text-[11px] text-neutral-500">
          {p.reviewCount} reviews · {p.flavors[0]}
        </span>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="font-mono text-sm font-bold">{formatKES(p.price)}</span>
          {p.oldPrice && <span className="text-xs text-neutral-400 line-through">{formatKES(p.oldPrice)}</span>}
        </div>
        <StockBadge stock={p.stock} />
        <div className="mt-2 flex gap-1.5">
          <button
            onClick={() => addItem(p)}
            disabled={p.stock <= 0}
            className="flex-1 rounded-lg bg-ink py-2 text-xs font-semibold text-white hover:bg-neutral-800 disabled:opacity-40"
          >
            Add to cart
          </button>
          <a
            href={buildProductInquiryUrl(WHATSAPP_NUMBER, p)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Buy ${p.name} on WhatsApp`}
            className="flex items-center justify-center rounded-lg border border-emerald-600 px-2.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950"
          >
            <MessageCircle size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
