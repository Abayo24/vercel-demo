import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the NguvuKE team — by form or directly on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-display text-2xl font-bold">Contact us</h1>
      <p className="mt-1 text-sm text-neutral-500">We usually reply within a few hours.</p>
      <div className="mt-6">
        <ContactForm />
      </div>
    </div>
  );
}
