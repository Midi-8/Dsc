"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  const pt = locale === "pt";

  // Legal pages sit on a white background instead of a dark hero
  const onDarkHero =
    !pathname.includes("/privacidade") && !pathname.includes("/cookies");

  return (
    <div className="absolute inset-x-0 top-0 z-30 pointer-events-none">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 flex items-center justify-between">
        {/* Larger Brand Logo — lives exclusively inside the hero */}
        <Link
          href={`/${locale}`}
          aria-label="DSC Confecções — Início"
          className="pointer-events-auto relative flex items-center shrink-0 h-[92px] sm:h-[114px] lg:h-[128px] transition-opacity duration-300 hover:opacity-90"
        >
          <Image
            src={
              onDarkHero
                ? "/images/brand/dsc-logo-light.webp"
                : "/images/brand/dsc-logo.webp"
            }
            alt="DSC Confecções"
            width={220}
            height={206}
            sizes="(max-width: 640px) 150px, 220px"
            priority
            className="h-full w-auto object-contain"
          />
        </Link>

        {/* Clean classic 2-line hamburger button — hero only */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMenu();
          }}
          aria-label={pt ? "Abrir menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={`pointer-events-auto group p-3 -mr-3 cursor-pointer ${
            onDarkHero ? "text-white" : "text-ink"
          }`}
        >
          <span className="flex flex-col gap-[7px] w-7" aria-hidden="true">
            <span className="block h-[1.5px] w-full bg-current transition-transform duration-300 group-hover:scale-x-90 origin-right" />
            <span className="block h-[1.5px] w-full bg-current transition-transform duration-300 group-hover:scale-x-75 origin-right" />
          </span>
        </button>
      </div>
    </div>
  );
}
