"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/locales";

export function FooterLocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const pt = locale === "pt";

  const ptHref =
    pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "/pt") || "/pt";
  const enHref =
    pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "/en") || "/en";

  return (
    <span className="inline-flex items-baseline gap-2 text-[11px] leading-none tracking-[0.18em] uppercase">
      <Link
        href={pt ? pathname : ptHref}
        aria-label="Português"
        className={`pb-[2px] border-b transition-colors duration-200 ${
          pt
            ? "text-ink font-medium border-gold"
            : "text-muted border-transparent hover:text-gold"
        }`}
      >
        PT
      </Link>
      <span className="text-ink/20" aria-hidden="true">
        /
      </span>
      <Link
        href={!pt ? pathname : enHref}
        aria-label="English"
        className={`pb-[2px] border-b transition-colors duration-200 ${
          !pt
            ? "text-ink font-medium border-gold"
            : "text-muted border-transparent hover:text-gold"
        }`}
      >
        EN
      </Link>
    </span>
  );
}
