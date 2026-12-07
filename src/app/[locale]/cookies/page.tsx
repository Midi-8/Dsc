import { Suspense } from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { normalizeLocale } from "@/i18n/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const pt = normalizeLocale((await params).locale) === "pt";
  return {
    title: pt ? "Política de Cookies" : "Cookie Policy",
  };
}

async function CookiesContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const pt = normalizeLocale(raw) === "pt";

  return (
    <main className="pt-36 sm:pt-44 bg-cream">
      <section className="py-16 lg:py-24 max-w-3xl mx-auto px-6 lg:px-12 space-y-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
          Legal
        </p>
        <h1 className="font-serif text-[42px] sm:text-[54px] leading-tight text-ink">
          {pt ? "Política de Cookies" : "Cookie Policy"}
        </h1>
        <div className="space-y-4 text-[14px] text-body font-light leading-relaxed pt-4 border-t border-line">
          <p>
            {pt
              ? `Este website da ${COMPANY.name} utiliza apenas cookies estritamente necessários ao funcionamento técnico e apresentação de conteúdos (como o mapa incorporado na página de contactos).`
              : `This website operated by ${COMPANY.name} uses only strictly necessary cookies for technical operation and embedded content (such as the map on the contacts page).`}
          </p>
          <p>
            {pt
              ? `Não utilizamos cookies publicitários de terceiros. Pode gerir ou desativar cookies a qualquer momento nas definições do seu navegador.`
              : `We do not use third-party advertising cookies. You may manage or disable cookies at any time through your browser settings.`}
          </p>
        </div>
      </section>
    </main>
  );
}

export default function CookiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen pt-[68px] bg-cream" />}>
      <CookiesContent params={params} />
    </Suspense>
  );
}
