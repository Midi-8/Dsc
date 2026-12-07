import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { FadeIn } from "@/components/ui/Reveal";

export function HeritageSticky({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale].heritage;
  const pt = locale === "pt";

  return (
    <section
      id="quem-somos"
      className="scroll-mt-16 bg-white border-b border-line"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: LASA editorial intro + giant minimalist stats */}
        <div className="px-6 sm:px-12 lg:px-20 xl:px-24 py-20 lg:py-28 flex flex-col justify-center">
          <div className="max-w-xl">
            <FadeIn>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-5 font-medium">
                {t.eyebrow}
              </p>
              <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.08] text-ink mb-7">
                {pt
                  ? "Tradição & inovação de mãos dadas."
                  : "Tradition & innovation walking hand in hand."}
              </h2>
              <p className="text-[15px] sm:text-[16px] text-body font-light leading-[1.75] mb-12">
                {t.lead}
              </p>
            </FadeIn>

            {/* LASA signature big stats row */}
            <FadeIn
              delay={0.1}
              className="grid grid-cols-2 gap-8 sm:gap-12 py-9 border-y border-line mb-10"
            >
              <div>
                <p className="font-serif text-[52px] sm:text-[64px] leading-none text-ink tabular-nums">
                  30+
                </p>
                <p className="text-[13px] text-muted font-light mt-2.5">
                  {pt ? "Anos de experiência" : "Years of experience"}
                </p>
              </div>
              <div>
                <p className="font-serif text-[52px] sm:text-[64px] leading-none text-ink tabular-nums">
                  ISO 9001
                </p>
                <p className="text-[13px] text-muted font-light mt-2.5">
                  {pt ? "Qualidade certificada" : "Certified quality"}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.16}>
              <Link
                href={`/${locale}/quem-somos`}
                className="link-editorial text-[13px] uppercase tracking-[0.14em] text-ink font-medium group"
              >
                <span>{t.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>
        </div>

        {/* Right 50%: Full-bleed edge-to-edge factory photograph */}
        <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-[680px] bg-stone overflow-hidden">
          <Image
            src="/images/factory/real_linha_confecao.jpg"
            alt={
              pt
                ? "Linha de confeção especializada DSC em Roriz, Santo Tirso"
                : "DSC specialized textile manufacturing line in Roriz, Santo Tirso"
            }
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
