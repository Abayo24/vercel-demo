"use client";

import { useEffect, useState } from "react";
import { Product } from "@/lib/types";

let cache: Product[] | null = null;
let inFlight: Promise<Product[]> | null = null;

async function fetchCatalog(): Promise<Product[]> {
  if (cache) return cache;
  if (!inFlight) {
    inFlight = fetch("/api/products", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        cache = data.products as Product[];
        return cache;
      })
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
}

/** Live product catalog for client components that only have productIds (cart, wishlist, recently viewed). */
export function useProductCatalog() {
  const [products, setProducts] = useState<Product[]>(cache ?? []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let active = true;
    if (cache) {
      setProducts(cache);
      setLoading(false);
      return;
    }
    fetchCatalog().then((data) => {
      if (active) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const byId = (id: string) => products.find((p) => p.id === id);

  return { products, byId, loading };
}
