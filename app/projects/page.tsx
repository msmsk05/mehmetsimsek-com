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
    <main className="max-w-7xl mx-auto px-6 py-24">
      {/* INTRODUCTION */}
      <section className="max-w-4xl">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          Selected Work
        </span>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mt-4 leading-tight">
          AI projects, experiments and architectures.
        </h1>

        <p className="text-xl text-gray-500 mt-8 leading-relaxed max-w-3xl">
          A collection of solutions exploring generative AI, intelligent
          agents, enterprise knowledge, automation and modern AI
          architectures.
        </p>
      </section>

      {/* PROJECTS */}
      <section className="mt-20">
        {projects.length === 0 ? (
          <div className="rounded-3xl border border-gray-200 bg-white p-10">
            <h2 className="text-2xl font-semibold">
              No projects yet
            </h2>

            <p className="text-gray-500 mt-3">
              New AI projects will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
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

                <h2 className="text-3xl font-semibold tracking-tight mt-8 group-hover:text-blue-600 transition">
                  {project.title}
                </h2>

                <p className="text-gray-500 mt-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-8">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-10 text-sm font-semibold group-hover:text-blue-600 transition">
                  View project →
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* PROJECT PHILOSOPHY */}
      <section className="mt-24 rounded-3xl bg-gray-100 p-8 md:p-12">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          Project Philosophy
        </span>

        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-3">
          Build for usefulness, trust and scale.
        </h2>

        <p className="text-lg text-gray-500 mt-5 leading-relaxed max-w-3xl">
          The strongest AI systems combine thoughtful architecture with a clear
          understanding of people, data and business outcomes. Each project
          starts with the problem and is shaped around measurable value,
          responsible adoption and reliable production delivery.
        </p>
      </section>
    </main>
  );
}