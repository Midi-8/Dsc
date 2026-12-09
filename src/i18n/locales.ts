export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export function normalizeLocale(value: string): Locale {
  return value === "en" ? "en" : "pt";
}

export function buildLocaleAlternates(locale: Locale, routePath = "") {
  const normalizedPath = routePath
    ? routePath.startsWith("/")
      ? routePath
      : `/${routePath}`
    : "";

  return {
    canonical: `/${locale}${normalizedPath}`,
    languages: {
      pt: `/pt${normalizedPath}`,
      en: `/en${normalizedPath}`,
      "x-default": `/pt${normalizedPath}`,
    },
  };
}
