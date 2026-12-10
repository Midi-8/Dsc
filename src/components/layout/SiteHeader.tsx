"use client";

import type { RefObject } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

export function SiteHeader({
  locale,
  menuOpen,
  onToggleMenu,
  menuButtonRef,
}: {
  locale: Locale;
  menuOpen: boolean;
  onToggleMenu: () => void;
  menuButtonRef?: RefObject<HTMLButtonElement | null>;
}) {
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  return (
    <div className="absolute inset-x-0 top-0 z-30 pointer-events-none">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-4 sm:pt-6 lg:pt-8 flex items-center justify-between gap-4">
        {/* Proportional Brand Logo - static, clickable, hero only */}
        <Link
          href={`/${locale}`}
          prefetch={true}
          aria-label={pt ? "DSC Confecções — Início" : "DSC Confecções — Home"}
          className="pointer-events-auto relative flex items-center shrink-0 h-[62px] sm:h-[86px] md:h-[98px] lg:h-[128px]"
        >
          <Image
            src="/images/brand/dsc-confeccoes-logo-light.webp"
            alt="DSC Confecções"
            width={220}
            height={206}
            sizes="(max-width: 640px) 100px, (max-width: 1024px) 160px, 220px"
            loading="eager"
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Right cluster: "Fale Connosco" pill + 3-bar circular menu button */}
        <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3.5 lg:gap-4">
          <Link
            href={`/${locale}/contactos`}
            prefetch={true}
            onClick={(e) => e.stopPropagation()}
            className="btn-dsc-orange group hidden sm:inline-flex items-center gap-2 lg:gap-2.5 px-4 py-2 lg:px-5 lg:py-2.5 rounded-full text-[12px] lg:text-[13px] font-medium tracking-[0.015em] shadow-sm bg-white text-ink"
          >
            <Phone
              className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:rotate-12"
              strokeWidth={1.8}
            />
            <span>{t.nav.cta}</span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMenu();
            }}
            aria-label={pt ? "Abrir menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation-drawer"
            className="btn-dsc-orange w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full flex items-center justify-center cursor-pointer bg-[#091522]/90 text-white border border-white/15 backdrop-blur-sm"
          >
            <span
              className="flex flex-col justify-center gap-[4px] sm:gap-[4.5px] w-[16px] sm:w-[18px]"
              aria-hidden="true"
            >
              <span className="block h-[1.5px] w-full rounded-full bg-current" />
              <span className="block h-[1.5px] w-full rounded-full bg-current" />
              <span className="block h-[1.5px] w-full rounded-full bg-current" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
