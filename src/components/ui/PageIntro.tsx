"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";

const HERO_BLUR_MAP: Record<string, string> = {
  "/images/hero/hero-quem-somos.webp":
    "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADwAQCdASoQAAkAAwBSJYwBTAAtarNL8/AA/t22G7nCokwwO9tw13LVfbXbHInNyXHVpRk11nxSvNPUxaz1gr/2kSUy+gVZ8KpoFzlN/BFJKcxnQAA=",
  "/images/hero/hero-servicos-linhas.webp":
    "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAQCdASoQAAkAAwBSJZwAAueGz+X8YAD+8YIMvPlx6VPRdJgrgQ0BW/4sGTuAmyO3nP/JxIkZdRGdczukTsVy2GGFWg3lptzA3/7XqgREgQAA",
  "/images/hero/hero-certificacoes.webp":
    "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoQAAkAAwBSJZwAAud+jCI64AD++U6rpb0oSR445S2YmpZYzg8VoJCEPkabnTzisbWaQlVJR8GtCPD3x0CAAA==",
  "/images/hero/hero-contactos.webp":
    "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoQAAkAAwBSJZwCdAEO7EwIgAD+sj8A2Fl1SPCQCUViqL36yOi4QXsxXJAudL5Ocevus3Q2AzRIwK2dDp0h5xz4QAA=",
  "/images/hero/hero-privacidade.webp":
    "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADQAQCdASoQAAkAAwBSJaQAAxUuWgSr8AD+7y4qgbK6TJ7TBIkvJ0Qf7UN1SugM4MymoAAA",
  "/images/hero/hero-cookies-producao.webp":
    "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAQCdASoQAAkAAwBSJbACdACTbu3AAP4f7P4ic7kurLcE5Ndlvnjpis2Bz1kvWLcgKnOs4aMJxbEkb6KLZMpEqRsLTxNjvJi7rS6S0BJfydAAAAA=",
};

export function PageIntro({
  title,
  subtitle,
  imageAlt = "DSC Têxteis - Roriz, Santo Tirso",
  imageSrc,
  blurDataURL,
  topScrim = false,
}: {
  title: string;
  subtitle: string;
  imageAlt?: string;
  imageSrc?: string;
  blurDataURL?: string;
  topScrim?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const resolvedBlur =
    blurDataURL ?? (imageSrc ? HERO_BLUR_MAP[imageSrc] : undefined);

  return (
    <section
      id="hero-section"
      ref={ref}
      className="relative h-[100svh] min-h-[540px] sm:min-h-[600px] lg:min-h-[620px] flex items-end pb-12 sm:pb-16 lg:pb-24 pt-28 sm:pt-36 lg:pt-44 bg-ink overflow-hidden"
    >
      <m.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="absolute -inset-[2%] transition-[translate,scale] duration-[1050ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-data-[menu-open=true]/shell:-translate-x-[2%] group-data-[menu-open=true]/shell:scale-[1.05]">
          <div className="absolute inset-0 animate-hero-breathe">
            {imageSrc && (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                preload
                placeholder={resolvedBlur ? "blur" : "empty"}
                blurDataURL={resolvedBlur}
                quality={82}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: topScrim
                ? "linear-gradient(180deg, rgba(14,34,53,0.46) 0%, rgba(14,34,53,0.12) 26%, rgba(14,34,53,0) 54%, rgba(14,34,53,0.62) 100%)"
                : "linear-gradient(180deg, rgba(14,34,53,0.16) 0%, rgba(14,34,53,0) 24%, rgba(14,34,53,0) 56%, rgba(14,34,53,0.6) 100%)",
            }}
          />
        </div>
      </m.div>

      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 w-full will-change-transform"
      >
        <div className="max-w-3xl">
          <h1 className="font-serif text-white drop-shadow-[0_2px_18px_rgba(14,34,53,0.45)] text-[34px] sm:text-[50px] md:text-[60px] lg:text-[80px] leading-[1.06] sm:leading-[1.03]">
            {title}
          </h1>

          <p className="font-sans font-light text-white/90 drop-shadow-[0_1px_12px_rgba(14,34,53,0.45)] text-[15px] sm:text-[18px] lg:text-[22px] mt-3.5 sm:mt-5 tracking-[0.01em]">
            {subtitle}
          </p>
        </div>
      </m.div>
    </section>
  );
}
