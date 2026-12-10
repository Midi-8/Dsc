import Image from "next/image";
import type { Locale } from "@/i18n/locales";
import { getBlurDataUrl } from "@/data/blur-placeholders";
import { FadeIn, ImageReveal, MaskedLine } from "@/components/ui/Reveal";
import { EditorialLink } from "@/components/ui/EditorialLink";

export function SustainabilitySplit({ locale }: { locale: Locale }) {
  const pt = locale === "pt";

  const pillars = pt
    ? [
        "UPAC & Armazenamento",
        "Frota Interna Elétrica",
        "Certificação ISO 9001",
      ]
    : [
        "Solar UPAC & Storage",
        "Electric Internal Fleet",
        "ISO 9001 Certification",
      ];

  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Curtain reveal + discreet scroll parallax */}
        <ImageReveal className="aspect-[16/11] sm:aspect-auto sm:min-h-[420px] md:min-h-[480px] lg:min-h-[680px] bg-stone order-2 lg:order-1">
          <Image
            src="/images/factory/home-unidade-fabril.webp"
            alt={
              pt
                ? "Linha de confeção e equipa especializada na unidade fabril da DSC em Roriz, Santo Tirso"
                : "Confection line and specialized team at the DSC factory in Roriz, Santo Tirso"
            }
            fill
            placeholder="blur"
            blurDataURL={getBlurDataUrl("/images/factory/home-unidade-fabril.webp")}
            quality={88}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </ImageReveal>

        {/* Right 50%: Certifications & Sustainability editorial block */}
        <div className="px-5 sm:px-10 lg:px-20 xl:px-24 py-10 sm:py-20 lg:py-28 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-xl">
            <h2 className="font-serif text-[23px] sm:text-[38px] md:text-[44px] lg:text-[52px] leading-[1.1] sm:leading-[1.08] text-ink mb-3.5 sm:mb-7">
              <MaskedLine>
                {pt
                  ? "Qualidade certificada, produção mais limpa."
                  : "Certified quality, cleaner production."}
              </MaskedLine>
            </h2>

            <FadeIn delay={0.08}>
              <p className="text-[13.5px] sm:text-[15px] lg:text-[16px] text-body font-light leading-[1.7] sm:leading-[1.75] mb-5 sm:mb-10">
                {pt
                  ? "A modernização da unidade fabril em Roriz une o Sistema de Gestão da Qualidade ISO 9001 à transição energética - com produção e armazenamento de energia solar (UPAC) e frota interna elétrica."
                  : "The modernization of our Roriz facility unites our ISO 9001 Quality Management System with clean energy transition - combining solar self-consumption with battery storage (UPAC) and an electric internal fleet."}
              </p>
            </FadeIn>

            <ul className="space-y-2 sm:space-y-3.5 mb-6 sm:mb-12">
              {pillars.map((title, idx) => (
                <li key={title}>
                  <FadeIn delay={0.08 + idx * 0.05}>
                    <span className="font-serif text-[17px] sm:text-[23px] lg:text-[26px] text-ink leading-snug">
                      {title}
                    </span>
                  </FadeIn>
                </li>
              ))}
            </ul>

            <FadeIn delay={0.22}>
              <EditorialLink
                href={`/${locale}/qualidade-projetos`}
                label={pt ? "Certificações" : "Certifications"}
              />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
