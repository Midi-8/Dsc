"use client";

import { useRef } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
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

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <section
      id="hero-section"
      ref={ref}
      className="relative h-[100svh] min-h-[620px] flex items-end pb-16 sm:pb-24 pt-44 bg-ink overflow-hidden transition-[height,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[menu-open=true]/shell:md:h-[86vh] group-data-[menu-open=true]/shell:md:min-h-0 group-data-[menu-open=true]/shell:md:pb-14"
    >
      <m.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <ImagePlaceholder
          tone="dark"
          label={pt ? "Foto principal (hero)" : "Main photo (hero)"}
          hint="1920×1080"
          className="items-start pt-44"
        />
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
              className="font-serif text-white text-[44px] sm:text-[64px] lg:text-[80px] leading-[1.03]"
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
            className="font-sans font-light text-white/80 text-[18px] sm:text-[22px] mt-5 tracking-[0.01em]"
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
