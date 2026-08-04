import { formatKES, toInternationalPhone } from "@/lib/utils";
import { CartLine, Product } from "@/lib/types";

export interface CheckoutFormData {
  name: string;
  phone: string;
  email?: string;
  county: string;
  town: string;
  address: string;
  notes?: string;
}

export function buildOrderMessage(
  form: CheckoutFormData,
  lines: (CartLine & { product: Product })[],
  total: number
): string {
  const orderLines = lines
    .map((l) => `• ${l.product.name} (${l.size}, ${l.flavor}) ×${l.qty}`)
    .join("\n");

  return (
    `Hello. I would like to place an order.\n\n` +
    `Customer\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Email: ${form.email || "—"}\n\n` +
    `Delivery\n• County: ${form.county}\n• Town: ${form.town}\n• Address: ${form.address}` +
    (form.notes ? `\n• Notes: ${form.notes}` : "") +
    `\n\nOrder\n${orderLines}\n\n` +
    `Total: ${formatKES(total)}\n\nPlease confirm availability.`
  );
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryUrl(whatsappNumber: string, product: Product): string {
  const message = `Hi, is ${product.name} (${product.brand}) available?`;
  return buildWhatsAppUrl(whatsappNumber, message);
}

export { toInternationalPhone };
