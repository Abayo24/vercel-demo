import Image from "next/image";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/lib/types";

export function ProductImage({
  product,
  className,
  sizes = "(max-width: 640px) 50vw, 25vw",
  priority = false,
}: {
  product: Product;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = product.images[0] ?? "/products/whey.svg";
  return (
    <div className={cn("relative overflow-hidden bg-neutral-900", className)}>
      <Image
        src={src}
        alt={`${product.name} by ${product.brand}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}

export function Stars({ rating, size = 13 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          aria-hidden="true"
          className={i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-neutral-300"}
        />
      ))}
    </div>
  );
}

export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <span className="text-xs font-semibold text-red-600">Out of stock</span>;
  if (stock <= 5) return <span className="text-xs font-semibold text-red-600">Only {stock} left</span>;
  return <span className="text-xs font-medium text-emerald-700">In stock</span>;
}

export function LoadMeter({ value, tone = "emerald" }: { value: number; tone?: "emerald" | "blue" | "red" }) {
  const color = tone === "emerald" ? "bg-emerald-500" : tone === "blue" ? "bg-volt-500" : "bg-red-500";
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15" aria-hidden="true">
      <div className={cn("h-full rounded-full transition-all duration-700", color)} style={{ width: `${value}%` }} />
    </div>
  );
}
