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
    "https://www.google.com/maps?q=41.342554,-8.384385&hl=pt&z=15&output=embed",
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
