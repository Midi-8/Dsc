import { Suspense } from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { normalizeLocale } from "@/i18n/locales";
import { ContactInteractive } from "@/components/contact/ContactInteractive";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const pt = normalizeLocale((await params).locale) === "pt";
  return {
    title: pt ? "Contactos — Fale Connosco" : "Contacts — Talk With Us",
    description: pt
      ? "Contactos oficiais da Domingos Silva & Cunha, Lda. (DSC) em Roriz, Santo Tirso. Telefone: +351 252 881 145 · Email: geral@dsc-texteis.com."
      : "Official contacts for Domingos Silva & Cunha, Lda. (DSC) in Roriz, Santo Tirso, Portugal. Phone: +351 252 881 145 · Email: geral@dsc-texteis.com.",
  };
}

async function ContactosContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";

  return (
    <main className="bg-white">
      {/* LASA Contacts Section 1: Full-Bleed Editorial Hero + Scroll Down */}
      <PageIntro
        title={
          pt
            ? "Mais do que palavras, rigor em cada ação."
            : "More than a word, an intake of actions."
        }
        subtitle={
          pt ? "Alinhados com a missão da DSC" : "Aligned with DSC's mission"
        }
        imageSrc="/images/factory/real_inspecao_fabrica.jpg"
        imageAlt="DSC Confecções — Unidade fabril em Roriz, Santo Tirso"
        scrollTarget="#conteudo"
      />

      {/* LASA Contacts Section 2: WHERE TO FIND US + LET'S TALK Minimal Form */}
      <section id="conteudo" className="scroll-mt-20 py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Suspense
            fallback={
              <div className="py-12 text-sm text-muted">
                {pt ? "A carregar contactos..." : "Loading contacts..."}
              </div>
            }
          >
            <ContactInteractive locale={locale} />
          </Suspense>
        </div>
      </section>

      {/* LASA Contacts Section 3: Full-Width Edge-to-Edge Interactive Map */}
      <section
        aria-label={pt ? "Mapa de localização DSC" : "DSC location map"}
        className="w-full h-[440px] sm:h-[500px] lg:h-[540px] bg-stone border-t border-line"
      >
        <iframe
          title="Localização DSC Têxteis — Roriz, Santo Tirso"
          src={COMPANY.mapEmbed}
          className="w-full h-full grayscale-[45%] contrast-[1.03]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}

export default function ContactosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <ContactosContent params={params} />
    </Suspense>
  );
}
