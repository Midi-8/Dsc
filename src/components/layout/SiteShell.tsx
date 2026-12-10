"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { SiteHeader } from "@/components/layout/SiteHeader";

const TRANSITION_MS = 1050;
const MENU_PERSIST_KEY = "dsc_keep_menu_open";

function consumePersistedMenuOpen() {
  if (typeof window === "undefined") return false;
  try {
    const keep = window.sessionStorage.getItem(MENU_PERSIST_KEY) === "1";
    if (keep) window.sessionStorage.removeItem(MENU_PERSIST_KEY);
    return keep;
  } catch {
    return false;
  }
}

function setPersistedMenuOpen(value: boolean) {
  if (typeof window === "undefined") return;
  try {
    if (value) {
      window.sessionStorage.setItem(MENU_PERSIST_KEY, "1");
    } else {
      window.sessionStorage.removeItem(MENU_PERSIST_KEY);
    }
  } catch {
    // Ignore storage errors in private contexts
  }
}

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

  const [menuOpen, setMenuOpen] = useState(consumePersistedMenuOpen);
  // Keeps the menu underneath visible & viewport framed while the page glides back over it on the same page
  const [closingFrame, setClosingFrame] = useState(false);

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

  function openMenu() {
    setClosingFrame(false);
    setMenuOpen(true);
  }

  function closeMenu() {
    if (!menuOpen) return;
    setPersistedMenuOpen(false);
    setClosingFrame(true);
    setMenuOpen(false);
  }

  // When navigating to another page from the menu, drop the menu frame immediately
  // so the new page arrives centered and immediately scrollable (no 1s sideways drift)
  function handleNavClick(isSameRoute: boolean) {
    setPersistedMenuOpen(false);
    if (isSameRoute) {
      closeMenu();
      return;
    }
    setClosingFrame(false);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname]);

  useEffect(() => {
    if (!closingFrame) return;
    const timer = window.setTimeout(() => {
      setClosingFrame(false);
    }, TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [closingFrame]);

  const isFramed = menuOpen || closingFrame;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.body.style.overflow = isFramed ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFramed]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPersistedMenuOpen(false);
        setClosingFrame(true);
        setMenuOpen(false);
      }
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
      {/* LAYER 1 (z-10, UNDERNEATH the page): aligned vertically to the shrunken image span (17vh..83vh on md, 14vh..86vh on lg) */}
      <aside
        aria-label={pt ? "Menu de navegação" : "Navigation menu"}
        aria-hidden={!menuOpen}
        className={`fixed inset-y-0 right-0 z-10 w-full md:w-[37vw] lg:w-[25.5vw] bg-white flex flex-col justify-between px-7 sm:px-10 lg:px-14 py-10 md:py-[18vh] lg:py-[14vh] ${
          isFramed
            ? menuOpen
              ? "visible pointer-events-auto"
              : "visible pointer-events-none"
            : "invisible pointer-events-none"
        }`}
      >
        {/* Top balance spacer */}
        <div className="hidden md:block h-4" aria-hidden="true" />

        {/* Airy Light Sans Navigation Links with calm, understated hover */}
        <nav className="my-auto flex flex-col items-start gap-4 sm:gap-5 lg:gap-6">
          {navItems.map((item) => {
            const isActive =
              item.key === "inicio"
                ? pathname === `/${locale}` || pathname === `/${locale}/`
                : pathname.startsWith(item.route);

            return (
              <Link
                key={item.key}
                href={item.route}
                prefetch={true}
                onClick={() => handleNavClick(isActive)}
                tabIndex={menuOpen ? 0 : -1}
                className={`inline-block font-sans font-light text-[22px] sm:text-[25px] lg:text-[31px] leading-[1.2] tracking-[-0.01em] transition-[color,opacity,translate] duration-500 ease-out ${
                  isActive
                    ? "text-gold"
                    : "text-ink/85 hover:text-gold hover:translate-x-[3px]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Minimalist PT / EN Switcher below Contactos, aligned flush with the bottom of the shrunken image */}
        <div
          aria-label={pt ? "Idioma" : "Language"}
          className="pt-6 md:pt-0 flex items-center gap-2.5 text-[12px] tracking-[0.2em] uppercase"
        >
          <Link
            href={locale === "pt" ? pathname : switchedPath || "/pt"}
            onClick={() => {
              if (locale !== "pt") setPersistedMenuOpen(true);
            }}
            tabIndex={menuOpen ? 0 : -1}
            aria-label="Português"
            className={`pb-0.5 transition-colors duration-200 ${
              locale === "pt"
                ? "text-ink font-medium border-b border-gold"
                : "text-muted/80 hover:text-gold"
            }`}
          >
            PT
          </Link>
          <span className="text-ink/20 font-light" aria-hidden="true">
            /
          </span>
          <Link
            href={locale === "en" ? pathname : switchedPath || "/en"}
            onClick={() => {
              if (locale !== "en") setPersistedMenuOpen(true);
            }}
            tabIndex={menuOpen ? 0 : -1}
            aria-label="English"
            className={`pb-0.5 transition-colors duration-200 ${
              locale === "en"
                ? "text-ink font-medium border-b border-gold"
                : "text-muted/80 hover:text-gold"
            }`}
          >
            EN
          </Link>
        </div>
      </aside>

      {/* LAYER 2 (z-20, ON TOP): Foreground page glides left to uncover the menu underneath, then glides right to cover it completely */}
      <div
        onClick={menuOpen ? closeMenu : undefined}
        className={`relative z-20 flex flex-col bg-cream text-ink ${
          isFramed
            ? "h-screen overflow-hidden origin-[50vw_50vh] transition-[translate,scale,box-shadow] duration-[1050ms] ease-[cubic-bezier(0.19,1,0.22,1)] will-change-[translate,scale]"
            : "min-h-screen"
        } ${
          menuOpen
            ? "cursor-pointer select-none shadow-[0_28px_80px_rgba(14,34,53,0.16)] -translate-x-[100vw] scale-[0.94] md:-translate-x-[19vw] md:scale-[0.64] lg:-translate-x-[11.5vw] lg:scale-[0.72]"
            : isFramed
              ? "translate-x-0 scale-100 shadow-none"
              : ""
        }`}
      >
        {menuOpen && (
          <div aria-hidden="true" className="absolute inset-0 z-40" />
        )}

        <SiteHeader
          locale={locale}
          menuOpen={menuOpen}
          onToggleMenu={() => (menuOpen ? closeMenu() : openMenu())}
        />
        <div className="flex-1">{children}</div>
        {footer}
      </div>

      {/* LAYER 3 (z-30): Floating circular white Close button right on the seam between the page and revealed menu */}
      <button
        type="button"
        onClick={closeMenu}
        tabIndex={menuOpen ? 0 : -1}
        aria-label={pt ? "Fechar menu" : "Close menu"}
        className={`fixed top-5 right-5 sm:top-7 sm:right-7 md:top-1/2 md:-translate-y-1/2 md:right-[37vw] lg:right-[25.5vw] md:translate-x-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-ink shadow-[0_10px_32px_rgba(14,34,53,0.18)] border border-black/5 flex items-center justify-center hover:scale-105 hover:text-gold transition-[scale,rotate,opacity] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer ${
          menuOpen
            ? "scale-100 rotate-0 opacity-100 delay-300 pointer-events-auto"
            : "scale-75 rotate-90 opacity-0 delay-0 pointer-events-none"
        }`}
      >
        <X className="w-5 h-5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
