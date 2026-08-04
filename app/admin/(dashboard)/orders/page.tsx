import { getOrders } from "@/lib/data/store";
import { formatKES } from "@/lib/utils";
import { OrderStatusSelect } from "@/components/admin/order-status-select";

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Orders</h1>
      <p className="mt-1 text-sm text-neutral-500">Orders placed through the WhatsApp checkout flow.</p>

      <div className="mt-5 flex flex-col gap-3">
        {orders.length === 0 && (
          <p className="rounded-xl border border-black/10 p-6 text-center text-sm text-neutral-500 dark:border-white/10">
            No orders yet.
          </p>
        )}
        {orders.map((o) => (
          <div key={o.id} className="rounded-xl border border-black/10 p-4 dark:border-white/10">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-semibold">{o.customer.name}</p>
                <p className="text-xs text-neutral-500">{o.customer.phone} {o.customer.email ? `· ${o.customer.email}` : ""}</p>
                <p className="mt-1 text-xs text-neutral-500">
                  {o.delivery.town}, {o.delivery.county} — {o.delivery.address}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold">{formatKES(o.total)}</span>
                <OrderStatusSelect id={o.id} status={o.status} />
              </div>
            </div>
            <div className="mt-3 flex flex-col gap-1 border-t border-black/5 pt-3 text-xs dark:border-white/5">
              {o.lines.map((l, i) => (
                <div key={i} className="flex justify-between opacity-80">
                  <span>{l.name} ({l.size}, {l.flavor}) ×{l.qty}</span>
                  <span className="font-mono">{formatKES(l.price * l.qty)}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-neutral-400">
              {new Date(o.createdAt).toLocaleString("en-KE")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
