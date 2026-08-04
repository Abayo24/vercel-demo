import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { getAllProducts } from "@/lib/data/store";
import { formatKES } from "@/lib/utils";
import { DeleteProductButton } from "@/components/admin/delete-product-button";

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Products</h1>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={15} /> New product
        </Link>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/5 text-xs uppercase text-neutral-500 dark:bg-white/5">
            <tr>
              <th className="px-4 py-2.5">Name</th>
              <th className="px-4 py-2.5">Category</th>
              <th className="px-4 py-2.5">Price</th>
              <th className="px-4 py-2.5">Stock</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-black/5 dark:border-white/5">
                <td className="px-4 py-2.5">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-neutral-500">{p.brand}</p>
                </td>
                <td className="px-4 py-2.5">{p.category}</td>
                <td className="px-4 py-2.5 font-mono">{formatKES(p.price)}</td>
                <td className="px-4 py-2.5">
                  <span className={p.stock <= 5 ? "font-semibold text-red-600" : ""}>{p.stock}</span>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/admin/products/${p.id}`}
                      aria-label={`Edit ${p.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/15 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
                    >
                      <Pencil size={14} />
                    </Link>
                    <DeleteProductButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
