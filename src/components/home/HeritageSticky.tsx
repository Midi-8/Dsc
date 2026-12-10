import Image from "next/image";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { getBlurDataUrl } from "@/data/blur-placeholders";
import {
  CountUp,
  FadeIn,
  ImageReveal,
  MaskedLine,
} from "@/components/ui/Reveal";
import { EditorialLink } from "@/components/ui/EditorialLink";

export function HeritageSticky({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale].heritage;
  const pt = locale === "pt";

  return (
    <section id="quem-somos" className="scroll-mt-16 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Editorial intro + animated counter */}
        <div className="px-5 sm:px-10 lg:px-20 xl:px-24 py-10 sm:py-20 lg:py-28 flex flex-col justify-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-[23px] sm:text-[38px] md:text-[44px] lg:text-[52px] leading-[1.1] sm:leading-[1.08] text-ink mb-3.5 sm:mb-7">
              <MaskedLine>
                {pt
                  ? "Tradição & inovação de mãos dadas."
                  : "Tradition & innovation walking hand in hand."}
              </MaskedLine>
            </h2>

            <FadeIn delay={0.08}>
              <p className="text-[13.5px] sm:text-[15px] lg:text-[16px] text-body font-light leading-[1.7] sm:leading-[1.75] mb-6 sm:mb-12">
                {t.lead}
              </p>
            </FadeIn>

            <FadeIn
              delay={0.14}
              className="grid grid-cols-2 gap-5 sm:gap-10 lg:gap-12 mb-6 sm:mb-12 text-center sm:text-left"
            >
              <div>
                <p className="font-serif text-[28px] sm:text-[46px] lg:text-[64px] leading-none text-ink tabular-nums">
                  <CountUp to={30} suffix="+" />
                </p>
                <p className="text-[11.5px] sm:text-[13px] text-muted font-light mt-1.5 sm:mt-2">
                  {pt ? "Anos de experiência" : "Years of experience"}
                </p>
              </div>
              <div>
                <p className="font-serif text-[28px] sm:text-[46px] lg:text-[64px] leading-none text-ink tabular-nums">
                  ISO 9001
                </p>
                <p className="text-[11.5px] sm:text-[13px] text-muted font-light mt-1.5 sm:mt-2">
                  {pt ? "Qualidade certificada" : "Certified quality"}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="flex justify-center sm:block">
              <EditorialLink href={`/${locale}/quem-somos`} label={t.cta} />
            </FadeIn>
          </div>
        </div>

        {/* Right 50%: Curtain reveal + discreet scroll parallax */}
        <ImageReveal className="aspect-[16/11] sm:aspect-auto sm:min-h-[420px] md:min-h-[480px] lg:min-h-[680px] bg-stone">
          <Image
            src="/images/factory/home-corte-dsc.webp"
            alt={
              pt
                ? "Corte de atoalhados na unidade fabril da DSC em Roriz, Santo Tirso"
                : "Terry cloth cutting at the DSC factory in Roriz, Santo Tirso"
            }
            fill
            placeholder="blur"
            blurDataURL={getBlurDataUrl("/images/factory/home-corte-dsc.webp")}
            quality={88}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[65%_center]"
          />
        </ImageReveal>
      </div>
    </section>
  );
}
