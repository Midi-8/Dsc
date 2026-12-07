"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { LUXURY_EASE } from "@/components/ui/Reveal";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  // Legal pages don't have a dark full-bleed photo hero
  const hasPhotoHero =
    !pathname.includes("/privacidade") && !pathname.includes("/cookies");

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { key: "inicio", label: t.nav.home, route: `/${locale}` },
      { key: "quem-somos", label: t.nav.about, route: `/${locale}/quem-somos` },
      { key: "produtos", label: t.nav.products, route: `/${locale}/produtos` },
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
    if (!hasPhotoHero) return;

    const onScroll = () => {
      const hero = document.getElementById("hero-section");
      const threshold = hero ? Math.max(hero.offsetHeight - 86, 40) : 60;
      setScrolled(window.scrollY >= threshold);
    };

    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hasPhotoHero, pathname]);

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

  const transparent = hasPhotoHero && !scrolled;
  const otherLocale: Locale = locale === "pt" ? "en" : "pt";
  const switchedPath = pathname.replace(
    new RegExp(`^/${locale}(?=/|$)`),
    `/${otherLocale}`
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          transparent
            ? "bg-transparent text-white border-b border-transparent"
            : "bg-white/95 text-ink backdrop-blur-md border-b border-black/8"
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between transition-[height] duration-300 ${
            transparent ? "h-[92px]" : "h-[70px]"
          }`}
        >
          {/* Left: Brand Logo */}
          <Link
            href={`/${locale}`}
            aria-label="DSC Confecções — Início"
            className={`relative flex items-center shrink-0 transition-[height] duration-300 ${
              transparent ? "h-[68px]" : "h-[46px]"
            }`}
          >
            <Image
              src="/images/brand/dsc-logo-light.webp"
              alt="DSC Confecções"
              width={160}
              height={150}
              sizes="160px"
              priority={hasPhotoHero}
              className={`h-full w-auto object-contain transition-opacity duration-300 ${
                transparent ? "opacity-100" : "opacity-0"
              }`}
            />
            <Image
              src="/images/brand/dsc-logo.webp"
              alt=""
              aria-hidden="true"
              width={160}
              height={150}
              sizes="160px"
              priority={!hasPhotoHero}
              className={`h-full w-auto object-contain absolute left-0 top-0 transition-opacity duration-300 ${
                transparent ? "opacity-0" : "opacity-100"
              }`}
            />
          </Link>

          {/* Right: Exact LASA Group minimalist action cluster ("Talk with us" + "Menu") */}
          <div className="flex items-center gap-6 sm:gap-9">
            <Link
              href={`/${locale}/contactos`}
              className={`hidden sm:inline-flex items-center text-[13px] tracking-[0.02em] px-5 py-2.5 rounded-full border transition-all duration-200 ${
                transparent
                  ? "border-white/45 text-white hover:bg-white hover:text-ink hover:border-white"
                  : "border-ink/25 text-ink hover:bg-ink hover:text-white hover:border-ink"
              }`}
            >
              {t.nav.cta}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={pt ? "Abrir menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-3.5 py-2 cursor-pointer group"
            >
              <span className="text-[13px] tracking-[0.03em] font-normal">
                Menu
              </span>
              <span className="flex flex-col gap-[5px] w-6" aria-hidden="true">
                <span
                  className={`block h-[1.5px] w-full transition-transform duration-300 group-hover:translate-x-0.5 ${
                    transparent ? "bg-white" : "bg-ink"
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 ml-auto transition-all duration-300 group-hover:w-full ${
                    transparent ? "bg-white" : "bg-ink"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* LASA-style Slide-Out Right Off-Canvas Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]"
            />

            <m.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.48, ease: LUXURY_EASE }}
              aria-label={pt ? "Menu de navegação" : "Navigation menu"}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-[520px] bg-[#0F141C] text-white flex flex-col justify-between px-8 sm:px-14 py-9 shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Link
                  href={`/${locale}`}
                  onClick={() => setMenuOpen(false)}
                  aria-label="DSC Confecções"
                >
                  <Image
                    src="/images/brand/dsc-logo-light.webp"
                    alt="DSC Confecções"
                    width={116}
                    height={108}
                    sizes="116px"
                    className="h-11 w-auto object-contain"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={pt ? "Fechar menu" : "Close menu"}
                  className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.18em] text-white/75 hover:text-white transition-colors cursor-pointer"
                >
                  <span>{pt ? "Fechar" : "Close"}</span>
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="my-auto py-8 flex flex-col gap-3">
                {navItems.map((item, idx) => {
                  const isActive =
                    item.key === "inicio"
                      ? pathname === `/${locale}` || pathname === `/${locale}/`
                      : pathname.startsWith(item.route);

                  return (
                    <m.div
                      key={item.key}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.06 + idx * 0.045,
                        duration: 0.45,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <Link
                        href={item.route}
                        onClick={() => setMenuOpen(false)}
                        className={`group flex items-center justify-between py-2 font-serif text-[32px] sm:text-[38px] leading-[1.15] transition-colors ${
                          isActive
                            ? "text-gold-light"
                            : "text-white/90 hover:text-gold-light"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-gold-light" />
                      </Link>
                    </m.div>
                  );
                })}
              </nav>

              {/* Drawer Footer: Language + Direct Contacts */}
              <div className="pt-6 border-t border-white/10 space-y-5">
                <div className="flex items-center gap-5 text-[12px] uppercase tracking-[0.16em]">
                  <Link
                    href={locale === "pt" ? pathname : switchedPath || "/pt"}
                    onClick={() => setMenuOpen(false)}
                    className={
                      locale === "pt"
                        ? "text-white font-medium underline underline-offset-4"
                        : "text-white/50 hover:text-white transition-colors"
                    }
                  >
                    Português
                  </Link>
                  <span className="text-white/25">/</span>
                  <Link
                    href={locale === "en" ? pathname : switchedPath || "/en"}
                    onClick={() => setMenuOpen(false)}
                    className={
                      locale === "en"
                        ? "text-white font-medium underline underline-offset-4"
                        : "text-white/50 hover:text-white transition-colors"
                    }
                  >
                    English
                  </Link>
                </div>

                <div className="text-[12px] text-white/55 font-light space-y-1">
                  <p>
                    {COMPANY.addressLine1}, {COMPANY.addressLine2}
                  </p>
                  <p className="flex flex-wrap gap-x-4 gap-y-1">
                    <a
                      href={COMPANY.phoneHref}
                      className="text-white/80 hover:text-white tabular-nums"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-white/80 hover:text-white"
                    >
                      {COMPANY.email}
                    </a>
                  </p>
                </div>
              </div>
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
