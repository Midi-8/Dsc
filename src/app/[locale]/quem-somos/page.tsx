import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { DICTIONARY } from "@/i18n/dictionary";
import { buildLocaleAlternates, normalizeLocale } from "@/i18n/locales";
import {
  DrawLine,
  FadeIn,
  MaskedLine,
  ScrollExpandImage,
} from "@/components/ui/Reveal";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const pt = locale === "pt";
  return {
    title: pt
      ? "Quem Somos & Política da Qualidade"
      : "About Us & Quality Policy",
    description: pt
      ? "História da Domingos Silva & Cunha, Lda. (DSC): empresa familiar constituída em 2001 com experiência desde 1993 em Roriz, Santo Tirso, certificada ISO 9001."
      : "The story of Domingos Silva & Cunha, Lda. (DSC): family-owned terry textile manufacturer founded in 2001 with roots dating back to 1993. ISO 9001 certified.",
    alternates: buildLocaleAlternates(locale, "/quem-somos"),
  };
}

async function QuemSomosContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";
  const t = DICTIONARY[locale];

  const milestones = [
    {
      year: "1993",
      title: pt ? "Início da atividade" : "Beginnings",
      detail: pt
        ? "Primeiros passos de Domingos Magalhães da Silva na confeção de atoalhados em Santo Tirso."
        : "Domingos Magalhães da Silva begins specializing in terry tailoring in Santo Tirso.",
    },
    {
      year: "2001",
      title: pt ? "Constituição da DSC" : "DSC Founded",
      detail: pt
        ? "Formalização da Domingos Silva & Cunha, Lda., consolidando a produção própria e serviços de confeção."
        : "Formal incorporation of Domingos Silva & Cunha, Lda., scaling both own-range and partner production.",
    },
    {
      year: "ISO 9001",
      title: pt
        ? "Qualificação e descarbonização"
        : "Certification & decarbonization",
      detail: pt
        ? "Sistema de Gestão da Qualidade certificado, exportação e investimento em energia solar (UPAC)."
        : "Certified Quality Management System, international exports, and solar UPAC self-consumption.",
    },
  ];

  return (
    <main className="bg-white space-y-6 sm:space-y-8">
      <PageIntro
        title="Domingos Silva & Cunha, Lda."
        subtitle={
          pt
            ? "Empresa familiar fundada em 2001 · Experiência desde 1993"
            : "Family-owned since 2001 · Experience since 1993"
        }
        imageSrc="/images/hero/hero-quem-somos.webp"
        imageAlt={
          pt
            ? "Equipa de confeção têxtil na unidade fabril da DSC em Roriz, Santo Tirso"
            : "Textile confection team at the DSC factory in Roriz, Santo Tirso"
        }
      />

      {/* Section 1: Centered Editorial Monograph + 2-Column Magazine Prose */}
      <section id="conteudo" className="scroll-mt-20 py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14 lg:mb-20">
            <h2 className="font-serif text-[28px] sm:text-[40px] md:text-[46px] lg:text-[56px] leading-[1.08] text-ink">
              <MaskedLine>
                {pt
                  ? "Continuidade familiar e especialização têxtil."
                  : "Family continuity and textile specialization."}
              </MaskedLine>
            </h2>
          </div>

          <FadeIn
            delay={0.08}
            className="max-w-5xl mx-auto md:columns-2 md:gap-10 lg:gap-16 space-y-4 sm:space-y-5 text-[14px] sm:text-[15px] text-body font-light leading-[1.78]"
          >
            {pt ? (
              <>
                <p className="break-inside-avoid">
                  A empresa{" "}
                  <strong className="font-medium text-ink">
                    Domingos Silva &amp; Cunha, Lda.
                  </strong>
                  , com a sigla DSC, é uma empresa familiar constituída no ano
                  de 2001, por iniciativa de Domingos Magalhães da Silva, com
                  experiência na área desde 1993.
                </p>
                <p className="break-inside-avoid">
                  A constituição da empresa surgiu na sequência do
                  desenvolvimento de um negócio familiar, inicialmente exercido
                  a título particular, que registava já nessa altura um elevado
                  potencial de crescimento na área de confeção de atoalhados.
                </p>
                <p className="break-inside-avoid">
                  O core business da DSC consiste em fabricar e comercializar
                  atoalhados - toalhas de banho, roupões, toalhas de praia,
                  toalhas de mesa e outros produtos semelhantes ou derivados.
                  Paralelamente, a DSC presta serviços de confeção dos artigos
                  dos seus clientes, inserindo-se de forma próxima na cadeia de
                  valor dos mesmos.
                </p>
                <p className="break-inside-avoid">
                  Apostamos na inovação, na formação e na qualificação contínua
                  dos nossos colaboradores.
                </p>
              </>
            ) : (
              <>
                <p className="break-inside-avoid">
                  <strong className="font-medium text-ink">
                    Domingos Silva &amp; Cunha, Lda. (DSC)
                  </strong>{" "}
                  is a family-owned company founded in 2001 by Domingos
                  Magalhães da Silva, carrying forward hands-on industry
                  experience dating back to 1993.
                </p>
                <p className="break-inside-avoid">
                  The company grew naturally from an independent family venture
                  that demonstrated strong momentum in terry cloth tailoring and
                  home textile confection.
                </p>
                <p className="break-inside-avoid">
                  Our core business is manufacturing and commercializing terry
                  textiles - bath towels, bathrobes, beach towels, table linen,
                  and derivative articles - alongside dedicated client
                  confection services integrated into our partners&apos; value
                  chains.
                </p>
                <p className="break-inside-avoid">
                  We invest continuously in innovation, workforce training, and
                  certified quality management.
                </p>
              </>
            )}
          </FadeIn>
        </div>
      </section>

      {/* Section 2: Horizontal Timeline + Scroll-Expanding Full-Bleed Visual */}
      <section className="pt-14 sm:pt-20 lg:pt-28 pb-8 sm:pb-12 lg:pb-16 bg-stone space-y-12 sm:space-y-16 lg:space-y-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-14">
            {milestones.map((item, idx) => (
              <FadeIn
                key={item.year}
                delay={idx * 0.06}
                className="group space-y-3 sm:space-y-4"
              >
                <p className="font-serif text-[34px] sm:text-[42px] lg:text-[54px] text-ink leading-none tabular-nums transition-colors duration-500 group-hover:text-gold">
                  {item.year}
                </p>
                <DrawLine delay={idx * 0.06} />
                <div className="pt-1 space-y-1.5 sm:space-y-2 transition-[translate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-1">
                  <p className="font-serif text-[19px] sm:text-[21px] text-ink">
                    {item.title}
                  </p>
                  <p className="text-[13px] sm:text-[14px] text-body font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <ScrollExpandImage className="h-[34svh] sm:h-[46svh] lg:h-[62svh] min-h-[230px] sm:min-h-[320px] max-h-[640px] bg-ink">
          <Image
            src="/images/factory/quem-somos-armazem.webp"
            alt={
              pt
                ? "Armazém e logística interna de atoalhados na fábrica DSC em Roriz"
                : "Terry textile warehouse and internal logistics at the DSC factory in Roriz"
            }
            fill
            quality={92}
            sizes="100vw"
            className="object-cover object-center"
          />
        </ScrollExpandImage>
      </section>

      {/* Section 3: Sticky Left Quality Policy + 6 ISO 9001 Principles */}
      <section id="qualidade" className="scroll-mt-20 py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.08] text-ink mb-4 sm:mb-5">
                <MaskedLine>{t.qualityPolicy.title}</MaskedLine>
              </h2>
              <FadeIn delay={0.08}>
                <p className="text-[14px] sm:text-[15px] text-body font-light leading-relaxed mb-6 sm:mb-8">
                  {t.qualityPolicy.intro}
                </p>
                <EditorialLink
                  href={`/${locale}/qualidade-projetos`}
                  label={t.sustainabilitySection.cta}
                />
              </FadeIn>
            </div>

            <ul className="lg:col-span-7">
              {t.qualityPolicy.principles.map((item, idx) => (
                <li key={idx}>
                  <DrawLine delay={idx * 0.04} />
                  <FadeIn delay={idx * 0.04}>
                    <div className="py-5 sm:py-6 pl-3.5 sm:pl-4 pr-2 sm:pr-3 -mx-3.5 sm:-mx-4 border-l-2 border-transparent transition-[background-color,border-color,padding] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:bg-stone/50 hover:border-gold hover:pl-5 sm:hover:pl-6">
                      <p className="text-[14px] sm:text-[15px] text-body font-light leading-relaxed">
                        {item}
                      </p>
                    </div>
                  </FadeIn>
                </li>
              ))}
              <DrawLine delay={0.26} />
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function QuemSomosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <QuemSomosContent params={params} />
    </Suspense>
  );
}
