"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onDelete = async () => {
    if (!window.confirm(`Delete "${name}"? This can't be undone.`)) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={onDelete}
      disabled={loading}
      aria-label={`Delete ${name}`}
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/15 text-red-600 hover:bg-red-500/10 disabled:opacity-50 dark:border-white/15"
    >
      <Trash2 size={14} />
    </button>
  );
}
