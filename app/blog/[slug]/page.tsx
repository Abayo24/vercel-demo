import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data/blog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nguvuke.co.ke";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: "NguvuKE" },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className="mb-4 flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-emerald-600">
        <ArrowLeft size={14} /> Back to blog
      </Link>
      <span className="font-mono text-xs uppercase tracking-wide text-emerald-600">{post.tag}</span>
      <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{post.title}</h1>
      <p className="mt-2 text-xs text-neutral-500">
        {post.author} · {new Date(post.date).toLocaleDateString("en-KE", { year: "numeric", month: "long", day: "numeric" })}
      </p>
      <div className="relative mt-6 h-56 w-full overflow-hidden rounded-xl sm:h-72">
        <Image src={`/blog/${post.slug}.svg`} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 700px" priority />
      </div>
      <div className="mt-6">
        {post.content.map((para, i) => (
          <p key={i} className="mb-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
            {para}
          </p>
        ))}
      </div>
    </article>
  );
}
