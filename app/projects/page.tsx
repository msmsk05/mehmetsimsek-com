import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "AI Projects",
  description:
    "Explore AI projects, architectures and experiments across generative AI, intelligent agents, RAG and enterprise AI.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="mx-auto max-w-7xl px-6 py-24">
      {/* INTRODUCTION */}
      <section className="max-w-4xl">
        <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Selected Work
        </span>

        <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          AI projects, experiments and architectures.
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-gray-500">
          A collection of solutions exploring generative AI, intelligent
          agents, enterprise knowledge, automation and modern AI architectures.
        </p>
      </section>

      {/* PROJECTS */}
      <section className="mt-20">
        {projects.length === 0 ? (
          <div className="rounded-3xl border border-gray-200 bg-white p-10">
            <h2 className="text-2xl font-semibold">
              No projects yet
            </h2>

            <p className="mt-3 text-gray-500">
              New AI projects will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
              {project.coverImage && (
                <div className="aspect-[16/10] overflow-hidden border-b border-gray-100 bg-gray-100">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                      {project.category}
                    </span>

                    {project.featured && (
                      <span className="text-sm text-gray-400">
                        Featured Project
                      </span>
                    )}
                  </div>

                  <h2 className="mt-8 text-3xl font-semibold tracking-tight transition group-hover:text-blue-600">
                    {project.title}
                  </h2>

                  <p className="mt-4 leading-relaxed text-gray-500">
                    {project.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-10 text-sm font-semibold transition group-hover:text-blue-600">
                    View project →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* PROJECT PHILOSOPHY */}
      <section className="mt-24 rounded-3xl bg-gray-100 p-8 md:p-12">
        <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Project Philosophy
        </span>

        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Build for usefulness, trust and scale.
        </h2>

        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-500">
          The strongest AI systems combine thoughtful architecture with a clear
          understanding of people, data and business outcomes. Each project
          starts with the problem and is shaped around measurable value,
          responsible adoption and reliable production delivery.
        </p>
      </section>
    </main>
  );
}