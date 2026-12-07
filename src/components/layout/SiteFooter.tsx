import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  return (
    <footer className="bg-white text-body border-t-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16">
          {/* Col 1: Brand Mark */}
          <div className="lg:col-span-4 space-y-4">
            <Link href={`/${locale}`} className="inline-block">
              <Image
                src="/images/brand/dsc-logo.webp"
                alt="DSC Confecções"
                width={132}
                height={124}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-[13px] font-medium text-ink">{COMPANY.name}</p>
            <p className="text-[13px] text-muted font-light leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          {/* Col 2: Legal & Institutional (mirrors LASA Footer Col 2) */}
          <div className="lg:col-span-3 space-y-2.5 text-[14px] font-light">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted mb-4 font-medium">
              {t.footer.instTitle}
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={`/${locale}/privacidade`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {pt ? "Política de Privacidade" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/cookies`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {pt ? "Política de Cookies" : "Cookies Policy"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/quem-somos#qualidade`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {t.footer.qualityLink}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/qualidade-projetos`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {pt ? "Projetos Cofinanciados" : "EU Co-Funded Projects"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation & Language Switcher (mirrors LASA Footer Col 3) */}
          <div className="lg:col-span-2 space-y-2.5 text-[14px] font-light">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted mb-4 font-medium">
              {t.footer.navTitle}
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={`/${locale}/quem-somos`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/produtos`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.products}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/servicos`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contactos`}
                  className="text-ink/80 hover:text-ink hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>

            <div className="pt-4 flex items-center gap-3 text-[12px]">
              <Link
                href="/pt"
                className={
                  pt
                    ? "text-ink font-medium underline underline-offset-4"
                    : "text-muted hover:text-ink transition-colors"
                }
              >
                Português
              </Link>
              <span className="text-line">/</span>
              <Link
                href="/en"
                className={
                  !pt
                    ? "text-ink font-medium underline underline-offset-4"
                    : "text-muted hover:text-ink transition-colors"
                }
              >
                English
              </Link>
            </div>
          </div>

          {/* Col 4: Direct Contact Details */}
          <div className="lg:col-span-3 space-y-2.5 text-[14px] font-light">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted mb-4 font-medium">
              {t.footer.contactTitle}
            </p>
            <p className="text-ink/85 leading-relaxed">
              {COMPANY.addressLine1}
              <br />
              {COMPANY.addressLine2}
              <br />
              {COMPANY.country}
            </p>
            <p className="pt-1">
              <a
                href={COMPANY.phoneHref}
                className="text-ink font-normal hover:underline underline-offset-4 tabular-nums"
              >
                {COMPANY.phoneDisplay}
              </a>
              <br />
              <span className="text-[11px] text-muted">
                ({t.contactBand.phoneNote})
              </span>
            </p>
            <p>
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-ink font-normal hover:underline underline-offset-4"
              >
                {COMPANY.email}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-muted">
          <p>
            &copy; 2026 {COMPANY.name} — {t.footer.rights}
          </p>
          <p>Roriz, Santo Tirso · Made in Portugal</p>
        </div>
      </div>
    </footer>
  );
}
