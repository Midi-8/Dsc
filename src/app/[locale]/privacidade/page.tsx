import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, COMPANY_LEGAL } from "@/data/company";
import { buildLocaleAlternates, normalizeLocale } from "@/i18n/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const pt = locale === "pt";
  return {
    title: pt ? "Política de Privacidade" : "Privacy Policy",
    description: pt
      ? "Política de Privacidade e tratamento de dados pessoais da Domingos Silva & Cunha, Lda. (DSC Têxteis) em conformidade com o RGPD."
      : "Privacy Policy and personal data processing practices of Domingos Silva & Cunha, Lda. (DSC Têxteis) under the GDPR.",
    alternates: buildLocaleAlternates(locale, "/privacidade"),
  };
}

async function PrivacidadeContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";

  const sections = pt
    ? [
        {
          id: "responsavel",
          title: "1. Responsável pelo Tratamento",
          paragraphs: [
            `O tratamento dos dados pessoais recolhidos através deste website é da responsabilidade de ${COMPANY.name} (${COMPANY.brand}), pessoa coletiva n.º ${COMPANY_LEGAL.nipc}, com sede em ${COMPANY.addressLine1}, ${COMPANY.addressLine2}, ${COMPANY.country}.`,
            `Capital social: ${COMPANY_LEGAL.shareCapital} · Registo Comercial: ${COMPANY_LEGAL.registryOffice}.`,
            `Para quaisquer questões relacionadas com privacidade ou proteção de dados pessoais, pode contactar-nos através do email ${COMPANY_LEGAL.privacyEmail} ou do telefone ${COMPANY.phoneDisplay}.`,
          ],
        },
        {
          id: "finalidades",
          title: "2. Finalidades e Bases Legais (Artigo 6.º do RGPD)",
          paragraphs: [
            "Tratamos os seus dados pessoais apenas quando exista fundamento jurídico válido nos termos do Regulamento Geral sobre a Proteção de Dados (Regulamento (UE) 2016/679):",
          ],
          list: [
            "Resposta a pedidos de contacto, informações técnicas ou orçamentação: diligências pré-contratuais a pedido do titular (art. 6.º, n.º 1, al. b)), consentimento manifestado no formulário (al. a)) e interesse legítimo na gestão de relações comerciais B2B (al. f)).",
            "Segurança do website, prevenção de spam, abuso e monitorização de erros técnicos: interesse legítimo na proteção da infraestrutura e continuidade do serviço (art. 6.º, n.º 1, al. f)).",
            "Carregamento de mapas interativos (Google Maps) e métricas agregadas de utilização: consentimento prévio e explícito do utilizador através do gestor de preferências de cookies (art. 6.º, n.º 1, al. a)).",
            "Cumprimento de obrigações legais e fiscais (quando exista relação comercial): cumprimento de obrigação jurídica (art. 6.º, n.º 1, al. c)).",
          ],
        },
        {
          id: "categorias",
          title: "3. Categorias de Dados Recolhidos",
          paragraphs: [
            "Dependendo da interação com o website, podemos recolher e tratar as seguintes categorias de dados:",
          ],
          list: [
            "Dados de identificação e contacto fornecidos voluntariamente no formulário: nome, endereço de email, número de telefone (opcional), assunto (opcional) e conteúdo da mensagem.",
            "Dados técnicos de segurança e prevenção de abuso: endereço IP (utilizado exclusivamente em janelas temporárias de rate limiting e verificação anti-spam), metadados de verificação Cloudflare Turnstile e registo da escolha de consentimento de cookies.",
          ],
        },
        {
          id: "destinatarios",
          title: "4. Destinatários e Subcontratantes",
          paragraphs: [
            "Não vendemos nem cedemos os seus dados pessoais a terceiros para fins publicitários. Os dados podem ser tratados por prestadores de serviços técnicos (subcontratantes) estritamente necessários à operação do website:",
          ],
          list: [
            "Alojamento e entrega de conteúdos: Vercel Inc. (e métricas agregadas sem cookies apenas após consentimento).",
            "Envio de emails transacionais do formulário de contactos: Resend (ou servidor SMTP institucional configurado).",
            "Proteção anti-spam e controlo de pedidos: Cloudflare (Turnstile) e Upstash (rate limiting por IP em Redis).",
            "Monitorização de erros técnicos: Sentry (configurado sem envio automático de PII e com filtragem dos campos do formulário).",
            "Mapas interativos na página de contactos: Google LLC (Google Maps), carregado exclusivamente após consentimento explícito na categoria Terceiros/Mapas.",
          ],
        },
        {
          id: "transferencias",
          title: "5. Transferências Internacionais e Salvaguardas",
          paragraphs: [
            "Privilegiamos o tratamento de dados no Espaço Económico Europeu (EEE). Quando determinados prestadores técnicos (como Vercel, Cloudflare, Resend, Sentry ou Google) operem ou recorram a infraestruturas fora do EEE, as transferências são enquadradas por decisões de adequação aplicáveis (como o EU-US Data Privacy Framework, quando certificado) ou por Cláusulas Contratuais-Tipo aprovadas pela Comissão Europeia, acompanhadas de medidas técnicas de minimização.",
          ],
        },
        {
          id: "conservacao",
          title: "6. Prazos de Conservação",
          paragraphs: [
            "Os dados são conservados apenas durante o período necessário às finalidades para que foram recolhidos:",
          ],
          list: [
            `Pedidos de contacto e correspondência comercial: ${COMPANY_LEGAL.retention.contactInquiriesPt}`,
            `Dados contratuais e faturação: ${COMPANY_LEGAL.retention.contractualTaxPt}`,
            `Dados técnicos de segurança e rate limiting: ${COMPANY_LEGAL.retention.securityLogsPt}`,
            `Registo de preferências de cookies: ${COMPANY_LEGAL.retention.consentRecordPt}`,
          ],
        },
        {
          id: "direitos",
          title: "7. Direitos do Titular e Reclamação",
          paragraphs: [
            "Nos termos do RGPD, o titular dos dados tem direito a solicitar:",
          ],
          list: [
            "Acesso aos dados pessoais que lhe digam respeito.",
            "Retificação de dados inexatos ou preenchimento de dados incompletos.",
            "Apagamento dos dados («direito ao esquecimento»), quando aplicável.",
            "Limitação do tratamento ou oposição ao tratamento baseado em interesse legítimo.",
            "Portabilidade dos dados fornecidos, em formato estruturado.",
            "Retirada do consentimento a qualquer momento, sem comprometer a licitude do tratamento efetuado anteriormente.",
          ],
          afterList: [
            `Para exercer qualquer destes direitos, envie pedido escrito para ${COMPANY_LEGAL.privacyEmail} ou por via postal para a sede em ${COMPANY.addressLine1}, ${COMPANY.addressLine2}.`,
            `Tem ainda o direito de apresentar reclamação junto da autoridade de controlo competente em Portugal — Comissão Nacional de Proteção de Dados (CNPD), através de ${COMPANY_LEGAL.cnpdUrl}.`,
          ],
        },
      ]
    : [
        {
          id: "controller",
          title: "1. Data Controller",
          paragraphs: [
            `The processing of personal data collected through this website is the responsibility of ${COMPANY.name} (${COMPANY.brand}), tax identification number (NIPC/VAT) ${COMPANY_LEGAL.nipc}, headquartered at ${COMPANY.addressLine1}, ${COMPANY.addressLine2}, ${COMPANY.country}.`,
            `Share capital: ${COMPANY_LEGAL.shareCapital} · Commercial Registry: ${COMPANY_LEGAL.registryOffice}.`,
            `For any questions regarding privacy or personal data protection, please contact us at ${COMPANY_LEGAL.privacyEmail} or by phone at ${COMPANY.phoneDisplay}.`,
          ],
        },
        {
          id: "purposes",
          title: "2. Purposes and Legal Bases (Article 6 GDPR)",
          paragraphs: [
            "We process personal data only where a valid legal basis exists under the General Data Protection Regulation (Regulation (EU) 2016/679):",
          ],
          list: [
            "Responding to contact, technical, or quotation inquiries: pre-contractual steps at your request (Art. 6(1)(b)), consent provided in the form (Art. 6(1)(a)), and our legitimate interest in managing B2B commercial communications (Art. 6(1)(f)).",
            "Website security, spam prevention, rate limiting, and error monitoring: legitimate interest in protecting infrastructure integrity and service availability (Art. 6(1)(f)).",
            "Loading interactive maps (Google Maps) and aggregated usage metrics: prior explicit user consent via the cookie preference manager (Art. 6(1)(a)).",
            "Compliance with statutory legal and tax obligations (where a commercial relationship is established): legal obligation (Art. 6(1)(c)).",
          ],
        },
        {
          id: "categories",
          title: "3. Categories of Data Processed",
          paragraphs: [
            "Depending on your interaction with the website, we may process the following categories of data:",
          ],
          list: [
            "Identification and contact details voluntarily submitted through the contact form: name, email address, phone number (optional), subject (optional), and message content.",
            "Technical security and anti-abuse metadata: IP address (used strictly within short-lived rate-limiting windows and anti-bot checks), Cloudflare Turnstile verification tokens, and your cookie consent choice.",
          ],
        },
        {
          id: "recipients",
          title: "4. Recipients and Data Processors",
          paragraphs: [
            "We never sell or rent personal data to third parties. Data may be processed by technical service providers (data processors) strictly necessary to operate this website:",
          ],
          list: [
            "Hosting and content delivery: Vercel Inc. (plus cookie-free aggregated metrics loaded only after Statistics consent).",
            "Transactional email delivery for contact inquiries: Resend (or configured institutional SMTP server).",
            "Anti-spam and request rate limiting: Cloudflare (Turnstile) and Upstash (IP-based Redis rate limiting).",
            "Technical error monitoring: Sentry (configured with default PII disabled and contact form fields scrubbed).",
            "Interactive maps on the contacts page: Google LLC (Google Maps), loaded exclusively after explicit consent under the Third-Party/Maps category.",
          ],
        },
        {
          id: "transfers",
          title: "5. International Transfers and Safeguards",
          paragraphs: [
            "We prioritize processing within the European Economic Area (EEA). Where technical providers (such as Vercel, Cloudflare, Resend, Sentry, or Google) operate infrastructure outside the EEA, transfers rely on applicable adequacy decisions (such as the EU-US Data Privacy Framework, where certified) or European Commission Standard Contractual Clauses, reinforced by data minimization measures.",
          ],
        },
        {
          id: "retention",
          title: "6. Retention Periods",
          paragraphs: [
            "Personal data is retained only for as long as necessary to fulfill the purposes for which it was collected:",
          ],
          list: [
            `Contact inquiries and commercial correspondence: ${COMPANY_LEGAL.retention.contactInquiriesEn}`,
            `Contractual and invoicing records: ${COMPANY_LEGAL.retention.contractualTaxEn}`,
            `Security and rate-limiting technical data: ${COMPANY_LEGAL.retention.securityLogsEn}`,
            `Cookie consent preference record: ${COMPANY_LEGAL.retention.consentRecordEn}`,
          ],
        },
        {
          id: "rights",
          title: "7. Data Subject Rights and Supervisory Authority",
          paragraphs: [
            "Under the GDPR, you have the right to request:",
          ],
          list: [
            "Access to your personal data.",
            "Rectification of inaccurate or incomplete data.",
            "Erasure of your personal data ('right to be forgotten'), where applicable.",
            "Restriction of processing or objection to processing based on legitimate interest.",
            "Data portability in a structured, machine-readable format.",
            "Withdrawal of consent at any time, without affecting the lawfulness of prior processing.",
          ],
          afterList: [
            `To exercise any of these rights, please write to ${COMPANY_LEGAL.privacyEmail} or by post to ${COMPANY.addressLine1}, ${COMPANY.addressLine2}.`,
            `You also have the right to lodge a complaint with the Portuguese Data Protection Authority — Comissão Nacional de Proteção de Dados (CNPD) at ${COMPANY_LEGAL.cnpdUrl}.`,
          ],
        },
      ];

  return (
    <main className="pt-36 sm:pt-44 bg-cream">
      <section className="py-16 lg:py-24 max-w-3xl mx-auto px-6 lg:px-12 space-y-10">
        <header className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-medium">
            {pt ? "RGPD · Proteção de Dados" : "GDPR · Data Protection"}
          </p>
          <h1 className="font-serif text-[40px] sm:text-[52px] leading-tight text-ink">
            {pt ? "Política de Privacidade" : "Privacy Policy"}
          </h1>
          <p className="text-[13px] text-muted font-light">
            {pt ? "Última atualização: " : "Last updated: "}
            {pt ? COMPANY_LEGAL.lastUpdatedPt : COMPANY_LEGAL.lastUpdatedEn}
          </p>
        </header>

        <div className="space-y-10 pt-8 border-t border-line">
          {sections.map((section) => (
            <article key={section.id} id={section.id} className="space-y-3.5">
              <h2 className="font-serif text-[24px] sm:text-[28px] text-ink">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[14px] text-body font-light leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="list-disc pl-5 space-y-2 text-[14px] text-body font-light leading-relaxed">
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
              {section.afterList &&
                section.afterList.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[14px] text-body font-light leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
            </article>
          ))}

          <aside className="p-5 bg-stone border border-line text-[13px] text-muted font-light leading-relaxed space-y-2">
            <p>
              {pt
                ? "Nota informativa: este documento tem caráter informativo e deve ser validado por aconselhamento jurídico antes da publicação final."
                : "Notice: this document is provided for informational purposes and should be reviewed by legal counsel prior to final publication."}
            </p>
            <p>
              <Link
                href={`/${locale}/cookies`}
                className="underline decoration-ink/35 underline-offset-4 text-ink hover:text-gold transition-colors"
              >
                {pt ? "Consultar Política de Cookies" : "View Cookie Policy"}
              </Link>
            </p>
          </aside>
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
