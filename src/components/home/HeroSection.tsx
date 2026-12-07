"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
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
      className="relative h-[100svh] min-h-[620px] flex items-end pb-14 sm:pb-20 pt-32 bg-[#161B22] overflow-hidden"
    >
      <m.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero/hero.jpg"
          alt="Atoalhados DSC — confeção têxtil em Roriz, Santo Tirso"
          fill
          priority
          quality={82}
          sizes="100vw"
          className="object-cover object-center brightness-[0.68] contrast-[1.03]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,22,30,0.42) 0%, rgba(20,27,36,0.20) 45%, rgba(14,19,26,0.74) 100%)",
          }}
        />
      </m.div>

      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 w-full will-change-transform"
      >
        <div className="flex items-end justify-between gap-8">
          <div className="max-w-4xl">
            <div className="overflow-hidden">
              <m.h1
                initial={{ y: "100%", opacity: 0.15 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.95, delay: 0.12, ease: LUXURY_EASE }}
                className="font-serif text-white text-[42px] sm:text-[62px] lg:text-[78px] leading-[1.03]"
              >
                {pt
                  ? "Cada fio revela a arte do atoalhado português."
                  : "Every thread unveils the craft of Portuguese terry."}
              </m.h1>
            </div>

            <m.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: LUXURY_EASE }}
              className="font-serif text-white/85 text-[20px] sm:text-[26px] mt-5"
            >
              {pt
                ? "Desde 2001, para o futuro · Experiência desde 1993"
                : "Since 2001, to the future · Experience since 1993"}
            </m.p>
          </div>

          {/* LASA signature circular scroll-down trigger */}
          <m.a
            href="#quem-somos"
            aria-label={pt ? "Descer para explorar" : "Scroll down to explore"}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease: LUXURY_EASE }}
            className="hidden sm:flex shrink-0 w-16 h-16 rounded-full border border-white/50 text-white items-center justify-center hover:bg-white hover:text-ink hover:border-white transition-all duration-300"
          >
            <ArrowDown className="w-5 h-5" strokeWidth={1.3} />
          </m.a>
        </div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55, ease: LUXURY_EASE }}
          className="mt-10 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-white/65"
        >
          <span>Roriz, Santo Tirso - Portugal</span>
          <span className="tabular-nums">
            Domingos Silva &amp; Cunha, Lda. · ISO 9001
          </span>
        </m.div>
      </m.div>
    </section>
  );
}
