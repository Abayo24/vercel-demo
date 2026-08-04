import type { Metadata } from "next";
import { FAQAccordion } from "@/components/faq-accordion";
import { FAQ_ITEMS } from "@/lib/data/faq";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about ordering, delivery, payment, and returns at NguvuKE.",
  alternates: { canonical: "/faqs" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <h1 className="font-display text-2xl font-bold">Frequently asked questions</h1>
      <p className="mt-1 text-sm text-neutral-500">Everything you need to know before you order.</p>
      <div className="mt-6">
        <FAQAccordion items={FAQ_ITEMS} />
      </div>
    </div>
  );
}
