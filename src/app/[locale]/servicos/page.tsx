import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import { buildLocaleAlternates, normalizeLocale } from "@/i18n/locales";
import { FadeIn, ImageReveal, MaskedLine } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const pt = locale === "pt";
  return {
    title: pt ? "Serviços de Confeção Têxtil" : "Textile Confection Services",
    description: pt
      ? "A DSC presta serviços especializados de confeção dos artigos dos seus clientes, integrada na cadeia de valor com certificação ISO 9001."
      : "DSC provides specialized terry and home textile confection integrated directly into our clients' value chains under ISO 9001.",
    alternates: buildLocaleAlternates(locale, "/servicos"),
  };
}

async function ServicosContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";
  const t = DICTIONARY[locale].servicesSection;

  return (
    <main className="bg-white space-y-6 sm:space-y-8">
      <PageIntro
        title={pt ? "Serviços de confeção." : "Confection services."}
        subtitle={
          pt
            ? "Integrados na cadeia de valor dos nossos clientes"
            : "Integrated directly into our clients' value chain"
        }
        imageSrc="/images/hero/hero-servicos-linhas.webp"
        imageAlt={
          pt
            ? "Novelos e bobines de linha coloridas na unidade de confeção DSC em Roriz"
            : "Colored sewing thread spools at the DSC textile plant in Roriz"
        }
      />

      {/* Section 1: Swiss 2x2 Architectural Hairline Capability Grid */}
      <section id="conteudo" className="scroll-mt-20 py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-2xl mb-10 sm:mb-14 lg:mb-16">
            <h2 className="font-serif text-[28px] sm:text-[38px] md:text-[42px] lg:text-[48px] leading-[1.08] text-ink mb-4 sm:mb-5">
              <MaskedLine>
                {pt
                  ? "Capacidade produtiva dedicada em Roriz, Santo Tirso."
                  : "Dedicated manufacturing capacity in Roriz, Santo Tirso."}
              </MaskedLine>
            </h2>
            <FadeIn delay={0.08}>
              <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.75]">
                {pt
                  ? "Trabalhamos em parceria com marcas, distribuidores e unidades industriais têxteis, assegurando confeção cuidada em toalhas de banho, roupões, toalhas de praia, toalhas de mesa e artigos derivados."
                  : "We partner with brands, distributors, and textile mills to deliver consistent confection across bath towels, bathrobes, beach towels, table linen, and derivative products."}
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
            {t.items.map((item, idx) => (
              <FadeIn
                key={item.num}
                delay={idx * 0.06}
                className="group relative bg-white p-6 sm:p-8 lg:p-14 flex flex-col justify-center transition-colors duration-500 hover:bg-stone/45"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gold origin-left scale-x-0 transition-[scale] duration-600 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100"
                />
                <div className="space-y-2.5 sm:space-y-3.5 transition-[translate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-1">
                  <h3 className="font-serif text-[22px] sm:text-[26px] lg:text-[32px] leading-tight text-ink transition-colors duration-500 group-hover:text-gold">
                    {item.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.75]">
                    {item.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Staggered Asymmetric 7/5 Editorial Diptych */}
      <section className="py-14 sm:py-20 lg:py-28 bg-stone">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-7 sm:space-y-10">
              <ImageReveal className="aspect-[16/10] bg-ink" parallax={false}>
                <video
                  src="/videos/linha-dobragem-dsc.mp4"
                  poster="/images/factory/servicos-dobragem-poster.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={
                    pt
                      ? "Linha automática de dobragem de atoalhados na DSC em Roriz"
                      : "Automated terry towel folding line at DSC in Roriz"
                  }
                  className="w-full h-full object-cover object-center"
                />
              </ImageReveal>

              <FadeIn delay={0.1} className="max-w-xl space-y-3 sm:space-y-4">
                <h2 className="font-serif text-[26px] sm:text-[32px] lg:text-[38px] leading-[1.1] text-ink">
                  {pt
                    ? "Rigor certificado em cada encomenda."
                    : "Certified rigor in every order."}
                </h2>
                <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.75]">
                  {pt
                    ? "Cada encomenda é acompanhada segundo o nosso Sistema de Gestão da Qualidade certificado ISO 9001, com resposta pronta às solicitações e rigor no cumprimento dos requisitos de cliente."
                    : "Every order follows our ISO 9001 certified Quality Management System, combining prompt responsiveness with strict compliance."}
                </p>
              </FadeIn>
            </div>

            <div className="lg:col-span-5 lg:mt-16">
              <ImageReveal className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] bg-white">
                <Image
                  src="/images/factory/servicos-acabamento.webp"
                  alt={
                    pt
                      ? "Atoalhados prontos e organizados por encomenda na unidade fabril DSC"
                      : "Finished terry textiles organized by order at the DSC facility"
                  }
                  fill
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: High-Contrast Dark Atlantic Partnership Band */}
      <section className="py-16 sm:py-24 lg:py-32 bg-ink text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 text-center flex flex-col items-center">
          <h2 className="font-serif text-[26px] sm:text-[38px] lg:text-[52px] leading-[1.1] text-white max-w-3xl">
            <MaskedLine>
              {pt
                ? "Pretende subcontratar confeção ou desenvolver uma linha?"
                : "Looking for a reliable tailoring partner in Portugal?"}
            </MaskedLine>
          </h2>

          <FadeIn delay={0.1} className="mt-7 sm:mt-10">
            <Link
              href={`/${locale}/contactos`}
              className="btn-dsc-orange group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-ink text-[13px] font-medium tracking-[0.015em]"
            >
              <span>{pt ? "Fale Connosco" : "Talk With Us"}</span>
              <ArrowRight
                className="w-4 h-4 transition-[translate] duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}

export default function ServicosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <ServicosContent params={params} />
    </Suspense>
  );
}
