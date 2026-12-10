"use client";

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowUp, BookOpen, ExternalLink } from "lucide-react";
import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

const LIVRO_RECLAMACOES_URL = "https://www.livroreclamacoes.pt/inicio";
const TRIAVE_RAL_URL = "https://www.triave.pt/";

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="link-sweep text-[14px] text-body hover:text-gold transition-colors duration-300"
    >
      {label}
    </Link>
  );
}

function buildLocalizedHref(
  pathname: string,
  currentLocale: Locale,
  targetLocale: Locale,
  query: string
): string {
  const replaced = pathname.replace(
    new RegExp(`^/${currentLocale}(?=/|$)`),
    `/${targetLocale}`
  );
  const basePath = replaced.startsWith(`/${targetLocale}`)
    ? replaced
    : `/${targetLocale}`;
  return query ? `${basePath}?${query}` : basePath;
}

function FooterLocaleLinks({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const pt = locale === "pt";

  const ptHref = buildLocalizedHref(pathname, locale, "pt", query);
  const enHref = buildLocalizedHref(pathname, locale, "en", query);

  return (
    <>
      <Link
        href={ptHref}
        aria-label="Português"
        aria-current={pt ? "page" : undefined}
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
        href={enHref}
        aria-label="English"
        aria-current={!pt ? "page" : undefined}
        className={`pb-[2px] border-b transition-colors duration-200 ${
          !pt
            ? "text-ink font-medium border-gold"
            : "text-muted border-transparent hover:text-gold"
        }`}
      >
        EN
      </Link>
    </>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  return (
    <footer className="bg-white text-body border-t border-line">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12">
        {/* 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 sm:gap-10 pb-10 sm:pb-14 lg:pb-16">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4 sm:space-y-5">
            <div className="space-y-2.5 sm:space-y-3">
              <Link
                href={`/${locale}`}
                aria-label={pt ? "DSC Confecções — Início" : "DSC Confecções — Home"}
                className="inline-block"
              >
                <Image
                  src="/images/brand/dsc-confeccoes-logo-dark.webp"
                  alt="DSC Confecções"
                  width={150}
                  height={141}
                  sizes="150px"
                  loading="lazy"
                  className="h-11 sm:h-13 lg:h-14 w-auto object-contain"
                />
              </Link>
              <p className="font-serif text-[18px] sm:text-[20px] leading-snug text-ink">
                {COMPANY.name}
              </p>
            </div>
            <p className="text-[13px] sm:text-[14px] text-muted font-light leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted/80">
              {pt ? "PORTUGAL · DESDE 1993" : "PORTUGAL · SINCE 1993"}
            </p>
          </div>

          {/* Col 2: Navegação */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink font-medium">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 font-light">
              <li>
                <FooterLink href={`/${locale}`} label={t.nav.home} />
              </li>
              <li>
                <FooterLink
                  href={`/${locale}/quem-somos`}
                  label={t.nav.about}
                />
              </li>
              <li>
                <FooterLink
                  href={`/${locale}/servicos`}
                  label={t.nav.services}
                />
              </li>
              <li>
                <FooterLink
                  href={`/${locale}/qualidade-projetos`}
                  label={t.nav.quality}
                />
              </li>
              <li>
                <FooterLink
                  href={`/${locale}/contactos`}
                  label={t.nav.contact}
                />
              </li>
            </ul>
          </div>

          {/* Col 3: Contactos */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink font-medium">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px] font-light">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="link-sweep text-ink hover:text-gold transition-colors duration-300 tabular-nums"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="link-sweep text-ink hover:text-gold transition-colors duration-300"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="pt-1 text-muted leading-relaxed">
                {COMPANY.addressLine1}
                <br />
                {COMPANY.addressLine2}
              </li>
            </ul>
          </div>

          {/* Col 4: Dados Legais */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink font-medium">
              {pt ? "Dados Legais" : "Legal"}
            </h3>
            <div className="space-y-2 text-[14px] font-light">
              <p className="text-ink font-medium">{COMPANY.name}</p>
              <p className="text-muted leading-relaxed">
                {pt ? "Sede: " : "HQ: "}
                {COMPANY.addressLine1}, {COMPANY.addressLine2}
              </p>
              <p className="text-muted">
                {pt ? "Certificação ISO 9001" : "ISO 9001 Certified"}
              </p>
            </div>
            <ul className="pt-2 space-y-2 font-light">
              <li>
                <FooterLink
                  href={`/${locale}/privacidade`}
                  label={pt ? "Política de Privacidade" : "Privacy Policy"}
                />
              </li>
              <li>
                <FooterLink
                  href={`/${locale}/cookies`}
                  label={pt ? "Política de Cookies" : "Cookies Policy"}
                />
              </li>
              {/* ManageCookiesButton kept in src/components/legal/ManageCookiesButton.tsx if needed later */}
              <li className="pt-1">
                <a
                  href={LIVRO_RECLAMACOES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    pt
                      ? "Livro de Reclamações Eletrónico (abre numa nova janela)"
                      : "Electronic Complaints Book (opens in a new tab)"
                  }
                  className="inline-flex items-center gap-2 text-[13px] text-ink hover:text-gold transition-colors duration-300"
                >
                  <BookOpen
                    className="w-3.5 h-3.5 shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="link-sweep">
                    {pt
                      ? "Livro de Reclamações Eletrónico"
                      : "Electronic Complaints Book"}
                  </span>
                  <ExternalLink
                    className="w-3 h-3 text-muted shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>

            <p className="pt-2 text-[12px] text-muted font-light leading-relaxed">
              {pt
                ? "Resolução Alternativa de Litígios (RAL): "
                : "Alternative Dispute Resolution (ADR): "}
              <a
                href={TRIAVE_RAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  pt
                    ? "TRIAVE – Centro de Arbitragem de Conflitos de Consumo do Ave, Tâmega e Sousa (abre numa nova janela)"
                    : "TRIAVE – Ave, Tâmega and Sousa Consumer Arbitration Center (opens in a new tab)"
                }
                className="underline decoration-line underline-offset-4 text-ink/85 hover:text-gold transition-colors"
              >
                {pt
                  ? "TRIAVE – Centro de Arbitragem de Conflitos de Consumo do Ave, Tâmega e Sousa"
                  : "TRIAVE – Ave, Tâmega & Sousa Consumer Arbitration Center"}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Hairline Divider + 3-Slot Bottom Bar */}
        <div className="pt-6 sm:pt-7 border-t border-line grid grid-cols-1 md:grid-cols-3 md:items-baseline gap-3.5 sm:gap-4 text-[12px] leading-none text-muted">
          {/* Left: Copyright */}
          <p className="text-center md:text-left leading-none">
            &copy; 2026 {COMPANY.name} {t.footer.rights}
          </p>

          {/* Center: Desenvolvido por midi8 */}
          <p className="text-center text-body leading-none">
            {pt ? "Desenvolvido por " : "Developed by "}
            <a
              href="https://midi8.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep pb-0! after:-bottom-[2px]! text-ink hover:text-gold font-medium transition-colors duration-300"
            >
              midi8
            </a>
          </p>

          {/* Right: PT / EN + Topo */}
          <div className="flex items-baseline justify-center md:justify-end gap-6 leading-none">
            <span className="inline-flex items-baseline gap-2 text-[11px] leading-none tracking-[0.18em] uppercase">
              <Suspense
                fallback={
                  <>
                    <Link href="/pt" aria-label="Português">
                      PT
                    </Link>
                    <span className="text-ink/20" aria-hidden="true">
                      /
                    </span>
                    <Link href="/en" aria-label="English">
                      EN
                    </Link>
                  </>
                }
              >
                <FooterLocaleLinks locale={locale} />
              </Suspense>
            </span>

            <a
              href="#hero-section"
              aria-label={pt ? "Voltar ao topo" : "Back to top"}
              className="group inline-flex items-center gap-1.5 text-[11px] leading-none uppercase tracking-[0.2em] text-muted hover:text-ink transition-colors duration-300"
            >
              <span>{pt ? "Topo" : "Top"}</span>
              <ArrowUp
                aria-hidden="true"
                className="w-3.5 h-3.5 transition-[translate] duration-300 ease-out group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
