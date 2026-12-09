import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Award, ShieldCheck, Sun, Zap } from "lucide-react";
import { FUNDED_PROJECTS } from "@/data/company";
import { buildLocaleAlternates, normalizeLocale } from "@/i18n/locales";
import {
  FadeIn,
  ImageReveal,
  MaskedLine,
} from "@/components/ui/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const pt = locale === "pt";
  return {
    title: pt ? "Certificações & Projetos" : "Certifications & Projects",
    description: pt
      ? "Certificação ISO 9001, descarbonização industrial (UPAC solar e frota elétrica) e projetos cofinanciados pela União Europeia na DSC."
      : "ISO 9001 certification, industrial decarbonization (solar UPAC and electric fleet), and EU co-funded projects at DSC.",
    alternates: buildLocaleAlternates(locale, "/qualidade-projetos"),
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

  const certifications = [
    {
      icon: ShieldCheck,
      badge: "ISO 9001",
      title: pt
        ? "Sistema de Gestão da Qualidade"
        : "Quality Management System",
      detail: pt
        ? "Certificação internacional que assegura o rigor em todas as fases - da receção da matéria-prima ao corte, confeção, inspeção e expedição."
        : "International certification ensuring consistent rigor across every stage - from raw material intake through cutting, confection, inspection, and dispatch.",
      meta: pt ? "Qualidade certificada em Roriz" : "Certified quality in Roriz",
    },
    {
      icon: Sun,
      badge: pt ? "Energia Solar" : "Solar Energy",
      title: pt ? "UPAC & Armazenamento" : "Solar UPAC & Storage",
      detail: pt
        ? "Produção própria de energia elétrica solar com armazenamento integrado na unidade fabril em Roriz, reduzindo a pegada carbónica da produção."
        : "On-site solar electricity generation with integrated battery storage at our Roriz facility, reducing manufacturing carbon intensity.",
      meta: pt ? "Autoconsumo industrial limpo" : "Clean industrial self-consumption",
    },
    {
      icon: Zap,
      badge: pt ? "Logística Limpa" : "Clean Logistics",
      title: pt ? "Frota Interna Elétrica" : "Electric Internal Fleet",
      detail: pt
        ? "Substituição de empilhadores movidos a combustíveis fósseis por equipamentos elétricos, eliminando emissões diretas na logística interna."
        : "Replacement of fossil-fuel forklifts with electric equipment, eliminating direct operational emissions across internal logistics.",
      meta: pt ? "Zero emissões diretas internas" : "Zero direct internal emissions",
    },
  ];

  const impactSummary = [
    {
      figure: "420.579,70 €",
      label: pt
        ? "Investimento em modernização"
        : "Investment in modernization",
    },
    {
      figure: "ISO 9001",
      label: pt ? "Certificação da qualidade" : "Quality certification",
    },
    {
      figure: "96,60%",
      label: pt
        ? "Execução certificada SI Qualificação"
        : "Certified SME Qualification execution",
    },
  ];

  return (
    <main className="bg-white space-y-6 sm:space-y-8">
      <PageIntro
        title={
          pt
            ? "Mais do que uma palavra, um conjunto de ações."
            : "More than a word, an intake of actions."
        }
        subtitle={
          pt
            ? "Certificações, transição energética e projetos cofinanciados"
            : "Certifications, clean energy transition, and co-funded projects"
        }
        imageSrc="/images/hero/hero-certificacoes.webp"
        imageAlt={
          pt
            ? "Toalhas dobradas e etiquetadas em linha de controlo de qualidade na DSC"
            : "Folded and labeled terry towels on the DSC quality control line"
        }
      />

      {/* Section 1: Certifications & Industrial Standards Showcase */}
      <section id="conteudo" className="scroll-mt-20 py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl mb-10 sm:mb-14 lg:mb-16 space-y-4 sm:space-y-5">
            <h2 className="font-serif text-[28px] sm:text-[38px] md:text-[42px] lg:text-[48px] leading-[1.08] text-ink">
              <MaskedLine>
                {pt
                  ? "Certificações e compromisso industrial."
                  : "Certifications and industrial commitment."}
              </MaskedLine>
            </h2>
            <FadeIn delay={0.08}>
              <p className="text-[14px] sm:text-[15px] lg:text-[16px] text-body font-light leading-[1.78]">
                {pt
                  ? "A confiança dos nossos clientes nacionais e internacionais assenta em provas concretas - processos auditados sob a norma ISO 9001, formação contínua da equipa e investimento direto na descarbonização da unidade fabril em Roriz."
                  : "The trust of our domestic and international clients rests on measurable standards - ISO 9001 audited processes, continuous workforce training, and direct investment in decarbonizing our Roriz facility."}
              </p>
            </FadeIn>
          </div>

          {/* Highlighted ISO 9001 Certificate Feature Banner */}
          <FadeIn delay={0.1} className="mb-10 sm:mb-14 lg:mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center bg-stone p-6 sm:p-8 lg:p-14 border border-line/80 transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:border-gold/45 hover:shadow-[0_18px_40px_-24px_rgba(14,34,53,0.14)]">
              <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                <div className="inline-flex items-center gap-2 text-gold">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="text-[11px] sm:text-[12px] tracking-[0.14em] uppercase font-medium">
                    ISO 9001
                  </span>
                </div>
                <h3 className="font-serif text-[24px] sm:text-[30px] lg:text-[38px] leading-[1.12] text-ink">
                  {pt
                    ? "Qualidade certificada em toda a cadeia produtiva."
                    : "Certified quality across the entire production chain."}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.78] max-w-2xl">
                  {pt
                    ? "O nosso Sistema de Gestão da Qualidade cobre a fabricação, comercialização e serviços de confeção de atoalhados, garantindo conformidade técnica, legal e regulamentar, rastreabilidade de lotes e melhoria contínua."
                    : "Our Quality Management System spans terry manufacturing, commercialization, and client confection services, ensuring technical, legal, and regulatory compliance, batch traceability, and continuous improvement."}
                </p>
              </div>

              <div className="lg:col-span-5">
                <ImageReveal className="aspect-[16/10] bg-white border border-line/70">
                  <Image
                    src="/images/factory/certificacoes-texturas.webp"
                    alt={
                      pt
                        ? "Detalhe de texturas e acabamentos em atoalhados certificados ISO 9001 na DSC"
                        : "Detail of ISO 9001 certified terry towel textures and finishes at DSC"
                    }
                    fill
                    quality={92}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </ImageReveal>
              </div>
            </div>
          </FadeIn>

          {/* 3 Certification & Sustainability Pillars (clean, no top or side divider lines) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-14 pt-2 sm:pt-4">
            {certifications.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeIn
                  key={item.title}
                  delay={idx * 0.06}
                  className="group space-y-3 sm:space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[11px] sm:text-[12px] tracking-[0.12em] uppercase text-gold font-medium">
                      <Icon className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-[22px] sm:text-[26px] lg:text-[30px] leading-tight text-ink transition-[color,translate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:text-gold group-hover:translate-x-1">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-body font-light leading-[1.75]">
                    {item.detail}
                  </p>
                  <p className="text-[12px] text-muted font-light pt-0.5">
                    {item.meta}
                  </p>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: EU Co-Funded Official Project Dossier Cards on Warm Stone */}
      <section id="projetos" className="scroll-mt-20 py-14 sm:py-20 lg:py-28 bg-stone">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-2xl space-y-3 sm:space-y-4 mb-8 sm:mb-10 lg:mb-12">
            <h2 className="font-serif text-[28px] sm:text-[38px] md:text-[42px] lg:text-[48px] leading-[1.08] text-ink">
              <MaskedLine>
                {pt ? "Projetos cofinanciados." : "EU co-funded projects."}
              </MaskedLine>
            </h2>
            <FadeIn delay={0.08}>
              <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.75]">
                {pt
                  ? "Transparência integral nos projetos apoiados por fundos europeus e nacionais que impulsionaram a qualificação, a exportação e a descarbonização da DSC."
                  : "Full transparency across the European and national co-funded programs driving qualification, international growth, and decarbonization at DSC."}
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-10 lg:mb-12">
            {impactSummary.map((stat, idx) => (
              <FadeIn
                key={stat.label}
                delay={0.06 + idx * 0.05}
                className="bg-white border border-line/80 px-5 py-4 sm:px-7 sm:py-6 flex flex-col justify-between"
              >
                <p className="font-serif text-[26px] sm:text-[30px] lg:text-[34px] leading-none text-ink tabular-nums whitespace-nowrap">
                  {stat.figure}
                </p>
                <p className="text-[12px] sm:text-[13px] text-muted font-light mt-2.5 sm:mt-3 leading-snug">
                  {stat.label}
                </p>
              </FadeIn>
            ))}
          </div>

          <div className="space-y-5 sm:space-y-7">
            {FUNDED_PROJECTS.map((project, idx) => (
              <FadeIn key={project.id} delay={idx * 0.06}>
                <article
                  id={project.id}
                  className="scroll-mt-24 bg-white border border-line/80 p-6 sm:p-8 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center transition-[border-color,box-shadow,translate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_18px_40px_-24px_rgba(14,34,53,0.18)]"
                >
                  <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                    <p className="text-[12px] tracking-[0.04em] tabular-nums text-gold font-medium">
                      {project.tag[locale]}
                    </p>
                    <h3 className="font-serif text-[24px] sm:text-[30px] lg:text-[36px] leading-tight text-ink">
                      {project.title[locale]}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.75] max-w-2xl">
                      {project.description[locale]}
                    </p>
                    <p className="text-[12px] sm:text-[13px] text-muted font-light">
                      {project.note[locale]}
                    </p>
                  </div>

                  <dl className="lg:col-span-5 bg-stone/65 p-5 sm:p-6 lg:p-8 space-y-3 sm:space-y-3.5 text-[12px] sm:text-[13px]">
                    {project.details.map((row) => (
                      <div
                        key={row.label.pt}
                        className="flex justify-between gap-4 items-baseline border-b border-line/70 last:border-b-0 pb-3 last:pb-0"
                      >
                        <dt className="text-muted">{row.label[locale]}</dt>
                        <dd
                          className={
                            row.prominent
                              ? "font-serif text-[20px] sm:text-[24px] lg:text-[26px] text-ink leading-none tabular-nums whitespace-nowrap"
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

      {/* Section 3: Balanced 2-Panel Visual Showcase */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            <ImageReveal className="aspect-[16/10] bg-stone">
              <Image
                src="/images/factory/certificacoes-inspecao.webp"
                alt={
                  pt
                    ? "Mesa de inspeção e controlo de qualidade ISO 9001 na unidade fabril DSC"
                    : "ISO 9001 quality inspection table at the DSC manufacturing plant"
                }
                fill
                quality={92}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </ImageReveal>
            <ImageReveal className="aspect-[16/10] bg-stone">
              <Image
                src="/images/factory/certificacoes-logistica.webp"
                alt={
                  pt
                    ? "Armazém e logística interna eletrificada da DSC em Roriz, Santo Tirso"
                    : "DSC warehouse and electric internal logistics in Roriz, Santo Tirso"
                }
                fill
                quality={92}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </ImageReveal>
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
