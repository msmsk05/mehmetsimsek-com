"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { business } from "@/lib/business";
import { getLocale } from "@/lib/i18n";

const footerContent = {
  en: {
    intro:
      "AI architect and consultant focused on generative AI, intelligent agents and enterprise AI solutions.",
    exploreTitle: "Explore",
    links: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      { name: "Training", href: "/training" },
      { name: "Consulting", href: "/consulting" },
      { name: "Projects", href: "/projects" },
      { name: "Blog", href: "/blog" },
    ],
    connectTitle: "Connect",
    connectText:
      "Interested in AI consulting, training, speaking or collaborating on an AI project?",
    contact: { name: "Let's talk →", href: "/contact" },
    rights: "All rights reserved.",
    vat: "VAT",
    privacy: { name: "Privacy", href: "/privacy" },
    tagline: "AI • Architecture • Innovation",
  },
  tr: {
    intro:
      "Yapay zeka ajanları, üretken yapay zeka ve kurumsal çözümler üzerine eğitim ve danışmanlık.",
    exploreTitle: "Sayfalar",
    links: [
      { name: "Ana Sayfa", href: "/tr" },
      { name: "Eğitim", href: "/tr/egitim" },
      { name: "Danışmanlık", href: "/tr/danismanlik" },
      { name: "Hakkımda (EN)", href: "/about" },
      { name: "Projeler (EN)", href: "/projects" },
      { name: "Blog (EN)", href: "/blog" },
    ],
    connectTitle: "İletişim",
    connectText: "Eğitim, danışmanlık veya konuşma talebiniz mi var?",
    contact: { name: "İletişime geçin →", href: "/tr/iletisim" },
    rights: "Tüm hakları saklıdır.",
    vat: "KDV (VAT)",
    privacy: { name: "Gizlilik", href: "/tr/gizlilik" },
    tagline: "Yapay Zeka • Eğitim • Danışmanlık",
  },
};

export default function Footer() {
  const locale = getLocale(usePathname());
  const content = footerContent[locale];

  return (
    <footer lang={locale} className="border-t border-gray-200 bg-gray-50 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Mehmet Şimşek</h2>

            <p className="text-gray-500 mt-4 max-w-sm leading-relaxed">
              {content.intro}
            </p>

            <a
              href={`mailto:${business.email}`}
              className="mt-6 inline-block text-sm font-semibold text-gray-600 hover:text-blue-600 transition"
            >
              {business.email}
            </a>

            <div className="flex gap-4 mt-4">
              <a
                href="https://www.linkedin.com/in/m-simsek/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/msmsk05"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              {content.exploreTitle}
            </h3>

            <div className="flex flex-col gap-3 mt-5 text-gray-500">
              {content.links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-blue-600 transition"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              {content.connectTitle}
            </h3>

            <p className="text-gray-500 mt-5 leading-relaxed">
              {content.connectText}
            </p>

            <Link
              href={content.contact.href}
              className="inline-block mt-5 font-semibold text-blue-600 hover:text-blue-700 transition"
            >
              {content.contact.name}
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-14 pt-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <p className="text-sm text-gray-400">
            © 2026 Mehmet Şimşek. {content.rights}
          </p>

          <p className="text-sm text-gray-500">
            {business.name} • KvK {business.kvk} • {content.vat} {business.vat} •{" "}
            <Link
              href={content.privacy.href}
              className="underline underline-offset-4 hover:text-blue-600"
            >
              {content.privacy.name}
            </Link>
          </p>

          <p className="text-sm text-gray-400">{content.tagline}</p>
        </div>
      </div>
    </footer>
  );
}