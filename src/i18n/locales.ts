export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export function normalizeLocale(value: string): Locale {
  return value === "en" ? "en" : "pt";
}
