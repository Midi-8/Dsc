"use client";

import { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import type { Locale } from "@/i18n/locales";
import { LUXURY_EASE, SCROLL_SPRING } from "@/components/ui/Reveal";

export function HeroSection({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.06]);
  const contentY = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.78], [1, 0]);

  return (
    <section
      id="hero-section"
      ref={ref}
      className="relative h-[100svh] min-h-[540px] sm:min-h-[600px] lg:min-h-[620px] flex items-end pb-10 sm:pb-16 lg:pb-24 pt-24 sm:pt-36 lg:pt-44 bg-ink overflow-hidden"
    >
      <m.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="absolute -inset-[2%] transition-[translate,scale] duration-[1050ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-data-[menu-open=true]/shell:-translate-x-[2%] group-data-[menu-open=true]/shell:scale-[1.05]">
          <m.div
            initial={{ scale: 1.045, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="absolute inset-0 will-change-transform"
          >
            <div className="absolute inset-0 animate-hero-breathe">
              <picture className="block w-full h-full">
                <source
                  media="(max-width: 639px)"
                  srcSet="/images/hero/hero-palete-toalhas-mobile.webp"
                />
                <img
                  src="/images/hero/hero-palete-toalhas.webp"
                  alt={
                    pt
                      ? "Palete de atoalhados DSC pronta para expedição em Roriz, Santo Tirso"
                      : "DSC terry towel pallet ready for dispatch in Roriz, Santo Tirso"
                  }
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
              </picture>
            </div>
          </m.div>
          {/* Subtle bottom feather only for text legibility; upper & center hero stays natural */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,34,53,0) 0%, rgba(14,34,53,0) 58%, rgba(14,34,53,0.58) 100%)",
            }}
          />
        </div>
      </m.div>

      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 w-full will-change-transform"
      >
        <div className="max-w-3xl">
          <div className="overflow-hidden">
            <m.h1
              initial={{ y: "20%", opacity: 1 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.78, ease: LUXURY_EASE }}
              className="font-serif text-white drop-shadow-[0_2px_18px_rgba(14,34,53,0.45)] text-[32px] sm:text-[50px] md:text-[60px] lg:text-[80px] leading-[1.06] sm:leading-[1.03]"
            >
              {pt
                ? "Atoalhados feitos em Portugal."
                : "Terry textiles made in Portugal."}
            </m.h1>
          </div>

          <m.p
            initial={{ opacity: 0.6, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: LUXURY_EASE }}
            className="font-sans font-light text-white/90 drop-shadow-[0_1px_12px_rgba(14,34,53,0.45)] text-[14px] sm:text-[18px] lg:text-[22px] mt-3 sm:mt-5 tracking-[0.01em]"
          >
            {pt
              ? "Confeção têxtil desde 1993."
              : "Textile manufacturing since 1993."}
          </m.p>
        </div>
      </m.div>
    </section>
  );
}
