import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { FadeIn, MaskedLine } from "@/components/ui/Reveal";

export function PageIntro({
  title,
  subtitle,
  imageSrc = "/images/factory/real_inspecao_fabrica.jpg",
  imageAlt = "DSC Têxteis — Roriz, Santo Tirso",
  scrollTarget = "#conteudo",
}: {
  title: string;
  subtitle: string;
  imageSrc?: string;
  imageAlt?: string;
  scrollTarget?: string;
}) {
  return (
    <section
      id="hero-section"
      className="relative h-[66svh] min-h-[460px] max-h-[680px] flex items-end pb-14 sm:pb-20 pt-32 bg-[#171C24] overflow-hidden"
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center brightness-[0.68] contrast-[1.03]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,22,30,0.45) 0%, rgba(20,27,36,0.28) 45%, rgba(14,19,26,0.72) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 w-full flex items-end justify-between gap-8">
        <div className="max-w-3xl">
          <h1 className="font-serif text-white text-[40px] sm:text-[56px] lg:text-[66px] leading-[1.05]">
            <MaskedLine>{title}</MaskedLine>
          </h1>
          <FadeIn delay={0.18}>
            <p className="font-serif text-white/85 text-[19px] sm:text-[23px] mt-4">
              {subtitle}
            </p>
          </FadeIn>
        </div>

        {/* LASA signature circular scroll-down button */}
        <a
          href={scrollTarget}
          aria-label="Descer para conteúdo"
          className="hidden sm:flex shrink-0 w-14 h-14 rounded-full border border-white/50 text-white items-center justify-center hover:bg-white hover:text-ink hover:border-white transition-all duration-300"
        >
          <ArrowDown className="w-5 h-5" strokeWidth={1.3} />
        </a>
      </div>
    </section>
  );
}
