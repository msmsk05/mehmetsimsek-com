import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-24">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          404
        </span>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mt-4">
          Project not found.
        </h1>

        <p className="text-xl text-gray-500 mt-6 leading-relaxed">
          The project you&apos;re looking for doesn&apos;t exist, may have
          moved, or is no longer available.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <Link
            href="/projects"
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Browse projects
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-900 transition hover:border-blue-200 hover:text-blue-600"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}