import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { FadeIn } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function ServicesShowcase({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale];
  const pt = locale === "pt";

  return (
    <section
      id="servicos"
      className="scroll-mt-16 bg-stone border-b border-line"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Full-bleed edge-to-edge factory craft placeholder */}
        <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-[680px] bg-beige-deep overflow-hidden order-2 lg:order-1">
          <ImagePlaceholder
            label={pt ? "Corte e acabamento" : "Cutting & finishing"}
            hint="1200×1400"
          />
        </div>

        {/* Right 50%: Confection Services + Sustainability Highlights */}
        <div className="px-6 sm:px-12 lg:px-20 xl:px-24 py-20 lg:py-28 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-xl">
            <FadeIn>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-5 font-medium">
                {pt
                  ? "SERVIÇOS & SUSTENTABILIDADE"
                  : "SERVICES & SUSTAINABILITY"}
              </p>
              <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.08] text-ink mb-6">
                {t.servicesSection.title}
              </h2>
              <p className="text-[15px] text-body font-light leading-[1.75] mb-10">
                {t.servicesSection.lead}
              </p>
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="border-t border-ink/15 divide-y divide-ink/15 mb-10"
            >
              {t.sustainabilitySection.metrics.map((item) => (
                <div
                  key={item.label}
                  className="py-5 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-4 font-serif text-[22px] sm:text-[25px] text-ink tabular-nums">
                    {item.figure}
                  </span>
                  <div className="col-span-8">
                    <p className="text-[13px] font-medium text-ink">
                      {item.label}
                    </p>
                    <p className="text-[13px] text-muted font-light leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </FadeIn>

            <FadeIn delay={0.14} className="flex flex-wrap items-center gap-8">
              <Link
                href={`/${locale}/servicos`}
                className="link-editorial text-[13px] uppercase tracking-[0.14em] text-ink font-medium group"
              >
                <span>{t.servicesSection.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/${locale}/qualidade-projetos`}
                className="link-editorial text-[13px] uppercase tracking-[0.14em] text-muted hover:text-ink font-medium group"
              >
                <span>{t.sustainabilitySection.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
