import type { Metadata } from "next";
import Link from "next/link";
import TrainingCatalog from "@/components/TrainingCatalog";
import { getAlternates } from "@/lib/i18n";
import {
  additionalTrainingGroups,
  trainingCredentials,
} from "@/lib/training";

export const metadata: Metadata = {
  title: {
    absolute: "AI, Cloud & Agentic AI Training | Mehmet Simsek",
  },
  description:
    "Hands-on technical training in agentic AI, Microsoft Foundry, Azure AI, Copilot, Google Cloud, Google ADK, Gemini, MCP, A2A and enterprise automation.",
  alternates: getAlternates("/training", "en"),
  openGraph: {
    title: "AI, Cloud & Agentic AI Training | Mehmet Şimşek",
    description:
      "Hands-on technical training in agentic AI, Microsoft Foundry, Azure AI, Copilot and Google Cloud.",
    type: "website",
    url: "/training",
  },
};

const microsoftLearnUrl =
  "https://learn.microsoft.com/en-us/users/mehmetsimsek-5791/transcript";
const credlyUrl = "https://www.credly.com/users/mehmet-simsek";

export default function TrainingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="max-w-4xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Training
          </span>
          <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight text-gray-900 md:text-6xl">
            Practical AI, Cloud &amp; Agentic AI Training
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-gray-500">
            Hands-on technical training for developers, architects and
            technology teams, focused on building production-ready solutions
            with Microsoft Azure, Microsoft Foundry, Copilot, Google Cloud and
            modern agentic AI technologies.
          </p>
          <p className="mt-5 max-w-3xl leading-relaxed text-gray-500">
            Training can be tailored for teams, workshops, certification
            preparation and hands-on technical enablement.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Discuss Training
            </Link>
            <Link
              href="#credentials"
              className="inline-flex min-h-12 items-center rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-900 transition hover:border-blue-200 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              View Credentials
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-training" className="py-12">
        <div className="mb-9 max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Catalogue
          </span>
          <h2
            id="featured-training"
            className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl"
          >
            Featured Training
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-500">
            Practical, technical sessions across agentic AI, generative AI,
            cloud platforms and enterprise automation.
          </p>
        </div>
        <TrainingCatalog />
      </section>

      <section aria-labelledby="additional-training" className="py-16">
        <div className="mb-8 max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            More topics
          </span>
          <h2
            id="additional-training"
            className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl"
          >
            Additional Training
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {additionalTrainingGroups.map((group) => (
            <section
              key={group.title}
              aria-label={group.title}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <h3 className="text-lg font-semibold tracking-tight text-gray-900">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full bg-gray-50 px-3 py-1.5 text-sm text-gray-600"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section
        id="credentials"
        aria-labelledby="credentials-heading"
        className="scroll-mt-24 py-16"
      >
        <div className="mb-9 max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Credentials
          </span>
          <h2
            id="credentials-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl"
          >
            Credentials Behind the Training
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-500">
            Training topics are backed by hands-on technical learning,
            certification and practical implementation experience across
            Microsoft and Google Cloud technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainingCredentials.map((credential) => (
            <article
              key={`${credential.organization}-${credential.name}`}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                {credential.organization}
              </span>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-gray-900">
                {credential.name}
              </h3>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-6 text-center sm:p-7">
            <p className="text-3xl font-bold tracking-tight text-gray-900">
              234+ hours
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Microsoft Learn training
            </p>
          </div>
          <div className="p-6 text-center sm:p-7">
            <p className="text-3xl font-bold tracking-tight text-gray-900">
              283
            </p>
            <p className="mt-2 text-sm text-gray-500">Completed modules</p>
          </div>
          <div className="p-6 text-center sm:p-7">
            <p className="text-3xl font-bold tracking-tight text-gray-900">
              68
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Completed learning paths
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <a
            href={microsoftLearnUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-600 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            View Microsoft Learn Profile ↗
          </a>
          <a
            href={credlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-600 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            View Credly Credentials ↗
          </a>
        </div>
      </section>

      <section className="mb-20 mt-12 rounded-3xl bg-gray-50 p-8 md:p-12">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Team enablement
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Looking for technical training for your team?
          </h2>
          <p className="mt-5 leading-relaxed text-gray-500">
            Training can be delivered as focused workshops, hands-on technical
            sessions, certification-oriented programs or customized enterprise
            enablement covering AI agents, generative AI, Microsoft Azure,
            Google Cloud, Copilot and automation.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Discuss Training
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-900 transition hover:border-blue-200 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
