import { Suspense } from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { DICTIONARY } from "@/i18n/dictionary";
import { normalizeLocale } from "@/i18n/locales";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { ContactInteractive } from "@/components/contact/ContactInteractive";
import { GoogleMapFacade } from "@/components/contact/GoogleMapFacade";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const pt = locale === "pt";
  return buildPageMetadata({
    locale,
    routePath: "/contactos",
    title: pt ? "Contactos - Fale Connosco" : "Contacts - Talk With Us",
    description: pt
      ? "Contactos oficiais da Domingos Silva & Cunha, Lda. (DSC) em Roriz, Santo Tirso. Telefone: +351 252 881 145 · Email: geral@dsc-texteis.com."
      : "Official contacts for Domingos Silva & Cunha, Lda. (DSC) in Roriz, Santo Tirso, Portugal. Phone: +351 252 881 145 · Email: geral@dsc-texteis.com.",
  });
}

export default async function ContactosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: DICTIONARY[locale].nav.contact, path: "/contactos" },
  ]);

  return (
    <main id="main-content" tabIndex={-1} className="bg-white focus:outline-none">
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageIntro
        title={
          pt
            ? "Mais do que palavras, rigor em cada ação."
            : "More than a word, an intake of actions."
        }
        subtitle={
          pt ? "Alinhados com a missão da DSC" : "Aligned with DSC's mission"
        }
        imageSrc="/images/hero/hero-contactos.webp"
        imageAlt={
          pt
            ? "Fachada da unidade fabril da Domingos Silva & Cunha, Lda. em Roriz, Santo Tirso"
            : "Facade of Domingos Silva & Cunha, Lda. manufacturing plant in Roriz, Santo Tirso"
        }
        topScrim
      />

      {/* LASA Contacts Section 2: WHERE TO FIND US + LET'S TALK Minimal Form */}
      <section id="conteudo" className="scroll-mt-20 py-14 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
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

      {/* LASA Contacts Section 3: Full-Width Edge-to-Edge Interactive Map (Consent-Gated Facade) */}
      <section
        aria-label={pt ? "Mapa de localização DSC" : "DSC location map"}
        className="w-full h-[340px] sm:h-[440px] lg:h-[540px] bg-stone border-t border-line"
      >
        <GoogleMapFacade locale={locale} />
      </section>
    </main>
  );
}
