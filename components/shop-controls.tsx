"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/data/categories";

export function SortSelect({ current }: { current: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const onChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "popularity") params.delete("sort");
    else params.set("sort", value);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <select
      value={current}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Sort products"
      className="rounded-lg border border-black/15 bg-white px-3 py-2 text-xs font-medium dark:border-white/15 dark:bg-neutral-900"
    >
      <option value="popularity">Popularity</option>
      <option value="newest">Newest</option>
      <option value="price-asc">Price: low to high</option>
      <option value="price-desc">Price: high to low</option>
      <option value="rating">Top rated</option>
    </select>
  );
}

export function CategoryFilters({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const searchParams = useSearchParams();

  const linkFor = (category: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) params.set("category", category);
    else params.delete("category");
    params.delete("page");
    return `/shop?${params.toString()}`;
  };

  return (
    <aside>
      <button
        onClick={() => setOpen((o) => !o)}
        className="mb-2 flex w-full items-center justify-between rounded-lg border border-black/15 px-3 py-2 text-xs font-medium md:hidden dark:border-white/15"
        aria-expanded={open}
      >
        Categories <ChevronDown size={13} className={open ? "rotate-180" : ""} />
      </button>
      <div className={`${open ? "block" : "hidden"} md:block`}>
        <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Categories</div>
        <div className="mt-2 flex flex-col gap-0.5">
          <Link
            href={linkFor(null)}
            className={`rounded-md px-2.5 py-1.5 text-sm ${
              active === "All" ? "bg-emerald-500/10 font-semibold text-emerald-700" : "hover:bg-black/5 dark:hover:bg-white/5"
            }`}
          >
            All products
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={linkFor(c)}
              className={`rounded-md px-2.5 py-1.5 text-sm ${
                active === c ? "bg-emerald-500/10 font-semibold text-emerald-700" : "hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              {c}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
