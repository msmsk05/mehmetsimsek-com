import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFeaturedProjects, hasShowcase } from "@/lib/projects";
import Image from "next/image";

export const metadata: Metadata = {
  title: "AI Project Showcase",
  description:
    "Watch short technical walkthroughs of enterprise AI projects covering RAG, agentic AI, generative AI and modern cloud AI architectures.",
  alternates: {
    canonical: "/showcase",
  },
};

export default function ShowcasePage() {
  if (!hasShowcase()) {
    notFound();
  }

  const projects = getFeaturedProjects().slice(0, 6);

  return (
    <main className="mx-auto max-w-7xl px-6 py-24">
      <section className="max-w-4xl">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          Project Showcase
        </span>

        <h1 className="mt-4 text-5xl font-bold tracking-tight leading-tight md:text-6xl">
          See the AI systems in action.
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-gray-500">
          Short technical walkthroughs demonstrating the architecture, user
          experience and key engineering decisions behind selected AI projects.
        </p>
      </section>

      <section className="mt-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden bg-gray-950">
                {project.videoThumbnail ? (
                  <Image
                    src={project.videoThumbnail}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-gray-950 to-cyan-500/10" />
                )}

                <div className="absolute inset-0 bg-black/10" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/30 text-2xl text-white backdrop-blur transition group-hover:scale-110 group-hover:bg-blue-600">
                    ▶
                  </div>
                </div>

                <div className="absolute left-5 top-5">
                  <span className="rounded-full bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    {project.videoUrl ? "Project Demo" : "Video coming soon"}
                  </span>
                </div>

                <div className="absolute bottom-5 right-5">
                  <span className="rounded-lg bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                    {project.videoDuration ?? "3–5 min"}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    {project.category}
                  </span>

                  <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-gray-500 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-5 pt-8">
                  {project.videoUrl ? (
                    <a
                      href={project.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                    >
                      Watch demo ↗
                    </a>
                  ) : null}

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    View case study →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
