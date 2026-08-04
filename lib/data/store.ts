import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { Product, Order, Category } from "@/lib/types";

/**
 * This module is the ONLY place that touches the data file. Every page,
 * server action, and API route should import from here (or from
 * lib/data/queries.ts, which wraps this for read-only pages) rather than
 * reading lib/data/products.ts or data/store.json directly.
 *
 * To move to a real database (Postgres, Supabase, etc.), you only need to
 * rewrite the functions in this file — nothing else in the app needs to
 * change, since everything else calls these functions rather than touching
 * storage directly.
 *
 * Note: writing to the filesystem only works in a persistent runtime (local
 * dev, a VM, or a container). Serverless platforms like Vercel have a
 * read-only filesystem in production, so admin edits won't persist there
 * until this is swapped for a real database.
 */

const STORE_PATH = path.join(process.cwd(), "data", "store.json");

interface Store {
  products: Product[];
  orders: Order[];
}

async function readStore(): Promise<Store> {
  const raw = await fs.readFile(STORE_PATH, "utf8");
  return JSON.parse(raw) as Store;
}

async function writeStore(store: Store): Promise<void> {
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

/* ----------------------------- Products ----------------------------- */

export async function getAllProducts(): Promise<Product[]> {
  const store = await readStore();
  return store.products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const store = await readStore();
  return store.products.find((p) => p.slug === slug);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const store = await readStore();
  return store.products.find((p) => p.id === id);
}

export async function getProductsByCategory(category: Category): Promise<Product[]> {
  const store = await readStore();
  return store.products.filter((p) => p.category === category);
}

export async function getBestSellers(): Promise<Product[]> {
  const store = await readStore();
  return store.products.filter((p) => p.badge === "Best Seller");
}

export async function getNewArrivals(): Promise<Product[]> {
  const store = await readStore();
  return store.products.filter((p) => p.badge === "New");
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const store = await readStore();
  return store.products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const store = await readStore();
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return store.products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
}

export async function createProduct(product: Product): Promise<void> {
  const store = await readStore();
  store.products.push(product);
  await writeStore(store);
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
  const store = await readStore();
  const idx = store.products.findIndex((p) => p.id === id);
  if (idx === -1) return undefined;
  store.products[idx] = { ...store.products[idx], ...updates };
  await writeStore(store);
  return store.products[idx];
}

export async function deleteProduct(id: string): Promise<boolean> {
  const store = await readStore();
  const before = store.products.length;
  store.products = store.products.filter((p) => p.id !== id);
  await writeStore(store);
  return store.products.length < before;
}

/* ------------------------------ Orders ------------------------------ */

export async function getOrders(): Promise<Order[]> {
  const store = await readStore();
  return [...store.orders].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function createOrder(order: Order): Promise<void> {
  const store = await readStore();
  store.orders.push(order);
  await writeStore(store);
}

export async function updateOrderStatus(id: string, status: Order["status"]): Promise<Order | undefined> {
  const store = await readStore();
  const idx = store.orders.findIndex((o) => o.id === id);
  if (idx === -1) return undefined;
  store.orders[idx] = { ...store.orders[idx], status };
  await writeStore(store);
  return store.orders[idx];
}
