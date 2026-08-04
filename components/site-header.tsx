"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, Search, ShoppingCart, Sun, Moon, Dumbbell } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useTheme } from "@/lib/theme-provider";
import { MobileNav } from "@/components/mobile-nav";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2 select-none">
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-500">
        <Dumbbell size={17} className="text-neutral-950" strokeWidth={2.5} />
      </span>
      <span className="font-display text-lg font-bold tracking-tight">NguvuKE</span>
    </span>
  );
}

export function SiteHeader() {
  const { itemCount } = useCart();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-black/10 bg-paper/95 backdrop-blur dark:border-white/10 dark:bg-ink/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open menu"
              className="-ml-1 p-1 md:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
            <Link href="/" aria-label="NguvuKE home">
              <Logo />
            </Link>
          </div>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-emerald-600">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              aria-label="Search products"
              onClick={() => setSearchOpen((s) => !s)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 dark:border-white/15"
            >
              <Search size={16} />
            </button>
            <button
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggle}
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-black/15 dark:border-white/15"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link
              href="/cart"
              aria-label={`Cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white"
            >
              <ShoppingCart size={17} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-volt-600 px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-black/10 px-4 py-3 dark:border-white/10">
            <form onSubmit={submitSearch} className="mx-auto flex max-w-6xl items-center gap-2">
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands, categories…"
                aria-label="Search products"
                className="flex-1 rounded-lg border border-black/15 bg-white px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500 dark:border-white/15 dark:bg-neutral-900"
              />
              <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} links={NAV_LINKS} />
    </>
  );
}
