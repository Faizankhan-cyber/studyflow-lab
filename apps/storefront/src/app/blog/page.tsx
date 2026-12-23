import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Study Guides & Blog",
  description:
    "Practical, hype-free academic productivity guides for college and university students.",
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
          StudyFlow Lab Guides
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-dm-sans)] text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
          Practical Student Productivity Articles
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          Actionable guides on planning semesters, tracking deadlines, preparing
          for exams, and using AI responsibly for learning.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#475569]">
                <span className="rounded-full bg-[#BFDBFE]/45 px-2.5 py-0.5 font-semibold text-[#172554]">
                  {post.category}
                </span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="mt-4 text-lg font-bold leading-snug text-[#172554]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:underline focus:outline-none focus-visible:underline"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {post.summary}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#BFDBFE]/60 pt-4 text-xs">
              <span className="text-[#475569]">{post.publishedDate}</span>
              <Link
                href={`/blog/${post.slug}`}
                className="font-semibold text-[#172554] hover:underline"
              >
                Read guide &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
