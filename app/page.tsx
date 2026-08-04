import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MessageCircle, ShieldCheck, Truck, Award, ChevronRight } from "lucide-react";
import { getBestSellers, getNewArrivals } from "@/lib/data/store";
import { GOALS, BRANDS } from "@/lib/data/categories";
import { TESTIMONIALS } from "@/lib/data/reviews";
import { BLOG_POSTS } from "@/lib/data/blog";
import { Section } from "@/components/section";
import { ProductGrid } from "@/components/product-card";
import { Stars, LoadMeter } from "@/components/product-visuals";
import { FAQAccordion } from "@/components/faq-accordion";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { NewsletterForm } from "@/components/newsletter-form";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2547XXXXXXXX";

export const metadata: Metadata = {
  title: "NguvuKE — Genuine Supplements for Kenyan Athletes",
  alternates: { canonical: "/" },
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

export default async function HomePage() {
  const [bestSellers, newArrivals] = await Promise.all([getBestSellers(), getNewArrivals()]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-xl animate-fade-up">
            <span className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              GENUINE STOCK · NAIROBI &amp; COUNTRYWIDE DELIVERY
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
              Put in the work.
              <br />
              We&apos;ll cover the fuel.
            </h1>
            <p className="mt-4 text-neutral-300">
              Supplements for Kenyan athletes and gym-goers — genuine brands, fair prices in KES, and orders
              confirmed straight on WhatsApp.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-emerald-400"
              >
                Shop products <ArrowRight size={16} />
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold hover:bg-white/10"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by goal */}
      <Section title="Shop by goal" subtitle="Tell us what you're training for.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {GOALS.map((g) => (
            <Link
              key={g.name}
              href={`/shop?category=${encodeURIComponent(g.category)}`}
              className="group relative flex h-32 flex-col justify-end overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900 to-emerald-900 p-3 text-left text-white transition-transform hover:scale-[1.02] motion-reduce:hover:scale-100"
            >
              <span className="font-display text-sm font-semibold leading-tight">{g.name}</span>
              <span className="mt-2 block">
                <LoadMeter value={g.load} tone="emerald" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Best sellers */}
      <Section title="Best sellers" subtitle="What Kenyan athletes are restocking most.">
        <ProductGrid products={bestSellers} />
      </Section>

      {/* Shop by brand */}
      <Section title="Shop by brand">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {BRANDS.map((b) => (
            <Link
              key={b}
              href={`/shop?brand=${encodeURIComponent(b)}`}
              className="flex min-w-[140px] items-center justify-center rounded-lg border border-black/10 px-6 py-5 font-display font-semibold hover:border-emerald-500 dark:border-white/10"
            >
              {b}
            </Link>
          ))}
        </div>
      </Section>

      {/* New arrivals */}
      <Section title="New arrivals" subtitle="Just landed in the warehouse.">
        <ProductGrid products={newArrivals} />
      </Section>

      {/* Customer reviews */}
      <Section title="Customer reviews">
        <div className="grid gap-4 sm:grid-cols-3">
          {TESTIMONIALS.map((r) => (
            <div key={r.name} className="rounded-xl border border-black/10 p-4 dark:border-white/10">
              <Stars rating={r.rating} />
              <p className="mt-3 text-sm leading-relaxed">{r.text}</p>
              <p className="mt-3 text-xs font-semibold text-neutral-500">
                {r.name} · {r.county}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why choose us */}
      <Section title="Why choose NguvuKE">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: ShieldCheck, label: "100% genuine brands" },
            { icon: Truck, label: "Delivery countrywide" },
            { icon: MessageCircle, label: "Order & support on WhatsApp" },
            { icon: Award, label: "Trusted by 2,000+ athletes" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-start gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                <Icon size={18} />
              </div>
              <p className="text-sm font-medium leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Supplement education */}
      <Section title="Supplement education" subtitle="Quick reads before you buy.">
        <div className="grid gap-4 sm:grid-cols-3">
          {BLOG_POSTS.map((a) => (
            <Link
              key={a.slug}
              href={`/blog/${a.slug}`}
              className="rounded-xl border border-black/10 p-4 hover:border-emerald-500 dark:border-white/10"
            >
              <span className="font-mono text-[11px] uppercase tracking-wide text-emerald-600">{a.tag}</span>
              <p className="mt-2 text-sm font-semibold leading-snug">{a.title}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-neutral-500">
                Read on the blog <ChevronRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section title="Frequently asked questions">
        <FAQAccordion items={FAQ_ITEMS} />
      </Section>

      {/* WhatsApp CTA */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-emerald-600 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-bold">Not sure what to take?</h3>
            <p className="mt-1 text-sm text-emerald-50">
              Chat with our team for free — we&apos;ll match a stack to your goal and budget.
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-neutral-950 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            <MessageCircle size={16} /> Get free advice
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="rounded-2xl border border-black/10 p-6 dark:border-white/10">
          <h3 className="font-display text-lg font-bold">Get restock alerts &amp; discounts</h3>
          <p className="mt-1 text-sm text-neutral-500">One email a week, no spam.</p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
