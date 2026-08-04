import type { Metadata } from "next";
import { ShieldCheck, Truck, MessageCircle, Users } from "lucide-react";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "About Us",
  description: "NguvuKE is a Kenyan supplement brand delivering genuine products countrywide, with orders confirmed on WhatsApp.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Built for Kenyan athletes, by people who train too.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-300">
            NguvuKE started with a simple frustration — it was hard to find genuine supplements in Kenya without
            overpaying or guessing whether a product was real. We set out to fix that.
          </p>
        </div>
      </section>

      <Section title="Our story">
        <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          <p>
            &quot;Nguvu&quot; means strength in Swahili — it&apos;s what we want every product on this site to help you
            build, whether you&apos;re training for competition or just trying to stay consistent in a busy week.
          </p>
          <p>
            We work directly with authorized distributors and brand agents across Kenya, so what you order is what
            you get — no counterfeits, no guessing games. And because most of our customers already live on
            WhatsApp, we built the entire ordering flow around it instead of forcing you through a clunky online
            payment system.
          </p>
        </div>
      </Section>

      <Section title="What we stand for">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: ShieldCheck, label: "Genuine products only" },
            { icon: Truck, label: "Reliable countrywide delivery" },
            { icon: MessageCircle, label: "Real people on WhatsApp" },
            { icon: Users, label: "Built for the Kenyan athlete community" },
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
    </div>
  );
}
