import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkGfm from "remark-gfm";
import {
  getAllProjects,
  getProjectBySlug,
  getOtherProjects,
} from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  const projects = getAllProjects();

  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,

    alternates: {
      canonical: `/projects/${project.slug}`,
    },

    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }
  const otherProjects = getOtherProjects(project.slug, 2);

  const siteUrl =
  process.env.SITE_URL || "http://localhost:3000";

const projectUrl = `${siteUrl}/projects/${project.slug}`;

const projectJsonLd = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: project.title,
  description: project.description,
  url: projectUrl,
  author: {
    "@type": "Person",
    name: "Mehmet Şimşek",
    url: siteUrl,
  },
  keywords: project.technologies.join(", "),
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
      name: "Projects",
      item: `${siteUrl}/projects`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: project.title,
      item: projectUrl,
    },
  ],
};
  return (
    <main className="max-w-4xl mx-auto px-6 py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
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

      {/* BREADCRUMB */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>

        <span className="text-gray-300">/</span>

        <Link href="/projects" className="hover:text-blue-600">
          Projects
        </Link>

        <span className="text-gray-300">/</span>

        <span className="font-medium text-gray-900">
          {project.title}
        </span>
      </nav>

      <article className="mt-10">
        {/* CATEGORY */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            {project.category}
          </span>

          {project.featured && (
            <span className="text-sm text-gray-400">
              Featured Project
            </span>
          )}
        </div>

        {/* PROJECT HEADER */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mt-6">
          {project.title}
        </h1>

        <p className="text-xl text-gray-500 leading-relaxed mt-6">
          {project.description}
        </p>
        {project.coverImage && (
          <div className="relative mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-gray-100">
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-auto w-full object-cover"
            />
          </div>
        )}

        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-8">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600"
              >
                {technology}
              </span>
            ))}
          </div>
        )}
        {(project.demoUrl || project.githubUrl) && (
          <div className="mt-10 flex flex-wrap gap-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                View Live Demo ↗
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:border-gray-400 hover:text-gray-900"
              >
                View on GitHub ↗
              </a>
            )}
          </div>
        )}
        {/* ARCHITECTURE DIAGRAM */}
        {project.architectureImage && (
          <section className="mt-16">
            <div className="mb-6">
              <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Architecture
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Solution Architecture
              </h2>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white">
              <img
                src={project.architectureImage}
                alt={`${project.title} architecture`}
                className="h-auto w-full object-cover"
              />
            </div>
          </section>
        )}

        {/* PROJECT CONTENT */}
        <div className="mt-12 border-t border-gray-200 pt-12">
          <div
            className="
              text-gray-700
              text-lg
              leading-relaxed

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
              source={project.content}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>
        </div>

        <Link
          href="/projects"
          className="mt-12 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Back to projects
        </Link>

        {otherProjects.length > 0 && (
          <section className="mt-20 border-t border-gray-200 pt-12">
            <div className="mb-8">
              <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Explore More
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                More Projects
              </h2>

              <p className="mt-3 leading-relaxed text-gray-500">
                Explore more AI projects, architectures and practical
                implementations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherProjects.map((otherProject) => (
                <Link
                  key={otherProject.slug}
                  href={`/projects/${otherProject.slug}`}
                  className="group block rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-sm"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                      {otherProject.category}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight transition group-hover:text-blue-600">
                    {otherProject.title}
                  </h3>

                  <p className="mt-3 leading-relaxed text-gray-500">
                    {otherProject.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {otherProject.technologies.slice(0, 3).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-500"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6 text-sm font-semibold transition group-hover:text-blue-600">
                    View project →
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