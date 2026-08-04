"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, MessageCircle } from "lucide-react";
import { contactSchema, ContactInput } from "@/lib/validations";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2547XXXXXXXX";

export function ContactForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again or message us on WhatsApp.");
    }
  };

  if (done) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6 text-center">
        <Check className="mx-auto text-emerald-600" size={28} />
        <p className="mt-2 text-sm font-semibold">Message sent — we&apos;ll get back to you shortly.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-3">
        <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("company")} />
        <div>
          <Label htmlFor="c-name">Full name</Label>
          <Input id="c-name" aria-invalid={!!errors.name} {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="c-email">Email</Label>
          <Input id="c-email" type="email" aria-invalid={!!errors.email} {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <Label htmlFor="c-phone">Phone (optional)</Label>
          <Input id="c-phone" placeholder="07XXXXXXXX" aria-invalid={!!errors.phone} {...register("phone")} />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <Label htmlFor="c-message">Message</Label>
          <Textarea id="c-message" rows={4} aria-invalid={!!errors.message} {...register("message")} />
          <FieldError message={errors.message?.message} />
        </div>
        {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </form>

      <div className="rounded-xl border border-black/10 p-5 dark:border-white/10">
        <h2 className="font-display text-sm font-bold">Prefer WhatsApp?</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Most customers get a faster response chatting with us directly on WhatsApp.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-ink py-3 text-sm font-semibold text-white hover:bg-neutral-800"
        >
          <MessageCircle size={16} /> Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
