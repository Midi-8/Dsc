import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { LOCALES } from "@/i18n/locales";

const LAST_MODIFIED = new Date("2026-12-10T00:00:00.000Z");

const ROUTES = [
  { path: "", priority: 1.0, changeFrequency: "monthly" as const },
  { path: "/quem-somos", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/servicos", priority: 0.85, changeFrequency: "monthly" as const },
  {
    path: "/qualidade-projetos",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  { path: "/contactos", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/privacidade", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    ROUTES.map((route) => ({
      url: `${SITE_URL}/${locale}${route.path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          pt: `${SITE_URL}/pt${route.path}`,
          en: `${SITE_URL}/en${route.path}`,
          "x-default": `${SITE_URL}/pt${route.path}`,
        },
      },
    }))
  );
}
