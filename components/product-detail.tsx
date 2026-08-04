"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, MessageCircle, Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { formatKES } from "@/lib/utils";
import { ProductImage, Stars, StockBadge } from "@/components/product-visuals";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useRecentlyViewed } from "@/lib/hooks/use-recently-viewed";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2547XXXXXXXX";

type Tab = "benefits" | "ingredients" | "nutrition" | "usage" | "warnings";

export function ProductDetailClient({ product: p }: { product: Product }) {
  const [size, setSize] = useState(p.sizes[0]);
  const [flavor, setFlavor] = useState(p.flavors[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<Tab>("benefits");
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { record } = useRecentlyViewed();
  const wished = has(p.id);

  useEffect(() => {
    record(p.id);
  }, [p.id, record]);

  const tabs: Record<Tab, string> = {
    benefits: p.benefits,
    ingredients: p.ingredients,
    nutrition: p.nutrition,
    usage: p.usage,
    warnings: p.warnings,
  };

  const handleAdd = () => {
    addItem(p, { size, flavor, qty });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/shop" className="mb-4 flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-emerald-600">
        <ArrowLeft size={14} /> Back to shop
      </Link>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <ProductImage product={p} className="h-72 w-full rounded-2xl sm:h-96" priority sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-wide text-neutral-500">{p.brand}</span>
          <h1 className="mt-1 font-display text-2xl font-bold">{p.name}</h1>
          <div className="mt-2 flex items-center gap-2">
            <Stars rating={p.rating} size={15} />
            <span className="text-xs text-neutral-500">
              {p.rating} ({p.reviewCount} reviews)
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold">{formatKES(p.price)}</span>
            {p.oldPrice && <span className="text-sm text-neutral-400 line-through">{formatKES(p.oldPrice)}</span>}
          </div>
          <div className="mt-1">
            <StockBadge stock={p.stock} />
          </div>

          <div className="mt-5">
            <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Flavor</span>
            <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label="Choose flavor">
              {p.flavors.map((f) => (
                <button
                  key={f}
                  onClick={() => setFlavor(f)}
                  aria-pressed={flavor === f}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    flavor === f ? "border-emerald-600 bg-emerald-600 text-white" : "border-black/15 dark:border-white/15"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Size</span>
            <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label="Choose size">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    size === s ? "border-emerald-600 bg-emerald-600 text-white" : "border-black/15 dark:border-white/15"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex items-center rounded-lg border border-black/15 dark:border-white/15">
              <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2.5">
                <Minus size={14} />
              </button>
              <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{qty}</span>
              <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="p-2.5">
                <Plus size={14} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={p.stock <= 0}
              className="flex-1 rounded-lg bg-ink py-3 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-40"
            >
              {justAdded ? "Added ✓" : "Add to cart"}
            </button>
            <button
              onClick={() => toggle(p.id)}
              aria-pressed={wished}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              className="rounded-lg border border-black/15 p-3 dark:border-white/15"
            >
              <Heart size={16} className={wished ? "fill-red-600 text-red-600" : ""} />
            </button>
          </div>
          <a
            href={buildWhatsAppUrl(WHATSAPP_NUMBER, `Hi, I'd like to order ${qty} × ${p.name} (${size}, ${flavor}).`)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-emerald-600 py-3 text-sm font-semibold text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950"
          >
            <MessageCircle size={16} /> Buy on WhatsApp
          </a>

          <div className="mt-8">
            <div className="flex gap-4 overflow-x-auto border-b border-black/10 text-xs font-semibold uppercase tracking-wide dark:border-white/10">
              {(Object.keys(tabs) as Tab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  aria-current={tab === t}
                  className={`shrink-0 pb-2 capitalize ${
                    tab === t ? "border-b-2 border-emerald-600 text-emerald-600" : "text-neutral-500"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed opacity-80">{tabs[tab]}</p>
          </div>

          {p.reviews.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-sm font-bold">Customer reviews</h2>
              <div className="mt-3 flex flex-col gap-3">
                {p.reviews.map((r, i) => (
                  <div key={i} className="rounded-lg border border-black/10 p-3 dark:border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{r.name} · {r.county}</span>
                      <Stars rating={r.rating} size={11} />
                    </div>
                    <p className="mt-1.5 text-xs text-neutral-500">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
