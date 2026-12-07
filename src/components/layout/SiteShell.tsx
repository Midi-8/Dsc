"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function SiteShell({
  locale,
  footer,
  children,
}: {
  locale: Locale;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const t = DICTIONARY[locale];
  const pt = locale === "pt";
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { key: "inicio", label: t.nav.home, route: `/${locale}` },
      { key: "quem-somos", label: t.nav.about, route: `/${locale}/quem-somos` },
      { key: "servicos", label: t.nav.services, route: `/${locale}/servicos` },
      {
        key: "qualidade",
        label: t.nav.quality,
        route: `/${locale}/qualidade-projetos`,
      },
      { key: "contactos", label: t.nav.contact, route: `/${locale}/contactos` },
    ],
    [locale, t.nav]
  );

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const otherLocale: Locale = locale === "pt" ? "en" : "pt";
  const switchedPath = pathname.replace(
    new RegExp(`^/${locale}(?=/|$)`),
    `/${otherLocale}`
  );

  return (
    <div
      data-menu-open={menuOpen}
      className="group/shell relative min-h-screen bg-white overflow-x-clip"
    >
      {/* Revealed Crisp White Menu Panel — sleek right rail */}
      <aside
        aria-label={pt ? "Menu de navegação" : "Navigation menu"}
        aria-hidden={!menuOpen}
        className={`fixed inset-y-0 right-0 z-30 w-full md:w-[30vw] lg:w-[27vw] bg-white flex flex-col justify-between px-10 sm:px-12 lg:px-14 py-12 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 translate-x-4 pointer-events-none"
        }`}
      >
        {/* Floating circular white Close button right on the seam */}
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
          aria-label={pt ? "Fechar menu" : "Close menu"}
          className={`fixed md:absolute top-7 right-7 md:top-1/2 md:right-auto md:-left-6 md:-translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white text-ink shadow-[0_8px_28px_rgba(14,34,53,0.16)] border border-black/5 flex items-center justify-center hover:scale-105 hover:text-gold transition-all duration-300 ease-out cursor-pointer ${
            menuOpen ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          <X className="w-5 h-5" strokeWidth={1.5} />
        </button>

        {/* Airy Light Sans Navigation Links */}
        <nav className="my-auto flex flex-col items-start gap-6 lg:gap-7">
          {navItems.map((item, idx) => {
            const isActive =
              item.key === "inicio"
                ? pathname === `/${locale}` || pathname === `/${locale}/`
                : pathname.startsWith(item.route);

            return (
              <div
                key={item.key}
                style={{
                  transitionDelay: menuOpen ? `${70 + idx * 35}ms` : "0ms",
                }}
                className={`transition-all duration-400 ease-out ${
                  menuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }`}
              >
                <Link
                  href={item.route}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className={`inline-block font-sans font-light text-[25px] sm:text-[28px] lg:text-[31px] leading-[1.2] tracking-[-0.01em] transition-colors duration-200 ${
                    isActive
                      ? "text-gold border-b border-gold pb-2"
                      : "text-ink hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Quiet Language Switcher */}
        <div
          style={{ transitionDelay: menuOpen ? "240ms" : "0ms" }}
          className={`pt-6 flex items-center gap-4 text-[12px] tracking-[0.14em] uppercase transition-opacity duration-400 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        >
          <Link
            href={locale === "pt" ? pathname : switchedPath || "/pt"}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            className={
              locale === "pt"
                ? "text-gold font-medium"
                : "text-muted hover:text-ink transition-colors"
            }
          >
            Português
          </Link>
          <span className="text-line">/</span>
          <Link
            href={locale === "en" ? pathname : switchedPath || "/en"}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            className={
              locale === "en"
                ? "text-gold font-medium"
                : "text-muted hover:text-ink transition-colors"
            }
          >
            English
          </Link>
        </div>
      </aside>

      {/* Foreground Page Canvas: light, smooth Tailwind frame resize — stays large (70vw × 86vh), zero cropping */}
      <div
        onClick={menuOpen ? () => setMenuOpen(false) : undefined}
        className={`relative z-20 flex flex-col bg-cream text-ink transition-[width,height,margin,box-shadow,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "w-full h-screen overflow-hidden cursor-pointer select-none opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto md:w-[67.5vw] lg:w-[70.5vw] md:h-[86vh] md:my-[7vh] md:ml-[2.5vw] shadow-[0_20px_60px_rgba(14,34,53,0.12)]"
            : "w-full min-h-screen my-0 ml-0"
        }`}
      >
        {menuOpen && (
          <div aria-hidden="true" className="absolute inset-0 z-40" />
        )}

        <SiteHeader
          locale={locale}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((prev) => !prev)}
        />
        <div className="flex-1">{children}</div>
        {footer}
      </div>
    </div>
  );
}
