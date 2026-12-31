import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkGfm from "remark-gfm";
import ExplainerVideo from "@/components/ExplainerVideo";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/posts";
import type { Metadata } from "next";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};
export function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Mehmet Şimşek",
    };
  }

 return {
  title: post.title,
  description: post.description,

  alternates: {
    canonical: `/blog/${post.slug}`,
  },

  openGraph: {
    title: post.title,
    description: post.description,
    type: "article",
    publishedTime: post.date,
    url: `/blog/${post.slug}`,
  },
};
}
export default async function BlogPostPage({
  params,
}: BlogPostPageProps) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }
  const relatedPosts = getRelatedPosts(post);
  const formattedDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
}).format(new Date(`${post.date}T00:00:00Z`));
const siteUrl =
  process.env.SITE_URL || "http://localhost:3000";

const articleUrl = `${siteUrl}/blog/${post.slug}`;

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  datePublished: post.date,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": articleUrl,
  },
  author: {
    "@type": "Person",
    name: "Mehmet Şimşek",
    url: siteUrl,
  },
  about: post.category,
};
const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${siteUrl}/blog`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: post.title,
      item: articleUrl,
    },
  ],
};
 return (
  <main className="max-w-4xl mx-auto px-6 py-24">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
      }}
    />
    <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(breadcrumbJsonLd).replace(
      /</g,
      "\\u003c"
    ),
  }}
/>
     <nav
  aria-label="Breadcrumb"
  className="flex flex-wrap items-center gap-2 text-sm text-gray-500"
>
  <Link href="/" className="hover:text-blue-600">
    Home
  </Link>

  <span className="text-gray-300">/</span>

  <Link href="/blog" className="hover:text-blue-600">
    Blog
  </Link>

  <span className="text-gray-300">/</span>

  <span className="font-medium text-gray-900">
    {post.title}
  </span>
</nav>

      <article className="mt-10">
        {/* ARTICLE METADATA */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            {post.category}
          </span>

          <span className="text-sm text-gray-400">
            {post.readingTime}
          </span>

          <time
  dateTime={post.date}
  className="text-sm text-gray-400"
>
  {formattedDate}
</time>
        </div>

        {/* ARTICLE HEADER */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mt-6">
          {post.title}
        </h1>

        <p className="text-xl text-gray-500 leading-relaxed mt-6">
          {post.description}
        </p>
        {post.tags.length > 0 && (
  <div className="flex flex-wrap gap-2 mt-8">
    {post.tags.map((tag) => (
      <span
        key={tag}
        className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600"
      >
        {tag}
      </span>
    ))}
  </div>
)}

        {/* ARTICLE CONTENT */}
        <div className="mt-12 border-t border-gray-200 pt-12">
          <div
            className="
              text-gray-700
              text-lg
              leading-relaxed

              [&_h1]:text-4xl
              [&_h1]:font-bold
              [&_h1]:tracking-tight
              [&_h1]:text-gray-900
              [&_h1]:mt-12
              [&_h1]:mb-6

              [&_h2]:text-3xl
              [&_h2]:font-bold
              [&_h2]:tracking-tight
              [&_h2]:text-gray-900
              [&_h2]:mt-12
              [&_h2]:mb-5

              [&_h3]:text-2xl
              [&_h3]:font-semibold
              [&_h3]:text-gray-900
              [&_h3]:mt-10
              [&_h3]:mb-4

              [&_p]:my-6

              [&_ul]:my-6
              [&_ul]:pl-6
              [&_ul]:list-disc

              [&_ol]:my-6
              [&_ol]:pl-6
              [&_ol]:list-decimal

              [&_li]:my-2

              [&_a]:font-medium
              [&_a]:text-blue-600
              [&_a]:underline
              [&_a]:underline-offset-4

              [&_table]:my-8
              [&_table]:block
              [&_table]:overflow-x-auto
              [&_table]:text-base
              [&_th]:border-b-2
              [&_th]:border-gray-300
              [&_th]:px-4
              [&_th]:py-3
              [&_th]:text-left
              [&_th]:font-semibold
              [&_th]:text-gray-900
              [&_td]:border-b
              [&_td]:border-gray-200
              [&_td]:px-4
              [&_td]:py-3
              [&_td]:align-top

              [&_blockquote]:my-8
              [&_blockquote]:border-l-4
              [&_blockquote]:border-blue-200
              [&_blockquote]:pl-5
              [&_blockquote]:italic
              [&_blockquote]:text-gray-600

              [&_pre]:my-8
              [&_pre]:overflow-x-auto
              [&_pre]:rounded-xl
              [&_pre]:bg-gray-900
              [&_pre]:p-5
              [&_pre]:text-sm
              [&_pre]:text-gray-100

              [&_code]:rounded
              [&_code]:bg-gray-100
              [&_code]:px-1.5
              [&_code]:py-0.5
              [&_code]:text-[0.9em]
              [&_pre_code]:bg-transparent
              [&_pre_code]:p-0
            "
          >
            <MDXRemote
              source={post.content}
              components={{ ExplainerVideo }}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>
        </div>
        {relatedPosts.length > 0 && (
  <section className="mt-20 border-t border-gray-200 pt-12">
    <div className="mb-8">
      <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
        Continue Reading
      </span>

      <h2 className="text-3xl font-bold tracking-tight mt-3">
        Related Articles
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {relatedPosts.map((relatedPost) => (
        <Link
          key={relatedPost.slug}
          href={`/blog/${relatedPost.slug}`}
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              {relatedPost.category}
            </span>

            <span className="text-xs text-gray-400">
              {relatedPost.readingTime}
            </span>
          </div>

          <h3 className="text-xl font-semibold tracking-tight mt-6 group-hover:text-blue-600 transition">
            {relatedPost.title}
          </h3>

          <p className="text-gray-500 mt-3 leading-relaxed">
            {relatedPost.description}
          </p>

          <div className="mt-auto pt-6 text-sm font-semibold text-blue-600">
            Read article →
          </div>
        </Link>
      ))}
    </div>
  </section>
)}
      </article>
    </main>
  );
}
