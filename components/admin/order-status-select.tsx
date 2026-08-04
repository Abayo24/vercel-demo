"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Order } from "@/lib/types";

const STATUSES: Order["status"][] = ["pending", "confirmed", "delivered", "cancelled"];

export function OrderStatusSelect({ id, status }: { id: string; status: Order["status"] }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onChange = async (next: Order["status"]) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (res.ok) router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <select
      value={status}
      disabled={loading}
      onChange={(e) => onChange(e.target.value as Order["status"])}
      aria-label="Order status"
      className="rounded-lg border border-black/15 bg-white px-2 py-1.5 text-xs font-medium capitalize dark:border-white/15 dark:bg-neutral-900"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
}
