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
    title: pt ? "Política de Privacidade" : "Privacy Policy",
  };
}

async function PrivacidadeContent({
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
          {pt ? "Política de Privacidade" : "Privacy Policy"}
        </h1>
        <div className="space-y-4 text-[14px] text-body font-light leading-relaxed pt-4 border-t border-line">
          <p>
            {pt
              ? `A ${COMPANY.name}, com sede na ${COMPANY.addressLine1}, ${COMPANY.addressLine2}, respeita a privacidade dos utilizadores e trata os dados pessoais recolhidos através deste website em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD).`
              : `${COMPANY.name}, headquartered at ${COMPANY.addressLine1}, ${COMPANY.addressLine2}, respects user privacy and processes personal data submitted through this website in compliance with the GDPR.`}
          </p>
          <p>
            {pt
              ? `Os dados fornecidos no formulário de contacto são utilizados exclusivamente para responder a pedidos de informação comercial ou técnica. Para exercer os direitos de acesso, retificação ou eliminação, contacte ${COMPANY.email}.`
              : `Data submitted through our contact form is used exclusively to respond to commercial or technical inquiries. To exercise your rights of access, rectification, or erasure, please contact ${COMPANY.email}.`}
          </p>
        </div>
      </section>
    </main>
  );
}

export default function PrivacidadePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen pt-[68px] bg-cream" />}>
      <PrivacidadeContent params={params} />
    </Suspense>
  );
}
