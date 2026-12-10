import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/data/company";
import { buildLocaleAlternates, type Locale } from "@/i18n/locales";

function normalizeRoutePath(routePath = ""): string {
  if (!routePath) return "";
  return routePath.startsWith("/") ? routePath : `/${routePath}`;
}

/**
 * Builds consistent canonical, hreflang, Open Graph, and Twitter metadata for localized pages.
 */
export function buildPageMetadata({
  locale,
  routePath = "",
  title,
  description,
  absoluteTitle = false,
}: {
  locale: Locale;
  routePath?: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
}): Metadata {
  const normalizedPath = normalizeRoutePath(routePath);
  const fullTitle =
    absoluteTitle || title.includes(COMPANY.brand)
      ? title
      : `${title} | ${COMPANY.brand}`;
  const canonicalUrl = `${SITE_URL}/${locale}${normalizedPath}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: buildLocaleAlternates(locale, normalizedPath),
    openGraph: {
      type: "website",
      siteName: COMPANY.brand,
      title: fullTitle,
      description,
      url: canonicalUrl,
      locale: locale === "pt" ? "pt_PT" : "en_US",
      alternateLocale: [locale === "pt" ? "en_US" : "pt_PT"],
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path?: string;
}

/**
 * Generates Schema.org BreadcrumbList JSON-LD for interior pages.
 */
export function buildBreadcrumbJsonLd(
  locale: Locale,
  items: BreadcrumbItem[]
) {
  const homeName = locale === "pt" ? "Início" : "Home";
  const trail = [{ name: homeName, path: "" }, ...items];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}/${locale}${normalizeRoutePath(item.path)}`,
    })),
  };
}
