"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { CATEGORIES } from "@/lib/data/categories";
import { Logo } from "@/components/site-header";

export function MobileNav({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button aria-label="Close menu" className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-72 overflow-y-auto bg-paper p-5 dark:bg-ink">
        <div className="flex items-center justify-between">
          <Logo />
          <button aria-label="Close menu" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <nav className="mt-8 flex flex-col gap-1 text-base font-medium">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={onClose}
              className="rounded-lg px-3 py-3 hover:bg-emerald-500/10 hover:text-emerald-700"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 border-t border-black/10 pt-4 text-xs uppercase tracking-wide text-neutral-500 dark:border-white/10">
          Categories
        </div>
        <div className="mt-2 flex flex-col">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/shop?category=${encodeURIComponent(c)}`}
              onClick={onClose}
              className="px-3 py-2 text-sm hover:text-emerald-600"
            >
              {c}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
