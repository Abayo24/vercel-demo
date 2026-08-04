import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-2xl font-bold">Privacy Policy</h1>
      <p className="mt-1 text-xs text-neutral-500">Last updated: July 2026</p>

      <div className="mt-6 flex flex-col gap-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Information we collect</h2>
          <p>
            When you place an order or contact us, we collect your name, phone number, email (if provided), delivery
            county, town, and address. This information is sent to us directly via WhatsApp when you complete
            checkout, and a copy is stored securely in our order records to help us fulfil and track your order.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">How we use your information</h2>
          <p>
            We use your details only to confirm availability, arrange payment (typically M-Pesa), coordinate
            delivery, and provide customer support. We do not sell or rent your personal information to third
            parties.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">WhatsApp &amp; third parties</h2>
          <p>
            Orders are confirmed over WhatsApp, a service operated by Meta. Messages you send us on WhatsApp are
            subject to WhatsApp&apos;s own privacy policy in addition to this one.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Cookies &amp; local storage</h2>
          <p>
            We use your browser&apos;s local storage to remember your cart, wishlist, and recently viewed products
            between visits. This data stays on your device and is not sent to our servers until you check out.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Your rights</h2>
          <p>
            You can request a copy of the information we hold about you, or ask us to delete it, at any time by
            messaging us on WhatsApp or through the contact form.
          </p>
        </section>
        <section>
          <h2 className="mb-1 font-display text-base font-bold text-ink dark:text-white">Contact</h2>
          <p>Questions about this policy can be sent to hello@nguvuke.co.ke.</p>
        </section>
      </div>
    </div>
  );
}
