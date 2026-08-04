"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, MessageCircle, Truck } from "lucide-react";
import { checkoutSchema, CheckoutInput } from "@/lib/validations";
import { useCart } from "@/lib/cart-context";
import { useProductCatalog } from "@/lib/hooks/use-product-catalog";
import { KENYAN_COUNTIES, deliveryEstimate, formatKES, toInternationalPhone } from "@/lib/utils";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Input, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { Skeleton } from "@/components/ui/skeleton";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2547XXXXXXXX";

export function CheckoutView() {
  const { lines, isHydrated, clear } = useCart();
  const { byId, loading: catalogLoading } = useProductCatalog();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", phone: "", email: "", county: "", town: "", address: "", notes: "", company: "" },
  });

  const selectedCounty = watch("county");

  if (!isHydrated || catalogLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-6">
        <Skeleton className="h-8 w-48" />
        <div className="mt-6 flex flex-col gap-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-11 w-full" />)}
        </div>
      </div>
    );
  }

  const resolvedLines = lines
    .map((line, index) => ({ ...line, index, product: byId(line.productId) }))
    .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product));

  if (resolvedLines.length === 0 && !done) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-sm text-neutral-500">Your cart is empty — add something before checking out.</p>
        <Link href="/shop" className="mt-4 inline-block rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white">
          Go to shop
        </Link>
      </div>
    );
  }

  const subtotal = resolvedLines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  const onSubmit = async (data: CheckoutInput) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form: data,
          lines: resolvedLines.map((l) => ({ productId: l.productId, size: l.size, flavor: l.flavor, qty: l.qty })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json.error || "Something went wrong. Please try again.");
        return;
      }

      const message = buildOrderMessage(
        { ...data, phone: toInternationalPhone(data.phone) },
        resolvedLines,
        subtotal
      );
      const url = buildWhatsAppUrl(WHATSAPP_NUMBER, message);
      window.open(url, "_blank");
      setDone(true);
      clear();
    } catch {
      setSubmitError("Network error — check your connection and try again.");
    }
  };

  if (done) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
          <MessageCircle size={26} />
        </div>
        <h1 className="mt-4 font-display text-xl font-bold">WhatsApp opened with your order</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Send the pre-filled message to confirm. Our team will reply with stock confirmation and M-Pesa payment details.
        </p>
        <button
          onClick={() => router.push("/")}
          className="mt-6 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          Back to home
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <Link href="/cart" className="mb-4 flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-emerald-600">
        <ArrowLeft size={14} /> Back to cart
      </Link>
      <h1 className="font-display text-2xl font-bold">Checkout</h1>
      <p className="mt-1 text-sm text-neutral-500">
        We don&apos;t take card payments here — confirm your order below and we&apos;ll finalize payment (usually M-Pesa) with you on WhatsApp.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
        {/* Honeypot */}
        <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("company")} />

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-1 text-xs font-semibold uppercase tracking-wide text-neutral-500">Customer details</legend>
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
            <FieldError message={errors.name?.message} />
          </div>
          <div>
            <Label htmlFor="phone">Phone number</Label>
            <Input id="phone" placeholder="07XXXXXXXX" aria-invalid={!!errors.phone} {...register("phone")} />
            <FieldError message={errors.phone?.message} />
          </div>
          <div>
            <Label htmlFor="email">Email (optional)</Label>
            <Input id="email" type="email" aria-invalid={!!errors.email} {...register("email")} />
            <FieldError message={errors.email?.message} />
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-1 text-xs font-semibold uppercase tracking-wide text-neutral-500">Delivery</legend>
          <div>
            <Label htmlFor="county">County</Label>
            <Select id="county" aria-invalid={!!errors.county} {...register("county")}>
              <option value="">Select county</option>
              {KENYAN_COUNTIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Select>
            <FieldError message={errors.county?.message} />
            {selectedCounty && (
              <p className="mt-1 flex items-center gap-1 text-xs text-emerald-600">
                <Truck size={12} /> Estimated delivery: {deliveryEstimate(selectedCounty)}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="town">Town</Label>
            <Input id="town" aria-invalid={!!errors.town} {...register("town")} />
            <FieldError message={errors.town?.message} />
          </div>
          <div>
            <Label htmlFor="address">Delivery address</Label>
            <Input id="address" placeholder="Estate, building, house/office no." aria-invalid={!!errors.address} {...register("address")} />
            <FieldError message={errors.address?.message} />
          </div>
          <div>
            <Label htmlFor="notes">Delivery notes (optional)</Label>
            <Textarea id="notes" rows={2} {...register("notes")} />
          </div>
        </fieldset>

        <div className="rounded-xl border border-black/10 p-4 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Order summary</p>
          <div className="mt-2 flex flex-col gap-1">
            {resolvedLines.map((l) => (
              <div key={`${l.productId}-${l.size}-${l.flavor}`} className="flex justify-between text-sm">
                <span className="opacity-70">{l.product.name} ×{l.qty}</span>
                <span className="font-mono">{formatKES(l.product.price * l.qty)}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between border-t border-black/10 pt-2 text-sm font-bold dark:border-white/10">
            <span>Total</span>
            <span className="font-mono">{formatKES(subtotal)}</span>
          </div>
        </div>

        {submitError && (
          <p role="alert" className="text-sm font-medium text-red-600">{submitError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          <MessageCircle size={16} /> {isSubmitting ? "Sending…" : "Confirm order on WhatsApp"}
        </button>
      </form>
    </div>
  );
}
