import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Supplement education, dosing guides, and training tips from the NguvuKE team.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-2xl font-bold">Supplement education</h1>
      <p className="mt-1 text-sm text-neutral-500">Quick, practical reads — no fluff.</p>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-black/10 dark:border-white/10"
          >
            <div className="relative h-36 w-full">
              <Image src={`/blog/${post.slug}.svg`} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-1.5 p-4">
              <span className="font-mono text-[11px] uppercase tracking-wide text-emerald-600">{post.tag}</span>
              <h2 className="text-sm font-semibold leading-snug group-hover:text-emerald-600">{post.title}</h2>
              <p className="text-xs text-neutral-500 line-clamp-2">{post.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-medium text-neutral-500">
                Read more <ChevronRight size={13} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
