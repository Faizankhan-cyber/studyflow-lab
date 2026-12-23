import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="text-xs font-semibold text-[#475569] hover:text-[#172554] hover:underline"
      >
        &larr; Back to Study Guides
      </Link>

      <div className="mt-5 flex items-center gap-3 text-xs text-[#475569]">
        <span className="rounded-full bg-[#BFDBFE]/45 px-2.5 py-0.5 font-semibold text-[#172554]">
          {post.category}
        </span>
        <span>{post.readingTime}</span>
        <span>·</span>
        <span>{post.publishedDate}</span>
      </div>

      <h1 className="mt-4 font-[family-name:var(--font-dm-sans)] text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#475569]">
        {post.summary}
      </p>

      <div className="mt-10 space-y-8 border-t border-[#BFDBFE]/70 pt-8">
        {post.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="text-xl font-bold text-[#172554]">{sec.heading}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569]">
              {sec.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-[#BFDBFE] bg-white p-6">
        <p className="text-sm font-bold text-[#172554]">
          Put this workflow into practice
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#475569]">
          Explore The Ultimate Student Success Kit (PDF + Google Sheets +
          Notion) or try our Free 7-Day Student Productivity Challenge.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/products/the-ultimate-student-success-kit"
            className="rounded-xl bg-[#172554] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e3a8a]"
          >
            Explore Student Success Kit
          </Link>
          <Link
            href="/#free-challenge"
            className="rounded-xl border border-[#172554]/25 bg-[#FAFAF7] px-4 py-2 text-xs font-semibold text-[#172554] hover:bg-[#BFDBFE]/25"
          >
            Free 7-Day Challenge
          </Link>
        </div>
      </div>
    </article>
  );
}
