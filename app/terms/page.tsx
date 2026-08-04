import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-2xl font-bold">Terms and Conditions</h1>
      <p className="mt-1 text-xs text-neutral-500">Last updated: July 2026</p>

      <div className="mt-6 flex flex-col gap-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Ordering</h2>
          <p>
            Placing an order through our website generates a WhatsApp message to our team but does not guarantee
            stock availability. Orders are only confirmed once our team replies to verify stock and delivery
            details.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Pricing</h2>
          <p>
            All prices are listed in Kenyan Shillings (KES) and are subject to change without notice. The price
            confirmed at the time of order confirmation on WhatsApp is the price that applies.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Payment</h2>
          <p>
            Payment is arranged directly with our team after order confirmation, typically via M-Pesa. We do not
            collect card or payment details through this website.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Delivery</h2>
          <p>
            Delivery estimates shown at checkout are approximate and may vary based on your location and courier
            availability. Delivery fees, where applicable, will be confirmed with you before dispatch.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Returns</h2>
          <p>
            Unopened, sealed products may be returned within 7 days of delivery. Opened or used products cannot be
            returned for health and safety reasons, except where the product is defective.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Product information</h2>
          <p>
            Supplement information provided on this site is for general guidance only and is not medical advice.
            Consult a healthcare professional before starting any new supplement, particularly if pregnant, nursing,
            or managing a medical condition.
          </p>
        </section>
      </div>
    </div>
  );
}
