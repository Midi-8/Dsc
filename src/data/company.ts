import type { Locale } from "@/i18n/locales";

export const SITE_URL = "https://www.dsc-texteis.com";

export const COMPANY = {
  name: "Domingos Silva & Cunha, Lda.",
  brand: "DSC Têxteis",
  short: "DSC",
  founder: "Domingos Magalhães da Silva",
  experienceSince: "1993",
  founded: "2001",
  certification: "ISO 9001",
  addressLine1: "Rua Quinta do Pinheiro, nº 74",
  addressLine2: "4795-512 Roriz, Santo Tirso",
  country: "Portugal",
  phoneDisplay: "+351 252 881 145",
  phoneHref: "tel:+351252881145",
  email: "geral@dsc-texteis.com",
  coordinates: { lat: 41.342554, lng: -8.384385 },
  mapEmbed:
    "https://www.google.com/maps?q=41.342554,-8.384385&t=k&z=17&output=embed",
} as const;

/**
 * Dados societários e prazos para as páginas legais (RGPD).
 * Campos marcados com `TODO:` devem ser confirmados pela gerência / revisão jurídica.
 */
export const COMPANY_LEGAL = {
  // Obtido do histórico do repositório (ficheiros legados); confirmar na certidão permanente.
  nipc: "505 528 606", // TODO: confirmar NIPC/NIF na certidão permanente
  shareCapital: "TODO: confirmar capital social (ex.: 50.000,00 €)",
  registryOffice: "TODO: confirmar Conservatória do Registo Comercial",
  privacyEmail: COMPANY.email,
  cnpdUrl: "https://www.cnpd.pt",
  lastUpdatedPt: "9 de dezembro de 2026",
  lastUpdatedEn: "December 9, 2026",
  retention: {
    contactInquiriesPt:
      "TODO: confirmar prazo de conservação para pedidos comerciais (ex.: 24 meses após o último contacto ou até conclusão da diligência pré-contratual).",
    contactInquiriesEn:
      "TODO: confirm retention period for commercial inquiries (e.g., 24 months after last contact or until pre-contractual steps conclude).",
    contractualTaxPt:
      "10 anos (obrigação legal fiscal e contabilística em Portugal, quando exista relação comercial).",
    contractualTaxEn:
      "10 years (statutory tax and accounting obligation in Portugal, where a commercial relationship exists).",
    securityLogsPt:
      "Até 10 minutos na janela de rate limiting (memória/Redis) e registos técnicos transitórios sem conteúdo pessoal desnecessário.",
    securityLogsEn:
      "Up to 10 minutes in the rate-limiting window (memory/Redis) and transient technical logs without unnecessary personal content.",
    consentRecordPt: "180 dias (6 meses) ou até alteração/retirada pelo utilizador.",
    consentRecordEn: "180 days (6 months) or until modified/withdrawn by the user.",
  },
} as const;

export interface FundedProject {
  id: string;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  note: Record<Locale, string>;
  highlight?: boolean;
  details: {
    label: Record<Locale, string>;
    value: string;
    prominent?: boolean;
  }[];
}

export const FUNDED_PROJECTS: FundedProject[] = [
  {
    id: "descarbonizacao",
    highlight: true,
    tag: {
      pt: "Descarbonização Industrial",
      en: "Industrial Decarbonization",
    },
    title: {
      pt: "Projeto de Descarbonização",
      en: "Decarbonization Project",
    },
    description: {
      pt: "Instalação de UPAC para produção e armazenamento de energia elétrica solar e substituição de empilhadores movidos a combustíveis fósseis.",
      en: "Installation of a solar self-consumption production and storage unit (UPAC) and replacement of fossil-fuel forklifts.",
    },
    note: {
      pt: "Objetivo: Descarbonização do setor industrial e empresarial.",
      en: "Objective: Decarbonization of the industrial and business sector.",
    },
    details: [
      {
        label: { pt: "Entidade promotora", en: "Promoter" },
        value: "Domingos Silva & Cunha, Lda.",
      },
      {
        label: { pt: "Investimento", en: "Investment" },
        value: "168.253,00 €",
        prominent: true,
      },
    ],
  },
  {
    id: "qualificacao",
    tag: {
      pt: "Projeto n.º 1447 · SI Qualificação PME",
      en: "Project No. 1447 · SME Qualification",
    },
    title: {
      pt: "Qualificação de Processos & Certificação ISO 9001",
      en: "Process Qualification & ISO 9001 Certification",
    },
    description: {
      pt: "Qualificação dos processos internos, criação de novas competências e abordagem a novos mercados, com implementação do Sistema de Gestão pela Qualidade e consequente Certificação ISO 9001.",
      en: "Qualification of internal processes, new capabilities, and market access, culminating in the implementation of our ISO 9001 Quality Management System.",
    },
    note: {
      pt: "Execução certificada de 96,60% do investimento elegível total aprovado · Roriz, Santo Tirso.",
      en: "Certified execution of 96.60% of approved eligible investment · Roriz, Santo Tirso.",
    },
    details: [
      {
        label: { pt: "Custo total elegível", en: "Total eligible cost" },
        value: "86.201,09 €",
        prominent: true,
      },
      {
        label: { pt: "Apoio financeiro UE", en: "EU financial support" },
        value: "38.790,49 €",
      },
    ],
  },
  {
    id: "internacionalizacao",
    tag: {
      pt: "NORTE-02-0752-FEDER-012955",
      en: "NORTE-02-0752-FEDER-012955",
    },
    title: {
      pt: "Projeto de Internacionalização",
      en: "Internationalization Project",
    },
    description: {
      pt: "Conhecimento dos mercados externos, promoção e prospeção internacional com vista à exportação, reforçando a competitividade das PME na Região Norte.",
      en: "External market research, international promotion, and export prospecting to strengthen SME competitiveness in Northern Portugal.",
    },
    note: {
      pt: "Objetivos: promoção do trabalho qualificado, criação de produtos de gama própria, incremento do volume de negócios, abordagem aos mercados internacionais e exportação do produto nacional.",
      en: "Objectives: skilled employment, own-range product creation, revenue growth, international market entry, and national exports.",
    },
    details: [
      {
        label: { pt: "Custo total elegível", en: "Total eligible cost" },
        value: "166.125,61 €",
        prominent: true,
      },
      {
        label: { pt: "Apoio UE (FEDER)", en: "EU Support (FEDER)" },
        value: "74.756,52 €",
      },
      {
        label: { pt: "Período de execução", en: "Execution period" },
        value: "01-04-2016 a 01-10-2018",
      },
    ],
  },
];
