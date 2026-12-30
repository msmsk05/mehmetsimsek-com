import type { Metadata } from "next";
import Link from "next/link";
import TurkishTrainingOffers from "@/components/TurkishTrainingOffers";
import { consultingContent } from "@/lib/consulting";
import { getAlternates } from "@/lib/i18n";

const title = "Yapay Zeka Eğitimi ve Danışmanlığı | Mehmet Şimşek";
const description =
  "Microsoft Certified Trainer Mehmet Şimşek'ten ekipler için Türkçe yapay zeka eğitimi ve danışmanlığı: yapay zeka ajanları, RAG, Copilot, Azure ve Google Cloud.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: getAlternates("/", "tr"),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "tr_TR",
    url: "/tr",
  },
};

const heading =
  "text-3xl font-bold tracking-tight text-gray-900 md:text-4xl";
const textLink = "font-semibold text-blue-600 hover:text-blue-700";

export default function TurkishHomePage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
        <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          Microsoft Certified Trainer • Yapay Zeka Mimarı
        </span>
        <h1 className="mt-6 max-w-5xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          Ekibiniz için uygulamalı yapay zeka eğitimi ve danışmanlığı
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-gray-500">
          Ben Mehmet Şimşek. Microsoft Azure ve Google Cloud üzerinde yapay
          zeka ajanları ve RAG sistemleri geliştiriyor, ekiplerin bu
          teknolojileri kendi işlerinde kullanmasına yardımcı oluyorum.
        </p>
        <p className="mt-5 font-medium text-gray-700">
          Canlı çevrim içi veya kurumunuzda, Türkçe ya da İngilizce.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/tr/egitim"
            className="inline-flex min-h-12 items-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Eğitimleri inceleyin
          </Link>
          <Link
            href="/tr/iletisim"
            className="inline-flex min-h-12 items-center rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-900 transition hover:border-blue-200 hover:text-blue-600"
          >
            Projenizi görüşelim
          </Link>
        </div>
      </section>

      <section aria-labelledby="egitim" className="py-12">
        <h2 id="egitim" className={heading}>
          Eğitimler
        </h2>
        <TurkishTrainingOffers />
        <Link href="/tr/egitim" className={`mt-8 inline-flex ${textLink}`}>
          Tüm eğitim konuları →
        </Link>
      </section>

      <section aria-labelledby="danismanlik" className="py-16">
        <h2 id="danismanlik" className={heading}>
          Danışmanlık
        </h2>
        <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-3">
          {consultingContent.tr.offers.map((offer) => (
            <div key={offer.title} className="border-t-2 border-blue-600 pt-5">
              <h3 className="text-lg font-semibold text-gray-900">
                {offer.title}
              </h3>
              <p className="mt-2 leading-relaxed text-gray-500">
                {offer.description}
              </p>
            </div>
          ))}
        </div>
        <Link href="/tr/danismanlik" className={`mt-8 inline-flex ${textLink}`}>
          Danışmanlık hizmetleri →
        </Link>
      </section>

      <section aria-labelledby="neden" className="py-12">
        <h2 id="neden" className={heading}>
          Deneyim ve sertifikalar
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-500">
          Finansal hizmetler sektöründe kıdemli yapay zeka mühendisi olarak
          çalışıyorum. Microsoft Certified Trainer unvanının yanı sıra Microsoft
          ve Google Cloud yapay zeka sertifikalarına sahibim. Ana dilim Türkçe.
        </p>
        <Link href="/about" className={`mt-6 inline-flex ${textLink}`}>
          Özgeçmişim (İngilizce) →
        </Link>
      </section>

      <section className="mb-20 mt-12 rounded-3xl bg-gray-950 p-8 text-white md:p-14">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Ne üzerinde çalışıyorsunuz?
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
          Eğitim ihtiyacınızı veya projenizi birkaç cümleyle anlatın. Uygun bir
          ilk adım önereyim.
        </p>
        <Link
          href="/tr/iletisim"
          className="mt-8 inline-flex rounded-xl bg-white px-5 py-3 font-semibold text-gray-900 transition hover:bg-blue-50"
        >
          İletişime geçin
        </Link>
      </section>
    </div>
  );
}
