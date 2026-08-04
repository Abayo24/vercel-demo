import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatKES(amount: number): string {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const KENYAN_COUNTIES = [
  "Nairobi", "Mombasa", "Kisumu", "Uasin Gishu", "Kiambu", "Nakuru", "Kajiado",
  "Machakos", "Kilifi", "Nyeri", "Meru", "Kakamega", "Kericho", "Laikipia",
  "Bungoma", "Trans Nzoia", "Kisii", "Nyandarua", "Embu", "Kitui", "Garissa",
  "Turkana", "Other",
] as const;

export const DELIVERY_ESTIMATES: Record<string, string> = {
  Nairobi: "Same day / next day",
  Kiambu: "1–2 days",
  Nakuru: "1–2 days",
  Kajiado: "1–2 days",
  Mombasa: "2–3 days",
  Kisumu: "2–3 days",
  "Uasin Gishu": "2–3 days",
  Nyeri: "2–3 days",
  Machakos: "1–2 days",
};

export function deliveryEstimate(county: string): string {
  return DELIVERY_ESTIMATES[county] ?? "3–5 days";
}

/** Validates Kenyan mobile numbers in local (07/01) format, 10 digits total. */
export function isValidKenyanPhone(phone: string): boolean {
  return /^0(7|1)\d{8}$/.test(phone.trim());
}

/** Normalizes a local Kenyan number (07XXXXXXXX) to international format for wa.me links. */
export function toInternationalPhone(phone: string): string {
  const digits = phone.trim().replace(/\D/g, "");
  if (digits.startsWith("254")) return digits;
  if (digits.startsWith("0")) return `254${digits.slice(1)}`;
  return digits;
}
