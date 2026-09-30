"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Training", href: "/training" },
  { name: "Projects", href: "/projects" },
  { name: "Showcase", href: "/showcase" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold text-gray-900">
            Mehmet Şimşek
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navigation.map((item) => {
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
              href="/contact"
              className={
                isActive("/contact")
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white"
            onClick={() => setIsOpen((current) => !current)}
            aria-label="Toggle navigation menu"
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
          <div className="md:hidden border-t border-gray-200 py-5">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => {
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
                href="/contact"
                onClick={closeMenu}
                className={
                  isActive("/contact")
                    ? "rounded-md bg-blue-50 px-2 py-2 text-blue-600"
                    : "rounded-md px-2 py-2 text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                }
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}