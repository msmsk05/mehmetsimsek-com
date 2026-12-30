import type { Metadata } from "next";
import Link from "next/link";
import { getAlternates } from "@/lib/i18n";
import { getAllPosts } from "@/lib/posts";
import {
  getFeaturedProjects,
  hasShowcase,
} from "@/lib/projects";

export const metadata: Metadata = {
  alternates: getAlternates("/", "en"),
};

const consulting = { href: "/consulting", linkText: "See consulting →" };
const training = { href: "/training", linkText: "See training →" };

const services = [
  {
    problem: "Our team wants to build AI agents but lacks hands-on experience.",
    title: "AI Agent Training",
    description:
      "Practical sessions on designing, building, testing and deploying agents with Microsoft and Google Cloud technology.",
    result: "your developers can build and evaluate an agent themselves.",
    ...training,
  },
  {
    problem: "We pay for AI tools, but people hardly use them well.",
    title: "Copilot & AI Workshops",
    description:
      "Workshops for business and technical teams, based on the tasks they do every day.",
    result: "people know where AI helps, where it fails and how to use it safely.",
    ...training,
  },
  {
    problem: "Our AI assistant looked good in the demo, but gives unreliable answers.",
    title: "RAG & Agent Evaluation",
    description:
      "An independent review of retrieval, agent behavior and answer quality, using your own use cases.",
    result: "a clear list of what fails and what to improve first.",
    ...consulting,
  },
  {
    problem: "Staff lose time searching through documents and policies.",
    title: "Enterprise Knowledge Assistants",
    description:
      "Assistants that answer from your own trusted documents and show their sources.",
    result: "answers people can check, instead of answers they must trust blindly.",
    ...consulting,
  },
  {
    problem: "We have an idea, but need evidence before investing more.",
    title: "AI Proof of Concept",
    description:
      "A small working system for one agreed use case on Azure or Google Cloud.",
    result: "measured outcomes and advice to continue, change or stop.",
    ...consulting,
  },
  {
    problem: "We have many AI ideas and do not know where to begin.",
    title: "AI Opportunity Scan",
    description:
      "A structured look at your processes, data and risks to find suitable uses for AI.",
    result: "a ranked list of use cases and a plan for the first one.",
    ...consulting,
  },
];

export default function Home() {
  const posts = getAllPosts();
  const latestPosts = posts.slice(0, 3);

  const featuredProjects = getFeaturedProjects().slice(0, 3);


  return (
    <main>
      <section className="relative overflow-hidden">
        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="absolute top-40 -left-32 h-80 w-80 rounded-full bg-cyan-100/50 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-14 md:py-24">
          {/* HERO */}
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
            Microsoft Certified Trainer • AI Architect & Consultant
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-tight max-w-5xl">
            Building AI Solutions That Deliver Real Business Value
          </h1>

          <p className="text-lg md:text-xl text-gray-500 mt-6 md:mt-8 max-w-3xl leading-relaxed">
            Helping organizations design, build and scale generative AI
            applications, intelligent agents, RAG platforms and enterprise AI
            solutions across modern cloud ecosystems.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="/contact"
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Discuss a project or training
            </Link>

            <Link
              href="/training"
              className="rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-900 transition hover:border-blue-200 hover:text-blue-600"
            >
              Explore training
            </Link>
          </div>

          {/* STATS */}
          <div className="mt-20 rounded-2xl border border-gray-200 bg-white">
            <div className="grid grid-cols-2 md:grid-cols-4">
              <div className="p-6 md:p-8 border-b border-r border-gray-200 md:border-b-0">
                

                <p className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
  7
</p>

<p className="text-sm text-gray-500 mt-2">
  Professional Credentials
</p>

              </div>

             <div className="p-6 md:p-8 border-b border-gray-200 md:border-b-0 md:border-r">
  <p className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
    Multi-Cloud
  </p>

  <p className="text-sm text-gray-500 mt-2">
    AI Expertise
  </p>
</div>

              <div className="p-6 md:p-8 border-r border-gray-200">
  <p className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
    {posts.length}
  </p>

  <p className="text-sm text-gray-500 mt-2">
    Published Articles
  </p>
</div>

              <div className="p-6 md:p-8">
                <p className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
                  10+
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Years in AI
                </p>
              </div>
            </div>
          </div>

          {/* EXPERTISE */}
          <section className="mt-32">
            <div className="max-w-2xl mb-12">
              <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
                What I Do
              </span>

              <h2 className="text-4xl font-bold tracking-tight mt-3">
                How I can help
              </h2>

              <p className="text-lg text-gray-500 mt-4 leading-relaxed">
                I help organizations turn AI opportunities into secure,
                scalable and production-ready solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8"
                >
                  <p className="text-lg font-medium leading-snug text-gray-900">
                    {service.problem}
                  </p>

                  <h3 className="mt-6 border-t border-gray-100 pt-5 text-xl font-semibold text-blue-600">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-relaxed text-gray-500">
                    {service.description}
                  </p>

                  <p className="mt-4 leading-relaxed text-gray-700">
                    <span className="font-semibold text-gray-900">
                      Result:{" "}
                    </span>
                    {service.result}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-auto pt-6 font-semibold text-blue-600 hover:text-blue-700"
                  >
                    {service.linkText}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* TECHNOLOGY ECOSYSTEM */}
          <section className="mt-32">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
                Technology Ecosystem
              </span>

              <h2 className="text-4xl font-bold tracking-tight mt-3">
                Building across the modern AI stack
              </h2>

              <p className="text-lg text-gray-500 mt-4 leading-relaxed">
                I work across cloud platforms, foundation models, agent
                frameworks and enterprise AI technologies, choosing the right
                tools based on the problem rather than the trend.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Cloud AI
                </p>

                <div className="mt-4 space-y-2 font-medium">
                  <p>Azure AI</p>
                  <p>Google Vertex AI</p>
                  <p>Cloud AI Services</p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Foundation Models
                </p>

                <div className="mt-4 space-y-2 font-medium">
                  <p>OpenAI</p>
                  <p>Gemini</p>
                  <p>Anthropic</p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  AI Engineering
                </p>

                <div className="mt-4 space-y-2 font-medium">
                  <p>RAG</p>
                  <p>Vector Search</p>
                  <p>AI Evaluation</p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Agentic AI
                </p>

                <div className="mt-4 space-y-2 font-medium">
                  <p>AI Agents</p>
                  <p>Multi-Agent Systems</p>
                  <p>Tool Orchestration</p>
                </div>
              </div>
            </div>
          </section>

          {/* EXPERIENCE & CREDENTIALS */}
          <section className="mt-32">
            <div className="mb-12 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                Experience & Credentials
              </span>

              <h2 className="mt-3 text-4xl font-bold tracking-tight">
                Certified across enterprise AI and cloud ecosystems
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-gray-500">
                Professional credentials across Microsoft and Google Cloud
                complement hands-on experience designing and delivering
                enterprise AI solutions.
              </p>

              <Link
                href="/about"
                className="mt-6 inline-flex font-semibold text-blue-600 hover:text-blue-700"
              >
                More about my background →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
    {/* MICROSOFT CERTIFICATIONS */}

    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        Microsoft
      </span>

      <h3 className="text-lg font-semibold mt-4">
        Agentic AI Business Solutions Architect
      </h3>

      <p className="text-sm text-gray-500 mt-3">
        Microsoft Certified
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        Microsoft
      </span>

      <h3 className="text-lg font-semibold mt-4">
        Azure AI Engineer Associate
      </h3>

      <p className="text-sm text-gray-500 mt-3">
        Microsoft Certified
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        Microsoft
      </span>

      <h3 className="text-lg font-semibold mt-4">
        Microsoft Certified Trainer
      </h3>

      <p className="text-sm text-gray-500 mt-3">
        MCT
      </p>
    </div>

    {/* GOOGLE CERTIFICATIONS */}

    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-red-500">
        Google Cloud
      </span>

      <h3 className="text-lg font-semibold mt-4">
        Professional Machine Learning Engineer
      </h3>

      <p className="text-sm text-gray-500 mt-3">
        Google Cloud Certified
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-red-500">
        Google Cloud
      </span>

      <h3 className="text-lg font-semibold mt-4">
        Generative AI Leader
      </h3>

      <p className="text-sm text-gray-500 mt-3">
        Google Cloud Certified
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-red-500">
        Google
      </span>

      <h3 className="text-lg font-semibold mt-4">
        GenAI Technical Expert
      </h3>

      <p className="text-sm text-gray-500 mt-3">
        Generative AI Credential
      </p>
    </div>

    {/* GITHUB COPILOT */}

    <div className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        Microsoft
      </span>

      <h3 className="text-lg font-semibold mt-4">
        GitHub Copilot
      </h3>

      <p className="text-sm text-gray-500 mt-3">
        Professional Credential
      </p>
    </div>
  </div>
</section>

          {/* FEATURED PROJECTS */}
          <section className="mt-32">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
                  Selected Work
                </span>

                <h2 className="text-4xl font-bold tracking-tight mt-3">
                  Featured Projects
                </h2>

                <p className="text-lg text-gray-500 mt-4 leading-relaxed">
                  A selection of AI solutions, experiments and architectures
                  focused on solving real-world business challenges.
                </p>
              </div>

              <Link
                href="/projects"
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                View all projects →
              </Link>
            </div>

            {featuredProjects.length === 0 ? (
              <div className="rounded-2xl border border-gray-200 bg-white p-8">
                <p className="text-gray-500">
                  New projects are coming soon.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="mb-8">
                      <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold tracking-tight mb-3 group-hover:text-blue-600 transition">
                      {project.title}
                    </h3>

                    <p className="text-gray-500 leading-relaxed mb-8">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.technologies
                        .slice(0, 4)
                        .map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                          >
                            {technology}
                          </span>
                        ))}
                    </div>

                    <div className="pt-8 text-sm font-semibold group-hover:text-blue-600 transition">
                      View project →
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
          {/* SHOWCASE */}
          {hasShowcase() && (
          <section className="mt-32">
            <div className="relative overflow-hidden rounded-3xl bg-gray-950 px-8 py-14 text-white md:px-12 md:py-16">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
              <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

              <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-3xl">
                  <span className="text-sm font-semibold uppercase tracking-wide text-blue-400">
                    Project Showcase
                  </span>

                  <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                    See the AI systems in action.
                  </h2>

                  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
                    Short technical walkthroughs demonstrating the architecture,
                    user experience and engineering decisions behind selected AI
                    projects.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3 text-sm text-gray-300">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                      Enterprise RAG
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                      Agentic AI
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                      Vertex AI &amp; Gemini
                    </span>
                  </div>
                </div>

                <Link
                  href="/showcase"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg">
                    ▶
                  </span>
                  Explore Showcase
                </Link>
              </div>
            </div>
          </section>
          )}

          {/* LATEST ARTICLES */}
          <section className="mt-32">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
                  Insights
                </span>

                <h2 className="text-4xl font-bold tracking-tight mt-3">
                  Latest Articles
                </h2>

                <p className="text-lg text-gray-500 mt-4 leading-relaxed">
                  Practical insights on generative AI, intelligent agents,
                  enterprise architecture and turning AI into real business
                  value.
                </p>
              </div>

              <Link
                href="/blog"
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                View all articles →
              </Link>
            </div>

            {latestPosts.length === 0 ? (
              <div className="rounded-2xl border border-gray-200 bg-white p-8">
                <p className="text-gray-500">
                  New articles are coming soon.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {latestPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between gap-4 mb-8">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                        {post.category}
                      </span>

                      <span className="text-xs text-gray-400">
                        {post.readingTime}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold tracking-tight mb-4 group-hover:text-blue-600 transition">
                      {post.title}
                    </h3>

                    <p className="text-gray-500 leading-relaxed mb-8">
                      {post.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto text-sm font-semibold group-hover:text-blue-600 transition">
                      Read article →
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* CTA */}
          <section className="mt-32">
            <div className="relative overflow-hidden rounded-3xl bg-gray-950 px-8 py-16 md:px-14 md:py-20 text-white">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
              <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

              <div className="relative max-w-3xl">
                <span className="text-sm font-semibold tracking-wide text-blue-400 uppercase">
                  Let&apos;s Work Together
                </span>

                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4 leading-tight">
                  Have an AI challenge worth solving?
                </h2>

                <p className="text-lg text-gray-300 mt-6 leading-relaxed max-w-2xl">
                  Whether you&apos;re exploring generative AI, designing
                  intelligent agents, modernizing enterprise knowledge or
                  defining an AI strategy, let&apos;s discuss how to turn the
                  opportunity into something practical.
                </p>

                <div className="flex flex-wrap gap-4 mt-10">
                  <Link
                    href="/contact"
                    className="rounded-xl bg-white px-5 py-3 font-semibold text-gray-900 transition hover:bg-blue-50"
                  >
                    Start a conversation →
                  </Link>

                  <Link
                    href="/projects"
                    className="rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore my work
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}