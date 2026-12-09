import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
import { buildLocaleAlternates, normalizeLocale } from "@/i18n/locales";
import { DrawLine, FadeIn, ImageReveal, MaskedLine } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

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
        imageAlt={pt ? "Corte e confeção" : "Cutting & confection"}
      />

      {/* LASA 50/50 Split */}
      <section id="conteudo" className="scroll-mt-20 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="px-6 sm:px-12 lg:px-20 py-20 lg:py-28 flex flex-col justify-center">
            <div className="max-w-xl space-y-5">
              <h2 className="font-serif text-[36px] sm:text-[46px] leading-[1.08] text-ink mb-6">
                <MaskedLine>
                  {pt
                    ? "Capacidade produtiva dedicada em Roriz, Santo Tirso."
                    : "Dedicated manufacturing capacity in Roriz, Santo Tirso."}
                </MaskedLine>
              </h2>
              <FadeIn delay={0.08} className="space-y-5">
                <p className="text-[15px] text-body font-light leading-[1.75]">
                  {pt
                    ? "Trabalhamos em parceria com marcas, distribuidores e unidades industriais têxteis, assegurando confeção cuidada em toalhas de banho, roupões, toalhas de praia, toalhas de mesa e artigos derivados."
                    : "We partner with brands, distributors, and textile mills to deliver consistent confection across bath towels, bathrobes, beach towels, table linen, and derivative products."}
                </p>
                <p className="text-[15px] text-body font-light leading-[1.75]">
                  {pt
                    ? "Cada encomenda é acompanhada segundo o nosso Sistema de Gestão da Qualidade certificado ISO 9001, com resposta pronta às solicitações e rigor no cumprimento dos requisitos de cliente."
                    : "Every order follows our ISO 9001 certified Quality Management System, combining prompt responsiveness with strict compliance."}
                </p>
              </FadeIn>
            </div>
          </div>

          <ImageReveal className="min-h-[420px] lg:min-h-full bg-stone">
            <ImagePlaceholder
              label={pt ? "Linhas e preparação" : "Threads & preparation"}
              hint="1200×1400"
            />
          </ImageReveal>
        </div>
      </section>

      {/* Numbered Services Matrix with drawing hairlines and calm stone hover */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {t.items.map((item, idx) => (
            <div key={item.num}>
              <DrawLine delay={idx * 0.05} />
              <FadeIn
                delay={idx * 0.05}
                className="py-9 px-4 -mx-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline transition-colors duration-500 hover:bg-stone/45"
              >
                <span className="lg:col-span-1 text-[12px] text-gold tabular-nums font-medium">
                  {item.num}
                </span>
                <h3 className="lg:col-span-4 font-serif text-[28px] text-ink">
                  {item.title}
                </h3>
                <p className="lg:col-span-7 text-[15px] text-body font-light leading-relaxed">
                  {item.detail}
                </p>
              </FadeIn>
            </div>
          ))}
          <DrawLine delay={0.22} />
        </div>
      </section>

      <section className="py-20 bg-stone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-serif text-[34px] sm:text-[44px] leading-tight text-ink">
              <MaskedLine>
                {pt
                  ? "Pretende subcontratar confeção ou desenvolver uma linha?"
                  : "Looking for a reliable tailoring partner in Portugal?"}
              </MaskedLine>
            </h2>
          </div>
          <Link
            href={`/${locale}/contactos`}
            className="btn-dsc-orange group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ink text-white text-[13px] font-medium tracking-[0.015em] self-start lg:self-auto"
          >
            <span>{pt ? "Fale Connosco" : "Talk With Us"}</span>
            <ArrowRight
              className="w-4 h-4 transition-[translate] duration-300 ease-out group-hover:translate-x-1"
              strokeWidth={1.7}
            />
          </Link>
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
