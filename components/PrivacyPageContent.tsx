import Link from "next/link";
import { business } from "@/lib/business";
import type { Locale } from "@/lib/i18n";
import { privacyContent } from "@/lib/privacy";

export default function PrivacyPageContent({ locale }: { locale: Locale }) {
  const content = privacyContent[locale];
  const details = [
    [content.businessNameLabel, business.name],
    [content.emailLabel, business.email],
    ["KvK", business.kvk],
    [content.vatLabel, business.vat],
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
        {content.title}
      </h1>
      <p className="mt-4 text-sm text-gray-500">{content.updated}</p>
      <p className="mt-6 text-lg leading-relaxed text-gray-600">
        {content.intro}
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
          {content.controllerTitle}
        </h2>
        <p className="mt-3 leading-relaxed text-gray-600">
          {content.controllerText}
        </p>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-gray-600">
          {details.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-medium text-gray-900">{label}</dt>
              <dd>
                {value === business.email ? (
                  <a
                    href={`mailto:${business.email}`}
                    className="text-blue-600 underline underline-offset-4"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <Link
          href={locale === "tr" ? "/tr/iletisim" : "/contact"}
          className="mt-5 inline-flex font-semibold text-blue-600 hover:text-blue-700"
        >
          {content.contactLink}
        </Link>
      </section>

      {content.sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
            {section.title}
          </h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-gray-600">
              {paragraph}
            </p>
          ))}
          {section.items && (
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-600">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
