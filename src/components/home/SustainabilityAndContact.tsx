"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { getBlurDataUrl } from "@/data/blur-placeholders";
import { FadeIn, MaskedLine, SCROLL_SPRING } from "@/components/ui/Reveal";

export function SustainabilityAndContact({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale];
  const pt = locale === "pt";
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  // Starts framed smaller and smoothly expands to full-bleed width as the user scrolls down
  const frameScale = useTransform(smoothProgress, [0, 0.85], [0.82, 1]);
  const frameRadius = useTransform(smoothProgress, [0, 0.85], [18, 0]);
  const imageScale = useTransform(smoothProgress, [0, 0.9], [1.12, 1]);

  return (
    <div id="sustentabilidade" className="scroll-mt-16 bg-white">
      <section ref={sectionRef} className="w-full bg-white overflow-hidden">
        <m.div
          style={{ scale: frameScale, borderRadius: frameRadius }}
          className="relative h-[34svh] sm:h-[44svh] lg:h-[48svh] min-h-[240px] sm:min-h-[340px] max-h-[540px] w-full overflow-hidden bg-ink origin-center will-change-transform"
        >
          <m.div
            style={{ scale: imageScale }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/images/factory/home-vamos-falar.webp"
              alt={
                pt
                  ? "Detalhe de atoalhados e acabamentos têxteis produzidos na DSC em Roriz, Santo Tirso"
                  : "Detail of terry textiles and finishes manufactured at DSC in Roriz, Santo Tirso"
              }
              fill
              placeholder="blur"
              blurDataURL={getBlurDataUrl("/images/factory/home-vamos-falar.webp")}
              quality={88}
              sizes="100vw"
              className="object-cover object-center"
            />
          </m.div>

          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,34,53,0.22) 0%, rgba(14,34,53,0.45) 55%, rgba(14,34,53,0.84) 100%)",
            }}
          />

          <div
            id="contactos"
            className="scroll-mt-20 relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-6 sm:pb-12 lg:pb-16 flex flex-col justify-end"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
              <div className="max-w-2xl space-y-1.5 sm:space-y-3">
                <h2 className="font-serif text-white text-[23px] sm:text-[38px] lg:text-[48px] leading-[1.08] sm:leading-[1.06]">
                  <MaskedLine>{t.contactBand.title}</MaskedLine>
                </h2>
                <FadeIn delay={0.1}>
                  <p className="text-[13px] sm:text-[15px] lg:text-[16px] text-white/85 font-light leading-relaxed max-w-xl">
                    {t.contactBand.lead}
                  </p>
                </FadeIn>
              </div>

              <FadeIn delay={0.14} className="self-start md:self-auto">
                <Link
                  href={`/${locale}/contactos`}
                  className="btn-dsc-orange group inline-flex items-center gap-2 sm:gap-2.5 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-white text-ink text-[12px] sm:text-[13px] font-medium tracking-[0.015em] shadow-sm"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-[translate] duration-300 ease-out group-hover:translate-x-1"
                    strokeWidth={1.7}
                  />
                </Link>
              </FadeIn>
            </div>
          </div>
        </m.div>
      </section>
    </div>
  );
}
