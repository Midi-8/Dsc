import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { FadeIn } from "@/components/ui/Reveal";

export function SustainabilityAndContact({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  const marqueeText = pt
    ? "orgulhosamente feito em Portugal ."
    : "proudly made in Portugal .";

  return (
    <div id="sustentabilidade" className="scroll-mt-16 bg-white">
      {/* LASA signature giant continuous typographic marquee */}
      <section
        aria-label={marqueeText}
        className="py-14 sm:py-20 overflow-hidden bg-white select-none"
      >
        <div className="animate-lasa-marquee whitespace-nowrap">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className="font-sans font-light text-[48px] sm:text-[78px] lg:text-[112px] leading-none tracking-[-0.03em] text-ink px-8"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </section>

      {/* Wide architectural factory image banner (mirrors LASA building banner before footer) */}
      <section className="relative h-[44svh] min-h-[320px] max-h-[520px] w-full overflow-hidden bg-stone">
        <Image
          src="/images/factory/real_toalhas_empilhadas.jpg"
          alt={
            pt
              ? "Atoalhados acabados na unidade fabril da DSC em Roriz, Santo Tirso"
              : "Finished terry textiles at the DSC factory in Roriz, Santo Tirso"
          }
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(17,24,34,0.12) 0%, rgba(17,24,34,0.68) 100%)",
          }}
        />

        <div
          id="contactos"
          className="scroll-mt-20 relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 flex flex-col justify-end"
        >
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/75 mb-3">
                {pt ? "VAMOS FALAR" : "LET'S TALK"}
              </p>
              <h2 className="font-serif text-white text-[34px] sm:text-[48px] leading-[1.06] max-w-2xl">
                {t.contactBand.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href={`/${locale}/contactos`}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white text-ink text-[13px] tracking-[0.04em] hover:bg-gold hover:text-white transition-colors duration-200"
              >
                <span>{t.nav.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="text-[14px] text-white/90 hover:text-white tabular-nums underline underline-offset-4"
              >
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
