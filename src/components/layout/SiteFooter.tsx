import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { FooterLocaleSwitcher } from "@/components/layout/FooterLocaleSwitcher";
import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="link-sweep text-[13px] sm:text-[14px] text-body hover:text-gold transition-colors duration-300"
    >
      {label}
    </Link>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  return (
    <footer className="bg-white text-body">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-14">
        {/* Clean Airy Architectural Grid - zero dividing lines, pure typographic hierarchy */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-9 sm:gap-x-10 sm:gap-y-12">
          {/* Col 1: Brand Identity */}
          <div className="col-span-2 lg:col-span-4 space-y-3.5 sm:space-y-4">
            <div className="flex items-center gap-3.5 lg:block lg:space-y-3">
              <Link href={`/${locale}`} className="inline-block shrink-0">
                <Image
                  src="/images/brand/dsc-confeccoes-logo-dark.webp"
                  alt="DSC Confecções"
                  width={150}
                  height={141}
                  className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
                />
              </Link>
              <div className="space-y-0.5 lg:space-y-0">
                <p className="font-serif text-[17px] sm:text-[19px] lg:text-[20px] leading-snug text-ink">
                  {COMPANY.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-muted/75 lg:hidden">
                  {pt ? "Portugal · Desde 1993" : "Portugal · Since 1993"}
                </p>
              </div>
            </div>
            <p className="text-[12.5px] sm:text-[14px] text-muted font-light leading-relaxed max-w-sm lg:max-w-xs">
              {t.footer.tagline}
            </p>
            <p className="hidden lg:block text-[11px] uppercase tracking-[0.22em] text-muted/75 pt-1">
              {pt ? "Portugal · Desde 1993" : "Portugal · Since 1993"}
            </p>
          </div>

          {/* Col 2: Navegação */}
          <div className="col-span-1 lg:col-span-2 space-y-3 sm:space-y-4">
            <h3 className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-gold font-medium">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 font-light">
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
          <div className="col-span-1 lg:col-span-3 space-y-3 sm:space-y-4 min-w-0">
            <h3 className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-gold font-medium">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-[12.5px] sm:text-[14px] font-light">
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
                  className="link-sweep text-ink hover:text-gold transition-colors duration-300 break-all sm:break-normal"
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

          {/* Col 4: Dados Legais & Políticas */}
          <div className="col-span-2 lg:col-span-3 grid grid-cols-2 gap-x-6 lg:block lg:space-y-4">
            <div className="space-y-2.5 sm:space-y-3.5">
              <h3 className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-gold font-medium">
                {pt ? "Dados Legais" : "Legal"}
              </h3>
              <div className="space-y-1.5 sm:space-y-2 text-[12.5px] sm:text-[14px] font-light">
                <p className="text-ink font-normal">{COMPANY.name}</p>
                <p className="text-muted">
                  {pt ? "Roriz, Santo Tirso · Portugal" : "Roriz, Santo Tirso · Portugal"}
                </p>
                <p className="text-muted">
                  {pt ? "Certificação ISO 9001" : "ISO 9001 Certified"}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 sm:space-y-3 lg:pt-1">
              <h3 className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-gold font-medium lg:hidden">
                {pt ? "Políticas" : "Policies"}
              </h3>
              <ul className="space-y-2 font-light">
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
              </ul>
            </div>
          </div>
        </div>

        {/* Clean Bottom Bar separated purely by whitespace */}
        <div className="mt-10 sm:mt-14 lg:mt-20 flex flex-col gap-3 md:grid md:grid-cols-3 md:items-baseline md:gap-4 text-[11px] sm:text-[12px] leading-none text-muted">
          {/* Left: Copyright */}
          <p className="text-left leading-relaxed md:leading-none">
            &copy; 2026 {COMPANY.name} {t.footer.rights}
          </p>

          {/* Mobile row: Developed by midi8 (left) + PT/EN & Top (right); Desktop: separate center + right slots */}
          <div className="flex items-baseline justify-between gap-4 md:contents">
            {/* Center on desktop: Desenvolvido por midi8 */}
            <p className="md:text-center text-body leading-none">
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

            {/* Right on desktop: PT / EN (preserves current route) + Topo */}
            <div className="flex items-baseline justify-end gap-4 sm:gap-6 leading-none">
              <FooterLocaleSwitcher locale={locale} />

              <a
                href="#hero-section"
                className="group inline-flex items-center gap-1.5 text-[11px] leading-none uppercase tracking-[0.2em] text-muted hover:text-gold transition-colors duration-300"
              >
                <span>{pt ? "Topo" : "Top"}</span>
                <ArrowUp
                  className="w-3.5 h-3.5 transition-[translate] duration-300 ease-out group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
