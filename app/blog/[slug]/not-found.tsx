import Link from "next/link";

export default function BlogPostNotFound() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-24">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          404
        </span>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mt-4">
          Article not found.
        </h1>

        <p className="text-xl text-gray-500 mt-6 leading-relaxed">
          The article you&apos;re looking for doesn&apos;t exist, may have
          moved, or is no longer available.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <Link
            href="/blog"
            className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Browse articles
          </Link>

          <Link
            href="/"
            className="rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}