"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

export function SiteHeader({
  locale,
  menuOpen,
  onToggleMenu,
}: {
  locale: Locale;
  menuOpen: boolean;
  onToggleMenu: () => void;
}) {
  const pathname = usePathname();
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  // Legal pages sit on a white background instead of a dark hero
  const onDarkHero =
    !pathname.includes("/privacidade") && !pathname.includes("/cookies");

  return (
    <div className="absolute inset-x-0 top-0 z-30 pointer-events-none">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 flex items-center justify-between gap-4">
        {/* Larger Brand Logo - static, clickable, hero only */}
        <Link
          href={`/${locale}`}
          aria-label="DSC Confecções - Início"
          className="pointer-events-auto relative flex items-center shrink-0 h-[92px] sm:h-[114px] lg:h-[128px]"
        >
          <Image
            src={
              onDarkHero
                ? "/images/brand/dsc-confeccoes-logo-light.webp"
                : "/images/brand/dsc-confeccoes-logo-dark.webp"
            }
            alt="DSC Confecções"
            width={220}
            height={206}
            sizes="(max-width: 640px) 150px, 220px"
            priority
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Right cluster: "Fale Connosco" curtain pill + 3-bar circular menu button (hero only) */}
        <div className="pointer-events-auto flex items-center gap-3 sm:gap-4">
          <Link
            href={`/${locale}/contactos`}
            onClick={(e) => e.stopPropagation()}
            className={`btn-dsc-orange group hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-[13px] font-medium tracking-[0.015em] shadow-sm ${
              onDarkHero
                ? "bg-white text-ink"
                : "bg-ink text-white"
            }`}
          >
            <Phone
              className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:rotate-12"
              strokeWidth={1.8}
            />
            <span>{t.nav.cta}</span>
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMenu();
            }}
            aria-label={pt ? "Abrir menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`group w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer transition-[scale,border-color,background-color] duration-300 ease-out hover:scale-105 active:scale-95 ${
              onDarkHero
                ? "bg-[#091522]/90 text-white border border-white/15 backdrop-blur-sm hover:border-gold-light/60"
                : "bg-ink text-white border border-ink hover:bg-ink-soft"
            }`}
          >
            <span
              className="flex flex-col justify-center gap-[4.5px] w-[18px]"
              aria-hidden="true"
            >
              <span className="block h-[1.5px] w-full rounded-full bg-current origin-right transition-[translate,scale,background-color] duration-300 ease-out group-hover:translate-x-[2px] group-hover:scale-x-[0.72]" />
              <span className="block h-[1.5px] w-full rounded-full bg-current transition-[scale,background-color] duration-300 ease-out group-hover:bg-gold-light" />
              <span className="block h-[1.5px] w-full rounded-full bg-current origin-left transition-[translate,scale,background-color] duration-300 ease-out group-hover:-translate-x-[2px] group-hover:scale-x-[0.72]" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
