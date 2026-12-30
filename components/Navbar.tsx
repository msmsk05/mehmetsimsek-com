"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getLocale, getOtherLanguagePath } from "@/lib/i18n";

const navigation = {
  en: {
    home: "/",
    links: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      { name: "Training", href: "/training" },
      { name: "Consulting", href: "/consulting" },
      { name: "Projects", href: "/projects" },
      { name: "Showcase", href: "/showcase" },
      { name: "Blog", href: "/blog" },
    ],
    contact: { name: "Let's Talk", href: "/contact" },
    toggleLabel: "Toggle navigation menu",
    switchLabel: "Türkçe",
  },
  tr: {
    home: "/tr",
    links: [
      { name: "Ana Sayfa", href: "/tr" },
      { name: "Eğitim", href: "/tr/egitim" },
      { name: "Danışmanlık", href: "/tr/danismanlik" },
      { name: "Hakkımda (EN)", href: "/about" },
      { name: "Blog (EN)", href: "/blog" },
    ],
    contact: { name: "İletişim", href: "/tr/iletisim" },
    toggleLabel: "Menüyü aç veya kapat",
    switchLabel: "English",
  },
};

export default function Navbar({ showShowcase }: { showShowcase: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const locale = getLocale(pathname);
  const otherLocale = locale === "tr" ? "en" : "tr";
  const { home, contact, toggleLabel, switchLabel } = navigation[locale];
  const links = navigation[locale].links.filter(
    (item) => showShowcase || item.href !== "/showcase",
  );

  const closeMenu = () => setIsOpen(false);

  const isActive = (href: string) => {
    if (href === "/" || href === "/tr") {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  return (
    <header lang={locale} className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <Link href={home} className="text-lg font-semibold text-gray-900">
            Mehmet Şimşek
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-6 text-sm xl:gap-8 font-medium">
            {links.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    active
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-600"
                  }
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              href={contact.href}
              className={
                isActive(contact.href)
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }
            >
              {contact.name}
            </Link>

            <Link
              href={getOtherLanguagePath(pathname)}
              hrefLang={otherLocale}
              lang={otherLocale}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-gray-600 hover:border-blue-200 hover:text-blue-600"
            >
              {switchLabel}
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white"
            onClick={() => setIsOpen((current) => !current)}
            aria-label={toggleLabel}
            aria-expanded={isOpen}
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 w-5 bg-gray-900 transition ${
                  isOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />

              <span
                className={`block h-0.5 w-5 bg-gray-900 transition ${
                  isOpen ? "opacity-0" : ""
                }`}
              />

              <span
                className={`block h-0.5 w-5 bg-gray-900 transition ${
                  isOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 py-5">
            <div className="flex flex-col gap-1">
              {links.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className={
                      active
                        ? "rounded-md bg-blue-50 px-2 py-2 text-blue-600"
                        : "rounded-md px-2 py-2 text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                    }
                  >
                    {item.name}
                  </Link>
                );
              })}

              <Link
                href={contact.href}
                onClick={closeMenu}
                className={
                  isActive(contact.href)
                    ? "rounded-md bg-blue-50 px-2 py-2 text-blue-600"
                    : "rounded-md px-2 py-2 text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                }
              >
                {contact.name}
              </Link>

              <Link
                href={getOtherLanguagePath(pathname)}
                hrefLang={otherLocale}
                lang={otherLocale}
                onClick={closeMenu}
                className="rounded-md px-2 py-2 text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              >
                {switchLabel}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}