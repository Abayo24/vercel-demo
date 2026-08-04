"use client";

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { CartLine, Product } from "@/lib/types";

const STORAGE_KEY = "nguvuke_cart_v1";

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  addItem: (product: Product, opts?: { size?: string; flavor?: string; qty?: number }) => void;
  updateQty: (index: number, delta: number) => void;
  removeItem: (index: number) => void;
  clear: () => void;
  isHydrated: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage once on mount (client only).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // Ignore corrupt storage; start with an empty cart.
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist on every change, after initial hydration.
  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, isHydrated]);

  const addItem = useCallback<CartContextValue["addItem"]>((product, opts = {}) => {
    const size = opts.size ?? product.sizes[0];
    const flavor = opts.flavor ?? product.flavors[0];
    const qty = opts.qty ?? 1;
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.productId === product.id && l.size === size && l.flavor === flavor);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { productId: product.id, size, flavor, qty }];
    });
  }, []);

  const updateQty = useCallback((index: number, delta: number) => {
    setLines((prev) => {
      const next = [...prev];
      if (!next[index]) return prev;
      next[index] = { ...next[index], qty: Math.max(1, next[index].qty + delta) };
      return next;
    });
  }, []);

  const removeItem = useCallback((index: number) => {
    setLines((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const itemCount = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);

  const value = useMemo(
    () => ({ lines, itemCount, addItem, updateQty, removeItem, clear, isHydrated }),
    [lines, itemCount, addItem, updateQty, removeItem, clear, isHydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
