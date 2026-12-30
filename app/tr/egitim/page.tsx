import type { Metadata } from "next";
import Link from "next/link";
import TurkishTrainingOffers from "@/components/TurkishTrainingOffers";
import { getAlternates } from "@/lib/i18n";
import { trainingCredentials } from "@/lib/training";
import { turkishTrainingTopics } from "@/lib/training-tr";

const title = "Kurumsal Yapay Zeka Eğitimi ve Yapay Zeka Ajanları Eğitimi";
const description =
  "Microsoft Certified Trainer Mehmet Şimşek ile Türkçe, uygulamalı kurumsal yapay zeka eğitimleri: yapay zeka ajanları, Microsoft Foundry, Copilot ve AI-103.";

export const metadata: Metadata = {
  title,
  description,
  alternates: getAlternates("/training", "tr"),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "tr_TR",
    url: "/tr/egitim",
  },
};

const button =
  "inline-flex min-h-12 items-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";
const heading =
  "text-3xl font-bold tracking-tight text-gray-900 md:text-4xl";

export default function TurkishTrainingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="max-w-4xl">
          <span className="text-sm font-semibold text-blue-600">
            Microsoft Certified Trainer (MCT)
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Kurumsal yapay zeka eğitimleri
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-gray-500">
            Yazılım ekipleri, mimarlar ve yöneticiler için yapay zeka
            ajanları, üretken yapay zeka ve Copilot üzerine uygulamalı
            eğitimler. İçeriği ekibinizin seviyesine ve kullandığı teknolojilere
            göre uyarlıyorum.
          </p>
          <p className="mt-5 font-medium text-gray-700">
            Canlı çevrim içi veya kurumunuzda, Türkçe ya da İngilizce.
          </p>
          <Link href="/tr/iletisim" className={`mt-9 ${button}`}>
            Eğitim talep edin
          </Link>
        </div>
      </section>

      <section aria-labelledby="egitimler" className="py-12">
        <h2 id="egitimler" className={heading}>
          Öne çıkan eğitimler
        </h2>
        <TurkishTrainingOffers />
      </section>

      <section aria-labelledby="konular" className="py-16">
        <h2 id="konular" className={heading}>
          Diğer eğitim konuları
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {turkishTrainingTopics.map((topic) => (
            <li
              key={topic}
              className="border-b border-gray-200 py-4 text-gray-700"
            >
              {topic}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sertifikalar" className="py-12">
        <h2 id="sertifikalar" className={heading}>
          Sertifikalar
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainingCredentials.map((credential) => (
            <article
              key={credential.name}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <p className="text-sm font-semibold text-blue-600">
                {credential.organization}
              </p>
              <h3
                lang="en"
                className="mt-3 text-lg font-semibold leading-snug text-gray-900"
              >
                {credential.name}
              </h3>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-20 mt-12 rounded-3xl bg-gray-50 p-8 md:p-12">
        <h2 className={heading}>Ekibiniz için bir eğitim mi planlıyorsunuz?</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-gray-500">
          Katılımcı sayısını, ekibin seviyesini ve hedefinizi yazın. Size uygun
          içerik ve süreyi önereyim.
        </p>
        <Link href="/tr/iletisim" className={`mt-7 ${button}`}>
          Eğitim talep edin
        </Link>
      </section>
    </div>
  );
}
