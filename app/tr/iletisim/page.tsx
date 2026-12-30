import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { business } from "@/lib/business";
import { getAlternates } from "@/lib/i18n";

const title = "İletişim";
const description =
  "Yapay zeka eğitimi, danışmanlık veya konuşma talepleriniz için Mehmet Şimşek ile iletişime geçin.";

export const metadata: Metadata = {
  title,
  description,
  alternates: getAlternates("/contact", "tr"),
  openGraph: {
    title: "İletişim | Mehmet Şimşek",
    description,
    type: "website",
    locale: "tr_TR",
    url: "/tr/iletisim",
    images: ["/tr/opengraph-image"],
  },
};

const topics = [
  {
    title: "Eğitim",
    text: "Katılımcı sayısı, ekibin seviyesi, istediğiniz konu ve tarih aralığı.",
  },
  {
    title: "Danışmanlık",
    text: "Çözmek istediğiniz sorun, mevcut durum ve kullandığınız bulut platformu.",
  },
  {
    title: "Konuşma",
    text: "Etkinliğin konusu, katılımcı kitlesi, tarihi ve yeri.",
  },
];

export default function TurkishContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          İletişime geçin
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-gray-500">
          Eğitim, danışmanlık veya konuşma talebinizi yazın. Türkçe ya da
          İngilizce yazabilirsiniz.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <section className="rounded-2xl border border-gray-200 bg-white p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Mesaj gönderin
          </h2>
          <p className="mt-3 text-gray-500">
            Dilerseniz doğrudan e-posta da gönderebilirsiniz:{" "}
            <a
              href={`mailto:${business.email}`}
              className="font-medium text-blue-600 underline underline-offset-4"
            >
              {business.email}
            </a>
          </p>
          <ContactForm locale="tr" />
        </section>

        <section className="lg:pl-8">
          <h2 className="text-3xl font-bold tracking-tight">
            Mesajınızda neler yer almalı?
          </h2>
          <div className="mt-8 space-y-7">
            {topics.map((topic) => (
              <div key={topic.title}>
                <h3 className="text-lg font-semibold">{topic.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-500">
                  {topic.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
