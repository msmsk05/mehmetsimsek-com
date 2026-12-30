import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { business } from "@/lib/business";
import { getAlternates } from "@/lib/i18n";


export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mehmet Şimşek about AI architecture, consulting, generative AI, intelligent agents, training and speaking opportunities.",
  alternates: getAlternates("/contact", "en"),
};
export default function ContactPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-24">
      <div className="max-w-3xl">
        <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
          Let&apos;s Connect
        </span>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mt-4">
          Let&apos;s build something intelligent.
        </h1>

        <p className="text-xl text-gray-500 mt-6 leading-relaxed">
          Whether you&apos;re exploring generative AI, designing intelligent
          agents, developing an enterprise AI strategy or looking for training
          and speaking opportunities, I&apos;d be happy to connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-20">
        <section className="rounded-2xl border border-gray-200 bg-white p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Send a message
          </h2>

          <p className="text-gray-500 mt-3">
            Tell me a little about what you&apos;re working on, or email me at{" "}
            <a
              href={`mailto:${business.email}`}
              className="font-medium text-blue-600 underline underline-offset-4"
            >
              {business.email}
            </a>.
          </p>
        <ContactForm />
          
        </section>

        <section className="lg:pl-8">
          <span className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
            Opportunities
          </span>

          <h2 className="text-3xl font-bold tracking-tight mt-3">
            Ways we can work together
          </h2>

          <div className="mt-8 space-y-5">
            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold">
                AI Architecture & Consulting
              </h3>

              <p className="text-gray-500 mt-2 leading-relaxed">
                Architecture, strategy and technical guidance for
                production-ready enterprise AI initiatives.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold">
                Generative AI & Agents
              </h3>

              <p className="text-gray-500 mt-2 leading-relaxed">
                Designing intelligent applications, agentic systems,
                enterprise RAG solutions and AI-powered experiences.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold">
                Training & Workshops
              </h3>

              <p className="text-gray-500 mt-2 leading-relaxed">
                Practical AI training and workshops for technical teams,
                professionals and organizations.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold">
                Speaking
              </h3>

              <p className="text-gray-500 mt-2 leading-relaxed">
                Talks and sessions covering generative AI, agentic AI,
                enterprise adoption and modern AI architecture.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}