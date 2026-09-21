import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "AI Insights & Articles",
  description:
    "Practical articles about generative AI, intelligent agents, RAG, enterprise AI architecture and modern cloud AI platforms.",
  alternates: {
    canonical: "/blog",
  },
  robots: {
  index: true,
  follow: true,
},
};

type BlogPageProps = {
  searchParams: Promise<{
    category?: string;
    q?: string;
  }>;
};

const categories = [
  "Generative AI",
  "Agentic AI",
  "Enterprise AI",
  "RAG",
  "Cloud AI",
  "AI Architecture",
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default async function BlogPage({
  searchParams,
}: BlogPageProps) {
  const posts = getAllPosts();

  const { category, q } = await searchParams;

const searchQuery = q?.trim().toLowerCase() ?? "";

const filteredPosts = posts.filter((post) => {
  const matchesCategory =
    !category ||
    post.category === category ||
    post.tags.includes(category);

  const matchesSearch =
    !searchQuery ||
    post.title.toLowerCase().includes(searchQuery) ||
    post.description.toLowerCase().includes(searchQuery) ||
    post.category.toLowerCase().includes(searchQuery) ||
    post.tags.some((tag) =>
      tag.toLowerCase().includes(searchQuery)
    );

  return matchesCategory && matchesSearch;
});

  return (
    <main className="max-w-7xl mx-auto px-6 py-24">
      {/* INTRODUCTION */}
      <section className="max-w-4xl">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          Insights
        </span>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mt-4 leading-tight">
          Ideas, architectures and lessons from building with AI.
        </h1>

        <p className="text-xl text-gray-500 mt-8 leading-relaxed max-w-3xl">
          Practical articles about generative AI, intelligent agents,
          enterprise architecture, cloud AI platforms and bringing AI
          solutions into production.
        </p>
      </section>
      {/* SEARCH */}
<section className="mt-12">
  <form action="/blog" method="get">
  {category && (
  <input
    type="hidden"
    name="category"
    value={category}
  />
)}
    <div className="flex flex-col sm:flex-row gap-3">
      <label htmlFor="blog-search" className="sr-only">
        Search articles
      </label>

      <input
        id="blog-search"
        name="q"
        type="search"
        defaultValue={q ?? ""}
        placeholder="Search articles, topics or technologies..."
        className="w-full rounded-xl border border-gray-200 bg-white px-5 py-3.5 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
      />

      <button
        type="submit"
        className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  </form>
</section>
      {/* CATEGORY FILTERS */}
      <section className="mt-12">
        <div className="flex flex-wrap gap-3">
          <Link
            href="/blog"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              !category
                ? "bg-blue-600 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-blue-200 hover:text-blue-600"
            }`}
          >
            All
          </Link>

          {categories.map((item) => {
            const isActive = category === item;

            return (
              <Link
                key={item}
                href={
  q
    ? `/blog?category=${encodeURIComponent(
        item
      )}&q=${encodeURIComponent(q)}`
    : `/blog?category=${encodeURIComponent(item)}`
}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-blue-200 hover:text-blue-600"
                }`}
              >
                {item}
              </Link>
            );
          })}
        </div>
      </section>

      {/* FILTER RESULT INFO */}
      {category && (
        <section className="mt-10">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-gray-500">Showing articles related to</span>
            <span className="font-semibold text-gray-900">{category}</span>
            <Link href="/blog" className="font-semibold text-blue-600 hover:text-blue-700">
              Clear filter
            </Link>
          </div>
        </section>
      )}

      {/* ARTICLES */}
      <section className="mt-12">
        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl border border-gray-200 bg-white p-10">
            <h2 className="text-2xl font-semibold">No articles found</h2>
            <p className="text-gray-500 mt-3">
              There are no published articles for this topic yet.
            </p>
            <Link href="/blog" className="inline-block mt-6 font-semibold text-blue-600 hover:text-blue-700">
              View all articles →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.readingTime}</span>
                </div>

                <h2 className="text-2xl font-semibold tracking-tight group-hover:text-blue-600 transition">
                  {post.title}
                </h2>

                <p className="text-gray-500 mt-4 leading-relaxed">{post.description}</p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-10">
                  <p className="text-xs text-gray-400 mb-4">{formatDate(post.date)}</p>
                  <span className="text-sm font-semibold text-blue-600">Read article →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
         