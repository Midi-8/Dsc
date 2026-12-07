import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { LOCALES } from "@/i18n/locales";

const ROUTES = [
  { path: "", priority: 1.0 },
  { path: "/quem-somos", priority: 0.85 },
  { path: "/produtos", priority: 0.9 },
  { path: "/servicos", priority: 0.85 },
  { path: "/qualidade-projetos", priority: 0.8 },
  { path: "/contactos", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    ROUTES.map((route) => ({
      url: `${SITE_URL}/${locale}${route.path}`,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    }))
  );
}
