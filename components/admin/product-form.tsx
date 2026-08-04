"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productFormSchema, ProductFormInput } from "@/lib/validations";
import { CATEGORIES } from "@/lib/data/categories";
import { Product } from "@/lib/types";
import { Input, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormInput>({
    resolver: zodResolver(productFormSchema),
    defaultValues: product
      ? {
          name: product.name,
          brand: product.brand,
          category: product.category,
          price: product.price,
          oldPrice: product.oldPrice ?? undefined,
          stock: product.stock,
          flavors: product.flavors.join(", "),
          sizes: product.sizes.join(", "),
          badge: product.badge ?? "",
          benefits: product.benefits,
          ingredients: product.ingredients,
          nutrition: product.nutrition,
          usage: product.usage,
          warnings: product.warnings,
        }
      : { category: CATEGORIES[0], badge: "" },
  });

  const onSubmit = async (data: ProductFormInput) => {
    setError(null);
    try {
      const url = product ? `/api/products/${product.id}` : "/api/products";
      const method = product ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error || "Something went wrong.");
        return;
      }
      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Network error. Try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Product name</Label>
          <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="brand">Brand</Label>
          <Input id="brand" aria-invalid={!!errors.brand} {...register("brand")} />
          <FieldError message={errors.brand?.message} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="category">Category</Label>
          <Select id="category" aria-invalid={!!errors.category} {...register("category")}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="badge">Badge</Label>
          <Select id="badge" {...register("badge")}>
            <option value="">None</option>
            <option value="Best Seller">Best Seller</option>
            <option value="New">New</option>
            <option value="Low Stock">Low Stock</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="stock">Stock</Label>
          <Input id="stock" type="number" min={0} aria-invalid={!!errors.stock} {...register("stock")} />
          <FieldError message={errors.stock?.message} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="price">Price (KES)</Label>
          <Input id="price" type="number" min={0} aria-invalid={!!errors.price} {...register("price")} />
          <FieldError message={errors.price?.message} />
        </div>
        <div>
          <Label htmlFor="oldPrice">Old price (optional, for discount badge)</Label>
          <Input id="oldPrice" type="number" min={0} {...register("oldPrice")} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="flavors">Flavors (comma separated)</Label>
          <Input id="flavors" placeholder="Vanilla, Chocolate" aria-invalid={!!errors.flavors} {...register("flavors")} />
          <FieldError message={errors.flavors?.message} />
        </div>
        <div>
          <Label htmlFor="sizes">Sizes (comma separated)</Label>
          <Input id="sizes" placeholder="1kg, 2.2kg" aria-invalid={!!errors.sizes} {...register("sizes")} />
          <FieldError message={errors.sizes?.message} />
        </div>
      </div>

      <div>
        <Label htmlFor="benefits">Benefits</Label>
        <Textarea id="benefits" rows={2} aria-invalid={!!errors.benefits} {...register("benefits")} />
        <FieldError message={errors.benefits?.message} />
      </div>
      <div>
        <Label htmlFor="ingredients">Ingredients</Label>
        <Textarea id="ingredients" rows={2} aria-invalid={!!errors.ingredients} {...register("ingredients")} />
        <FieldError message={errors.ingredients?.message} />
      </div>
      <div>
        <Label htmlFor="nutrition">Nutrition facts</Label>
        <Textarea id="nutrition" rows={2} aria-invalid={!!errors.nutrition} {...register("nutrition")} />
        <FieldError message={errors.nutrition?.message} />
      </div>
      <div>
        <Label htmlFor="usage">Recommended usage</Label>
        <Textarea id="usage" rows={2} aria-invalid={!!errors.usage} {...register("usage")} />
        <FieldError message={errors.usage?.message} />
      </div>
      <div>
        <Label htmlFor="warnings">Warnings</Label>
        <Textarea id="warnings" rows={2} aria-invalid={!!errors.warnings} {...register("warnings")} />
        <FieldError message={errors.warnings?.message} />
      </div>

      {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 sm:w-fit sm:px-8"
      >
        {isSubmitting ? "Saving…" : product ? "Save changes" : "Create product"}
      </button>
    </form>
  );
}
