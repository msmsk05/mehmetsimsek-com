import { turkishTrainingOffers } from "@/lib/training-tr";

export default function TurkishTrainingOffers() {
  return (
    <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-3">
      {turkishTrainingOffers.map((offer) => (
        <article
          key={offer.title}
          className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7"
        >
          <p className="text-sm font-semibold text-blue-600">{offer.format}</p>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-gray-900">
            {offer.title}
          </h3>
          <p className="mt-3 leading-relaxed text-gray-500">
            {offer.description}
          </p>
          <p className="mt-5 text-sm font-semibold text-gray-900">
            Kimler için
          </p>
          <p className="mt-1 leading-relaxed text-gray-500">{offer.audience}</p>
          <p className="mt-5 text-sm font-semibold text-gray-900">
            Başlıca konular
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-gray-500">
            {offer.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
