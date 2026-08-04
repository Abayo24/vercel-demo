import Link from "next/link";
import { getAllProducts, getOrders } from "@/lib/data/store";
import { formatKES } from "@/lib/utils";

export default async function AdminOverviewPage() {
  const [products, orders] = await Promise.all([getAllProducts(), getOrders()]);

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const revenue = orders.filter((o) => o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0);
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 5);

  const stats = [
    { label: "Total products", value: products.length },
    { label: "Total orders", value: orders.length },
    { label: "Pending orders", value: pendingOrders.length },
    { label: "Revenue (confirmed+)", value: formatKES(revenue) },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Overview</h1>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-black/10 p-4 dark:border-white/10">
            <p className="text-xs text-neutral-500">{s.label}</p>
            <p className="mt-1 font-mono text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      {lowStock.length > 0 && (
        <div className="mt-6 rounded-xl border border-amber-400/40 bg-amber-400/5 p-4">
          <p className="text-sm font-semibold text-amber-700">Low stock alert</p>
          <p className="mt-1 text-xs text-amber-700/80">
            {lowStock.map((p) => p.name).join(", ")} {lowStock.length === 1 ? "is" : "are"} running low.
          </p>
        </div>
      )}

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold">Recent orders</h2>
          <Link href="/admin/orders" className="text-xs font-medium text-emerald-600 hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-3 overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-black/5 text-xs uppercase text-neutral-500 dark:bg-white/5">
              <tr>
                <th className="px-4 py-2.5">Customer</th>
                <th className="px-4 py-2.5">County</th>
                <th className="px-4 py-2.5">Total</th>
                <th className="px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id} className="border-t border-black/5 dark:border-white/5">
                  <td className="px-4 py-2.5">{o.customer.name}</td>
                  <td className="px-4 py-2.5">{o.delivery.county}</td>
                  <td className="px-4 py-2.5 font-mono">{formatKES(o.total)}</td>
                  <td className="px-4 py-2.5 capitalize">{o.status}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-neutral-500">
                    No orders yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
