export type Locale = "en" | "tr";

// Pages that exist in both languages, keyed by their English path.
export const translatedPaths = {
  "/": "/tr",
  "/training": "/tr/egitim",
  "/consulting": "/tr/danismanlik",
  "/contact": "/tr/iletisim",
  "/privacy": "/tr/gizlilik",
} as const;

export type TranslatedPath = keyof typeof translatedPaths;

export function getLocale(pathname: string): Locale {
  return pathname === "/tr" || pathname.startsWith("/tr/") ? "tr" : "en";
}

// Where the language switch leads. Pages without a translation go to the
// home page of the other language.
export function getOtherLanguagePath(pathname: string): string {
  if (getLocale(pathname) === "tr") {
    const match = Object.entries(translatedPaths).find(
      ([, turkish]) => turkish === pathname,
    );

    return match?.[0] ?? "/";
  }

  return translatedPaths[pathname as TranslatedPath] ?? "/tr";
}

export function getAlternates(path: TranslatedPath, locale: Locale) {
  return {
    canonical: locale === "tr" ? translatedPaths[path] : path,
    languages: {
      en: path,
      tr: translatedPaths[path],
      "x-default": path,
    },
  };
}
