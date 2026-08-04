"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Package, ShoppingBag, LogOut, Dumbbell, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-black/10 p-4 dark:border-white/10 md:w-56 md:border-b-0 md:border-r md:p-5">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-500">
          <Dumbbell size={17} className="text-neutral-950" />
        </span>
        <span className="font-display text-base font-bold">NguvuKE</span>
      </div>
      <nav className="mt-6 flex flex-row gap-1 overflow-x-auto md:mt-8 md:flex-col md:overflow-visible">
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium",
                active ? "bg-emerald-500/10 text-emerald-700" : "hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              <Icon size={16} /> {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto hidden flex-col gap-1 pt-8 md:flex">
        <Link href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5">
          <ExternalLink size={16} /> View site
        </Link>
        <button onClick={logout} className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-500/10">
          <LogOut size={16} /> Log out
        </button>
      </div>
    </aside>
  );
}
