import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FUNDED_PROJECTS } from "@/data/company";
import { normalizeLocale } from "@/i18n/locales";
import { FadeIn } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const pt = normalizeLocale((await params).locale) === "pt";
  return {
    title: pt
      ? "Sustentabilidade & Projetos Cofinanciados"
      : "Sustainability & Co-Funded Projects",
    description: pt
      ? "Descarbonização industrial (UPAC solar e frota elétrica), certificação ISO 9001 e projetos cofinanciados pela União Europeia na DSC."
      : "Industrial decarbonization (solar UPAC and electric fleet), ISO 9001 certification, and EU co-funded projects at DSC.",
  };
}

async function QualidadeProjetosContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";

  return (
    <main className="bg-white">
      {/* Mirrors LASA /sustainability/ hero */}
      <PageIntro
        title={
          pt
            ? "Mais do que uma palavra, um conjunto de ações."
            : "More than a word, an intake of actions."
        }
        subtitle={
          pt
            ? "Energia solar, mobilidade elétrica e certificação ISO 9001"
            : "Solar energy, electric logistics, and ISO 9001 certification"
        }
        imageSrc="/images/factory/real_carrinhos_toalhas.jpg"
        imageAlt="Sustentabilidade e processos DSC em Roriz"
      />

      {/* LASA /sustainability/ Section 2: 50/50 PROCESSES split */}
      <section
        id="conteudo"
        className="scroll-mt-20 border-b border-line bg-white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="px-6 sm:px-12 lg:px-20 py-20 lg:py-28 flex flex-col justify-center">
            <div className="max-w-xl">
              <FadeIn>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-5 font-medium">
                  {pt ? "PROCESSOS" : "PROCESSES"}
                </p>
                <h2 className="font-serif text-[36px] sm:text-[46px] leading-[1.08] text-ink mb-6">
                  {pt
                    ? "Sustentabilidade e processos industriais."
                    : "Sustainability and industrial processes."}
                </h2>
                <p className="text-[15px] text-body font-light leading-[1.75] mb-10">
                  {pt
                    ? "Investimos de forma concreta na transição energética da nossa unidade fabril em Roriz — com produção e armazenamento de energia solar (UPAC), substituição de empilhadores fósseis por equipamentos elétricos e certificação ISO 9001."
                    : "We make tangible investments in the energy transition of our Roriz facility — spanning solar self-consumption with storage (UPAC), electric internal logistics, and ISO 9001 certification."}
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <Link
                  href={`/${locale}/quem-somos#qualidade`}
                  className="link-editorial text-[13px] uppercase tracking-[0.14em] text-ink font-medium group"
                >
                  <span>
                    {pt
                      ? "Política da Qualidade ISO 9001"
                      : "ISO 9001 Quality Policy"}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </FadeIn>
            </div>
          </div>

          <div className="relative min-h-[420px] lg:min-h-full bg-stone overflow-hidden">
            <Image
              src="/images/factory/real_inspecao_fabrica.jpg"
              alt="Inspeção e controlo ISO 9001 na DSC"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3 Pillars on Warm Stone */}
      <section className="py-16 lg:py-24 bg-stone border-b border-line">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-12">
          <FadeIn delay={0.05}>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-medium mb-3">
              {pt ? "Autoconsumo Solar" : "Solar Self-Consumption"}
            </p>
            <h2 className="font-serif text-[28px] text-ink mb-2.5">
              {pt ? "UPAC & Armazenamento" : "Solar UPAC & Storage"}
            </h2>
            <p className="text-[14px] text-body font-light leading-relaxed">
              {pt
                ? "Instalação de uma Unidade de Produção para Autoconsumo (UPAC) com armazenamento de energia elétrica solar na unidade fabril em Roriz."
                : "Installation of a Solar Self-Consumption Production Unit (UPAC) with battery storage at our Roriz facility."}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-medium mb-3">
              {pt ? "Descarbonização" : "Decarbonization"}
            </p>
            <h2 className="font-serif text-[28px] text-ink mb-2.5">
              {pt ? "Frota Interna Elétrica" : "Electric Internal Fleet"}
            </h2>
            <p className="text-[14px] text-body font-light leading-relaxed">
              {pt
                ? "Substituição de empilhadores movidos a combustíveis fósseis por equipamentos elétricos, reduzindo emissões diretas na logística interna."
                : "Replacement of fossil-fuel forklifts with electric equipment, cutting direct operational emissions."}
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-medium mb-3">
              {pt ? "Gestão & Pessoas" : "Management & People"}
            </p>
            <h2 className="font-serif text-[28px] text-ink mb-2.5">
              {pt ? "Certificação ISO 9001" : "ISO 9001 Certification"}
            </h2>
            <p className="text-[14px] text-body font-light leading-relaxed">
              {pt
                ? "Sistema de Gestão da Qualidade certificado, aliado à formação contínua dos colaboradores e atualização tecnológica dos processos."
                : "Certified Quality Management System backed by continuous employee training and updated manufacturing processes."}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* EU Co-Funded Official Project Sheets */}
      <section id="projetos" className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <FadeIn className="max-w-2xl mb-14">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-3 font-medium">
              {pt ? "PROJETOS APROVADOS" : "APPROVED PROJECTS"}
            </p>
            <h2 className="font-serif text-[36px] sm:text-[46px] leading-[1.06] text-ink">
              {pt ? "Projetos cofinanciados." : "EU co-funded projects."}
            </h2>
          </FadeIn>

          <div className="border-t border-line divide-y divide-line">
            {FUNDED_PROJECTS.map((project, idx) => (
              <FadeIn key={project.id} delay={idx * 0.05}>
                <article
                  id={project.id}
                  className="scroll-mt-24 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
                >
                  <div className="lg:col-span-7 space-y-3">
                    <p
                      className={`text-[11px] uppercase tracking-[0.18em] tabular-nums ${
                        project.highlight
                          ? "text-gold font-medium"
                          : "text-muted"
                      }`}
                    >
                      {project.tag[locale]}
                    </p>
                    <h3 className="font-serif text-[32px] leading-tight text-ink">
                      {project.title[locale]}
                    </h3>
                    <p className="text-[15px] text-body font-light leading-relaxed max-w-2xl">
                      {project.description[locale]}
                    </p>
                    <p className="text-[13px] text-muted font-light">
                      {project.note[locale]}
                    </p>
                  </div>
                  <dl className="lg:col-span-5 lg:border-l lg:border-line lg:pl-10 space-y-3 text-[13px] self-center">
                    {project.details.map((row) => (
                      <div
                        key={row.label.pt}
                        className="flex justify-between gap-4 items-baseline"
                      >
                        <dt className="text-muted">{row.label[locale]}</dt>
                        <dd
                          className={
                            row.prominent
                              ? "font-serif text-[26px] text-ink leading-none tabular-nums"
                              : "text-ink font-medium text-right tabular-nums"
                          }
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function QualidadeProjetosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <QualidadeProjetosContent params={params} />
    </Suspense>
  );
}
