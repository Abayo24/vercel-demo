import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/site-header";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-white dark:border-white/10 dark:bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 text-xs leading-relaxed text-neutral-500">
              Genuine supplements for Kenyan athletes. Ordering made simple, over WhatsApp.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Shop</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-neutral-500">
              <li><Link href="/shop?category=Whey%20Protein" className="hover:text-emerald-600">Whey Protein</Link></li>
              <li><Link href="/shop?category=Creatine" className="hover:text-emerald-600">Creatine</Link></li>
              <li><Link href="/shop?category=Pre%20Workout" className="hover:text-emerald-600">Pre Workout</Link></li>
              <li><Link href="/shop?category=Vitamins" className="hover:text-emerald-600">Vitamins</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Company</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-neutral-500">
              <li><Link href="/about" className="hover:text-emerald-600">About us</Link></li>
              <li><Link href="/blog" className="hover:text-emerald-600">Blog</Link></li>
              <li><Link href="/faqs" className="hover:text-emerald-600">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-600">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Get in touch</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-neutral-500">
              <li className="flex items-center gap-2"><Phone size={13} /> 0700 000 000</li>
              <li className="flex items-center gap-2"><Mail size={13} /> hello@nguvuke.co.ke</li>
              <li className="flex items-center gap-2"><MapPin size={13} /> Nairobi, Kenya</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-black/10 pt-6 text-xs text-neutral-500 dark:border-white/10 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} NguvuKE. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-emerald-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-emerald-600">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
