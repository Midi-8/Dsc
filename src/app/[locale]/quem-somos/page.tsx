import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DICTIONARY } from "@/i18n/dictionary";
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
      ? "Quem Somos & Política da Qualidade"
      : "About Us & Quality Policy",
    description: pt
      ? "História da Domingos Silva & Cunha, Lda. (DSC): empresa familiar constituída em 2001 com experiência desde 1993 em Roriz, Santo Tirso, certificada ISO 9001."
      : "The story of Domingos Silva & Cunha, Lda. (DSC): family-owned terry textile manufacturer founded in 2001 with roots dating back to 1993. ISO 9001 certified.",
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

  return (
    <main className="bg-white">
      <PageIntro
        title="Domingos Silva & Cunha, Lda."
        subtitle={
          pt
            ? "Empresa familiar fundada em 2001 · Experiência desde 1993"
            : "Family-owned since 2001 · Experience since 1993"
        }
        imageSrc="/images/factory/real_linha_confecao.jpg"
        imageAlt="Linha de confeção DSC em Roriz, Santo Tirso"
      />

      {/* LASA 50/50 Editorial Split */}
      <section
        id="conteudo"
        className="scroll-mt-20 border-b border-line bg-white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="px-6 sm:px-12 lg:px-20 py-20 lg:py-28 flex flex-col justify-center">
            <div className="max-w-xl">
              <FadeIn>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-5 font-medium">
                  {pt ? "HISTÓRIA" : "HISTORY"}
                </p>
                <h2 className="font-serif text-[36px] sm:text-[46px] leading-[1.08] text-ink mb-7">
                  {pt
                    ? "Continuidade familiar e especialização têxtil."
                    : "Family continuity and textile specialization."}
                </h2>
              </FadeIn>

              <FadeIn
                delay={0.08}
                className="space-y-5 text-[15px] text-body font-light leading-[1.75]"
              >
                {pt ? (
                  <>
                    <p>
                      A empresa{" "}
                      <strong className="font-medium text-ink">
                        Domingos Silva &amp; Cunha, Lda.
                      </strong>
                      , com a sigla DSC, é uma empresa familiar constituída no
                      ano de 2001, por iniciativa de Domingos Magalhães da
                      Silva, com experiência na área desde 1993.
                    </p>
                    <p>
                      A constituição da empresa surgiu na sequência do
                      desenvolvimento de um negócio familiar, inicialmente
                      exercido a título particular, que registava já nessa
                      altura um elevado potencial de crescimento na área de
                      confeção de atoalhados.
                    </p>
                    <p>
                      O core business da DSC consiste em fabricar e comercializar
                      atoalhados — toalhas de banho, roupões, toalhas de praia,
                      toalhas de mesa e outros produtos semelhantes ou
                      derivados. Paralelamente, a DSC presta serviços de
                      confeção dos artigos dos seus clientes, inserindo-se de
                      forma próxima na cadeia de valor dos mesmos.
                    </p>
                    <p>
                      Apostamos na inovação, na formação e na qualificação
                      contínua dos nossos colaboradores.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <strong className="font-medium text-ink">
                        Domingos Silva &amp; Cunha, Lda. (DSC)
                      </strong>{" "}
                      is a family-owned company founded in 2001 by Domingos
                      Magalhães da Silva, carrying forward hands-on industry
                      experience dating back to 1993.
                    </p>
                    <p>
                      The company grew naturally from an independent family
                      venture that demonstrated strong momentum in terry cloth
                      tailoring and home textile confection.
                    </p>
                    <p>
                      Our core business is manufacturing and commercializing
                      terry textiles — bath towels, bathrobes, beach towels,
                      table linen, and derivative articles — alongside dedicated
                      client confection services integrated into our
                      partners&apos; value chains.
                    </p>
                    <p>
                      We invest continuously in innovation, workforce training,
                      and certified quality management.
                    </p>
                  </>
                )}
              </FadeIn>
            </div>
          </div>

          <div className="relative min-h-[420px] lg:min-h-full bg-stone overflow-hidden">
            <Image
              src="/images/factory/real_palete_toalhas.jpg"
              alt="Produção e logística DSC em Roriz"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Big Milestones Band */}
      <section className="py-16 lg:py-24 bg-stone border-b border-line">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-12">
          <FadeIn delay={0.04}>
            <p className="font-serif text-[48px] text-ink leading-none tabular-nums mb-3">
              1993
            </p>
            <p className="text-[13px] uppercase tracking-[0.14em] font-medium text-ink mb-2">
              {pt ? "Início da atividade" : "Beginnings"}
            </p>
            <p className="text-[14px] text-body font-light leading-relaxed">
              {pt
                ? "Primeiros passos de Domingos Magalhães da Silva na confeção de atoalhados em Santo Tirso."
                : "Domingos Magalhães da Silva begins specializing in terry tailoring in Santo Tirso."}
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="font-serif text-[48px] text-ink leading-none tabular-nums mb-3">
              2001
            </p>
            <p className="text-[13px] uppercase tracking-[0.14em] font-medium text-ink mb-2">
              {pt ? "Constituição da DSC" : "DSC Founded"}
            </p>
            <p className="text-[14px] text-body font-light leading-relaxed">
              {pt
                ? "Formalização da Domingos Silva & Cunha, Lda., consolidando a produção própria e serviços de confeção."
                : "Formal incorporation of Domingos Silva & Cunha, Lda., scaling both own-range and partner production."}
            </p>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="font-serif text-[48px] text-ink leading-none tabular-nums mb-3">
              ISO 9001
            </p>
            <p className="text-[13px] uppercase tracking-[0.14em] font-medium text-ink mb-2">
              {pt
                ? "Qualificação e descarbonização"
                : "Certification & decarbonization"}
            </p>
            <p className="text-[14px] text-body font-light leading-relaxed">
              {pt
                ? "Sistema de Gestão da Qualidade certificado, exportação e investimento em energia solar (UPAC)."
                : "Certified Quality Management System, international exports, and solar UPAC self-consumption."}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Quality Policy ISO 9001 */}
      <section id="qualidade" className="scroll-mt-20 py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <FadeIn className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-4 font-medium">
                {t.qualityPolicy.eyebrow}
              </p>
              <h2 className="font-serif text-[34px] sm:text-[44px] leading-[1.08] text-ink mb-5">
                {t.qualityPolicy.title}
              </h2>
              <p className="text-[15px] text-body font-light leading-relaxed mb-8">
                {t.qualityPolicy.intro}
              </p>
              <Link
                href={`/${locale}/qualidade-projetos`}
                className="link-editorial text-[13px] uppercase tracking-[0.14em] text-ink font-medium group"
              >
                <span>{t.sustainabilitySection.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>

            <ol className="lg:col-span-7 border-t border-line divide-y divide-line">
              {t.qualityPolicy.principles.map((item, idx) => (
                <FadeIn key={idx} delay={idx * 0.04}>
                  <li className="py-6 grid grid-cols-12 gap-4 items-baseline">
                    <span className="col-span-2 sm:col-span-1 text-[12px] text-gold tabular-nums font-medium">
                      0{idx + 1}
                    </span>
                    <p className="col-span-10 sm:col-span-11 text-[15px] text-body font-light leading-relaxed">
                      {item}
                    </p>
                  </li>
                </FadeIn>
              ))}
            </ol>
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
