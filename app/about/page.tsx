import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Mehmet Şimşek, an AI Architect specializing in generative AI, intelligent agents, enterprise AI and modern cloud AI platforms.",
  alternates: {
    canonical: "/about",
  },
};
export default function AboutPage() {
  const technologies = [
    "Azure AI",
    "Google Vertex AI",
    "Generative AI",
    "LLMs",
    "AI Agents",
    "RAG",
    "Vector Search",
    "Enterprise AI",
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-24">
      <section className="max-w-4xl">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          About Me
        </span>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mt-4 leading-tight">
          Designing AI systems that move from ideas to real-world impact.
        </h1>
       <p className="text-xl text-gray-500 mt-8 leading-relaxed max-w-3xl">
  I&apos;m Mehmet Şimşek, a Senior AI Engineer and AI Architect focused
  on designing, building and scaling production-ready generative AI,
  agentic AI and machine learning solutions for enterprise environments.
</p>
<p className="text-lg text-gray-500 mt-6 leading-relaxed max-w-3xl">
  My work spans the full AI lifecycle, from identifying business
  opportunities and defining solution architectures to developing AI
  applications, integrating enterprise data and APIs, implementing
  governance controls and delivering scalable cloud AI solutions.
</p>
<p className="text-lg text-gray-500 mt-6 leading-relaxed max-w-3xl">
  I work across Microsoft Azure and Google Cloud ecosystems, with
  experience in generative AI, RAG, intelligent agents, machine learning,
  document intelligence, MLOps and enterprise AI adoption. I also share my
  knowledge through training, speaking and practical technical content for
  teams and organizations building with AI.
</p>
      </section>

      <section className="mt-24">
        <div className="max-w-2xl mb-10">
          <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
            Focus Areas
          </span>
          <h2 className="text-4xl font-bold tracking-tight mt-3">
            What I work on
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <h3 className="text-xl font-semibold">Generative AI &amp; LLM Applications</h3>
            <p className="text-gray-500 mt-3 leading-relaxed">
              Designing production-ready applications powered by foundation
              models, multimodal AI and modern generative AI capabilities.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <h3 className="text-xl font-semibold">Agentic AI</h3>
            <p className="text-gray-500 mt-3 leading-relaxed">
              Building intelligent agents, multi-agent architectures,
              orchestration patterns and tool-enabled AI workflows.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <h3 className="text-xl font-semibold">Enterprise AI &amp; RAG</h3>
            <p className="text-gray-500 mt-3 leading-relaxed">
              Creating secure AI experiences grounded in enterprise knowledge,
              retrieval systems and organizational data.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <h3 className="text-xl font-semibold">AI Architecture &amp; Strategy</h3>
            <p className="text-gray-500 mt-3 leading-relaxed">
              Helping organizations make sound architectural decisions and
              move from AI experimentation toward scalable adoption.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-24 rounded-3xl bg-gray-50 p-8 md:p-12">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Technology
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Platform-aware, not platform-bound.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500">
            I work across the modern AI ecosystem and choose technologies based
            on the problem rather than forcing every challenge into a single platform.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Knowledge Sharing
          </span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            Beyond architecture
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-500">
            I believe technical expertise becomes more valuable when it is shared with others.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Link
            href="/training"
            className="group rounded-2xl border border-gray-200 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <span className="text-sm font-semibold text-blue-600">01</span>
            <h3 className="mt-4 text-xl font-semibold">Training</h3>
            <p className="mt-3 leading-relaxed text-gray-500">
              Hands-on training in agentic AI, generative AI, Microsoft Azure,
              Copilot and Google Cloud.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600">
              Explore training
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </Link>
          <div className="rounded-2xl border border-gray-200 p-8">
            <span className="text-sm font-semibold text-blue-600">02</span>
            <h3 className="mt-4 text-xl font-semibold">Speaking</h3>
            <p className="mt-3 leading-relaxed text-gray-500">
              Sharing lessons, architectures and practical insights around generative AI and enterprise adoption.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 p-8">
            <span className="text-sm font-semibold text-blue-600">03</span>
            <h3 className="mt-4 text-xl font-semibold">Writing</h3>
            <p className="mt-3 leading-relaxed text-gray-500">
              Exploring AI architecture, agents, cloud AI and practical engineering through technical content.
            </p>
          </div>
        </div>
      </section>
      <section className="mt-24">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Professional Experience
          </span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            From data science to enterprise AI architecture
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500">
            My career combines hands-on AI engineering, enterprise delivery,
            consulting and technical leadership across complex and regulated environments.
          </p>
        </div>

        <div className="mt-12 space-y-12 border-l border-gray-200 pl-8">
          <div className="relative">
            <div className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-white bg-blue-600" />
            <span className="text-sm font-semibold text-blue-600">2026 - Present</span>
            <h3 className="mt-2 text-2xl font-semibold">Senior AI Engineer</h3>
            <p className="mt-1 text-sm font-medium text-gray-500">Enterprise Financial Services</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-gray-500">
              Leading architecture and delivery of enterprise generative AI,
              agentic AI and intelligent automation solutions, with emphasis on
              production readiness, governance, security and measurable business value.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-white bg-blue-600" />
            <span className="text-sm font-semibold text-blue-600">2022 - 2026</span>
            <h3 className="mt-2 text-2xl font-semibold">Data Scientist &amp; ML Engineer</h3>
            <p className="mt-1 text-sm font-medium text-gray-500">Enterprise AI &amp; Machine Learning</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-gray-500">
              Designed and delivered production AI solutions covering generative
              AI, RAG, document intelligence, NLP, agentic workflows and cloud-native
              machine learning systems.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-white bg-blue-600" />
            <span className="text-sm font-semibold text-blue-600">2020 - 2022</span>
            <h3 className="mt-2 text-2xl font-semibold">Independent AI/ML Consultant</h3>
            <p className="mt-1 text-sm font-medium text-gray-500">Machine Learning &amp; NLP</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-gray-500">
              Delivered machine learning and NLP solutions across customer analytics,
              sentiment analysis, classification, multilingual NLP, predictive modelling
              and business automation.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-white bg-blue-600" />
            <span className="text-sm font-semibold text-blue-600">Earlier Career</span>
            <h3 className="mt-2 text-2xl font-semibold">Data, Systems &amp; Leadership</h3>
            <p className="mt-1 text-sm font-medium text-gray-500">
              Analytics, Systems Engineering &amp; Operational Leadership
            </p>
            <p className="mt-4 max-w-3xl leading-relaxed text-gray-500">
              Built a foundation in systems thinking, analytics, cross-functional
              leadership, technology delivery and complex operational decision-making.
            </p>
          </div>
        </div>
      </section>
      <section className="mt-24">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Education
          </span>

          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            Engineering foundation with a business perspective
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-gray-500">
            My academic background combines systems engineering with business and
            technology management, supporting a practical approach to architecture,
            transformation and enterprise AI.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Master&apos;s Degree
            </span>

            <h3 className="mt-4 text-xl font-semibold">
              Master of Business Administration
            </h3>

            <p className="mt-2 text-gray-500">System Acquisition Management</p>

            <p className="mt-6 text-sm font-medium text-gray-900">
              Naval Postgraduate School
            </p>

            <p className="mt-1 text-sm text-gray-400">2012 – 2014</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Bachelor&apos;s Degree
            </span>

            <h3 className="mt-4 text-xl font-semibold">Bachelor of Science</h3>

            <p className="mt-2 text-gray-500">Systems Engineering</p>

            <p className="mt-6 text-sm font-medium text-gray-900">
              Turkish National Defense University
            </p>

            <p className="mt-1 text-sm text-gray-400">2001 – 2005</p>
          </div>
        </div>
      </section>
      {/* LANGUAGES */}
      <section className="mt-24">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
            Languages
          </span>

          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            Working across international environments
          </h2>

          <p className="mt-5 text-lg text-gray-500 leading-relaxed">
            Experience collaborating, communicating and working across
            multilingual and international professional environments.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-semibold">Turkish</h3>
            <p className="mt-2 text-sm text-gray-500">Native or Bilingual</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-semibold">English</h3>
            <p className="mt-2 text-sm text-gray-500">Full Professional</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-semibold">Dutch</h3>
            <p className="mt-2 text-sm text-gray-500">Professional Working</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-semibold">Russian</h3>
            <p className="mt-2 text-sm text-gray-500">Professional Working</p>
          </div>
        </div>
      </section>
      {/* CERTIFICATIONS */}
      <section className="mt-24">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Professional Credentials
          </span>

          <h2 className="mt-3 text-4xl font-bold tracking-tight">
            Certified across Microsoft and Google Cloud AI
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-gray-500">
            My certifications complement hands-on experience across enterprise
            AI, generative AI, machine learning, cloud AI platforms, and
            technical enablement.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Microsoft
            </span>

            <h3 className="mt-4 text-lg font-semibold">
              Agentic AI Business Solutions Architect
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Microsoft
            </span>

            <h3 className="mt-4 text-lg font-semibold">
              Azure AI Engineer Associate
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Microsoft
            </span>

            <h3 className="mt-4 text-lg font-semibold">
              Microsoft Certified Trainer
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-red-500">
              Google Cloud
            </span>

            <h3 className="mt-4 text-lg font-semibold">
              Professional Machine Learning Engineer
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-red-500">
              Google Cloud
            </span>

            <h3 className="mt-4 text-lg font-semibold">
              Generative AI Leader
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-red-500">
              Google
            </span>

            <h3 className="mt-4 text-lg font-semibold">
              GenAI Technical Expert
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Microsoft
            </span>

            <h3 className="mt-4 text-lg font-semibold">
              GitHub Copilot
            </h3>
          </div>
        </div>
      </section>
      <section className="mt-24">
        <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-8 py-14 text-white md:px-12 md:py-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="text-sm font-semibold uppercase tracking-wide text-blue-400">
              Let&apos;s Connect
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Interested in working together?
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
              I&apos;m interested in conversations around enterprise AI, generative
              AI, agentic systems, AI architecture, technical enablement and
              practical AI transformation.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
              >
                Start a conversation
              </Link>
              <Link
                href="/projects"
                className="rounded-full border border-gray-600 px-5 py-3 text-sm font-semibold text-white transition hover:border-gray-400"
              >
                Explore my projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
