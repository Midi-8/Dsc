"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import type { Locale } from "@/i18n/locales";
import { LUXURY_EASE } from "@/components/ui/Reveal";

export function HeroSection({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <section
      id="hero-section"
      ref={ref}
      className="relative h-[100svh] min-h-[620px] flex items-end pb-16 sm:pb-24 pt-44 bg-ink overflow-hidden"
    >
      <m.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="absolute inset-0 transition-transform duration-[1050ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-data-[menu-open=true]/shell:-translate-x-[3%] group-data-[menu-open=true]/shell:scale-[1.04]">
          <div className="absolute inset-0 animate-hero-breathe">
            <Image
              src="/images/hero/hero-palete-toalhas.webp"
              alt={
                pt
                  ? "Palete de atoalhados DSC pronta para expedição em Roriz, Santo Tirso"
                  : "DSC terry towel pallet ready for dispatch in Roriz, Santo Tirso"
              }
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          {/* Minimal bottom feather only for text legibility; upper & center hero stays 100% natural */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,34,53,0) 0%, rgba(14,34,53,0) 58%, rgba(14,34,53,0.55) 100%)",
            }}
          />
        </div>
      </m.div>

      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 w-full will-change-transform"
      >
        <div className="max-w-3xl">
          <div className="overflow-hidden">
            <m.h1
              initial={{ y: "100%", opacity: 0.15 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.12, ease: LUXURY_EASE }}
              className="font-serif text-white drop-shadow-[0_2px_18px_rgba(14,34,53,0.45)] text-[44px] sm:text-[64px] lg:text-[80px] leading-[1.03]"
            >
              {pt
                ? "Atoalhados feitos em Portugal."
                : "Terry textiles made in Portugal."}
            </m.h1>
          </div>

          <m.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: LUXURY_EASE }}
            className="font-sans font-light text-white/90 drop-shadow-[0_1px_12px_rgba(14,34,53,0.45)] text-[18px] sm:text-[22px] mt-5 tracking-[0.01em]"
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
