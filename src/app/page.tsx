import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Locale } from "@/i18n/locales";

function detectPreferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "pt";

  const parsed = acceptLanguage
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().toLowerCase().split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const qValue = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return {
        tag: rawTag,
        q: Number.isFinite(qValue) ? qValue : 0,
      };
    })
    .filter((entry) => entry.tag.length > 0 && entry.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const entry of parsed) {
    if (entry.tag === "pt" || entry.tag.startsWith("pt-")) {
      return "pt";
    }
    if (entry.tag === "en" || entry.tag.startsWith("en-")) {
      return "en";
    }
  }

  return "pt";
}

export default async function RootPage() {
  const headerStore = await headers();
  const locale = detectPreferredLocale(headerStore.get("accept-language"));
  redirect(`/${locale}`);
}
