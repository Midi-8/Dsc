import { ArrowDown } from "lucide-react";
import { FadeIn, MaskedLine } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function PageIntro({
  title,
  subtitle,
  imageAlt = "DSC Têxteis - Roriz, Santo Tirso",
  scrollTarget = "#conteudo",
}: {
  title: string;
  subtitle: string;
  imageAlt?: string;
  scrollTarget?: string;
}) {
  return (
    <section
      id="hero-section"
      className="relative h-[66svh] min-h-[500px] max-h-[680px] flex items-end pb-14 sm:pb-20 pt-44 bg-ink overflow-hidden"
    >
      <ImagePlaceholder
        tone="dark"
        label={imageAlt}
        hint="Foto de cabeçalho · 1920×1080"
        className="items-start pt-40"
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

        {/* Circular scroll-down button with vertical dual-arrow drop-through */}
        <a
          href={scrollTarget}
          aria-label="Descer para conteúdo"
          className="group relative hidden sm:flex shrink-0 w-14 h-14 rounded-full border border-white/45 text-white items-center justify-center overflow-hidden transition-[background-color,border-color,color,scale] duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-105 hover:bg-gold hover:border-gold hover:text-white active:scale-95"
        >
          <ArrowDown
            className="w-5 h-5 transition-[translate,opacity] duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-7 group-hover:opacity-0"
            strokeWidth={1.4}
          />
          <ArrowDown
            className="w-5 h-5 absolute -translate-y-7 opacity-0 transition-[translate,opacity] duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 group-hover:opacity-100"
            strokeWidth={1.4}
          />
        </a>
      </div>
    </section>
  );
}
