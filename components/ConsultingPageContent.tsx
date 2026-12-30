import Link from "next/link";
import { consultingContent } from "@/lib/consulting";
import type { Locale } from "@/lib/i18n";

const primaryButton =
  "inline-flex min-h-12 items-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";
const secondaryButton =
  "inline-flex min-h-12 items-center rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-900 transition hover:border-blue-200 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

export default function ConsultingPageContent({ locale }: { locale: Locale }) {
  const content = consultingContent[locale];
  const contactHref = locale === "tr" ? "/tr/iletisim" : "/contact";
  const trainingHref = locale === "tr" ? "/tr/egitim" : "/training";

  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="max-w-4xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            {content.eyebrow}
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            {content.title}
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-gray-500">
            {content.intro}
          </p>
          <p className="mt-5 font-medium text-gray-700">{content.delivery}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href={contactHref} className={primaryButton}>
              {content.cta}
            </Link>
            <Link href={trainingHref} className={secondaryButton}>
              {content.trainingCta}
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="offers" className="py-12">
        <h2
          id="offers"
          className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl"
        >
          {content.offersTitle}
        </h2>
        <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {content.offers.map((offer) => (
            <article
              key={offer.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7"
            >
              <p className="text-lg font-medium leading-snug text-gray-900">
                {offer.problem}
              </p>
              <h3 className="mt-6 border-t border-gray-100 pt-5 text-xl font-semibold tracking-tight text-blue-600">
                {offer.title}
              </h3>
              <p className="mt-3 leading-relaxed text-gray-500">
                {offer.description}
              </p>
              <p className="mt-5 text-sm font-semibold text-gray-900">
                {content.resultsLabel}
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-gray-500">
                {offer.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="steps" className="py-16">
        <h2
          id="steps"
          className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl"
        >
          {content.stepsTitle}
        </h2>
        <ol className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-3">
          {content.steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-blue-600 pt-5">
              <h3 className="text-lg font-semibold text-gray-900">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-gray-500">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="work" className="py-12">
        <h2
          id="work"
          className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl"
        >
          {content.workTitle}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-500">
          {content.workIntro}
        </p>
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {content.work.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-gray-900 transition group-hover:text-blue-600">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-gray-500">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-20 mt-12 rounded-3xl bg-gray-50 p-8 md:p-12">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
          {content.closingTitle}
        </h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-gray-500">
          {content.closingText}
        </p>
        <Link href={contactHref} className={`mt-7 ${primaryButton}`}>
          {content.cta}
        </Link>
      </section>
    </div>
  );
}
