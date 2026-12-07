import type { Locale } from "@/i18n/locales";

export type ProductCategory = "banho" | "roupoes" | "praia" | "mesa";

export interface ProductItem {
  id: string;
  category: ProductCategory;
  categoryLabel: Record<Locale, string>;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  image: string;
  hoverImage: string;
  application: Record<Locale, string>;
  finish: Record<Locale, string>;
  customization: Record<Locale, string>;
}

export const PRODUCT_CATEGORIES: {
  key: "all" | ProductCategory;
  label: Record<Locale, string>;
}[] = [
  { key: "all", label: { pt: "Todos", en: "All" } },
  { key: "banho", label: { pt: "Toalhas de Banho", en: "Bath Towels" } },
  { key: "roupoes", label: { pt: "Roupões", en: "Bathrobes" } },
  { key: "praia", label: { pt: "Toalhas de Praia", en: "Beach Towels" } },
  { key: "mesa", label: { pt: "Mesa & Derivados", en: "Table & Derivatives" } },
];

export const FEATURED_LOOKBOOK_LINES = [
  {
    cat: "banho" as const,
    num: "01",
    title: { pt: "Toalhas de Banho", en: "Bath Towels" },
    desc: {
      pt: "Felpo de algodão macio e absorvente para lar, retalho e hotelaria.",
      en: "Soft, absorbent cotton terry for home, retail, and hospitality.",
    },
    image: "/images/products/banho.jpg",
    hoverImage: "/images/factory/real_toalhas_empilhadas.jpg",
    span: "lg:col-span-7",
    aspect: "aspect-[16/11]",
    offset: "",
  },
  {
    cat: "roupoes" as const,
    num: "02",
    title: { pt: "Roupões", en: "Bathrobes" },
    desc: {
      pt: "Modelos em felpo ou ninho de abelha com acabamento cuidado.",
      en: "Terry and waffle silhouettes finished with clean tailoring.",
    },
    image: "/images/products/roupoes.jpg",
    hoverImage: "/images/factory/real_inspecao_fabrica.jpg",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5]",
    offset: "lg:mt-16",
  },
  {
    cat: "praia" as const,
    num: "03",
    title: { pt: "Toalhas de Praia", en: "Beach Towels" },
    desc: {
      pt: "Texturas leves, generosas e resistentes para coleções de verão.",
      en: "Generous, quick-drying textures built for coastal collections.",
    },
    image: "/images/products/praia.jpg",
    hoverImage: "/images/factory/real_carrinhos_toalhas.jpg",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5]",
    offset: "",
  },
  {
    cat: "mesa" as const,
    num: "04",
    title: {
      pt: "Toalhas de Mesa & Derivados",
      en: "Table Linen & Derivatives",
    },
    desc: {
      pt: "Atoalhados de mesa e artigos têxteis derivados feitos à medida.",
      en: "Tailored table textiles and home derivatives crafted to spec.",
    },
    image: "/images/products/mesa.jpg",
    hoverImage: "/images/factory/real_bobines_linhas.jpg",
    span: "lg:col-span-7",
    aspect: "aspect-[16/11]",
    offset: "lg:mt-14",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "banho-classico",
    category: "banho",
    categoryLabel: { pt: "Toalhas de Banho", en: "Bath Towels" },
    name: { pt: "Toalhas de Banho Clássicas", en: "Classic Bath Towels" },
    subtitle: {
      pt: "Felpo de algodão equilibrado para lar, retalho e marca própria.",
      en: "Balanced cotton terry for home, retail, and private label.",
    },
    description: {
      pt: "Toalhas de banho confecionadas com bainhas duplas cuidadas e toque macio, concebidas para oferecer elevada absorção e estabilidade após lavagens frequentes.",
      en: "Bath towels tailored with precise double hems and a soft hand feel, crafted for reliable absorbency and lasting dimensional stability.",
    },
    image: "/images/products/banho.jpg",
    hoverImage: "/images/factory/real_toalhas_empilhadas.jpg",
    application: {
      pt: "Lar, Retalho e Marca Própria",
      en: "Home, Retail & Private Label",
    },
    finish: {
      pt: "Bainha dupla · Etiquetagem à medida",
      en: "Double hem · Custom labeling",
    },
    customization: {
      pt: "Cores, medidas, bordado e embalagem",
      en: "Colors, sizes, embroidery & packaging",
    },
  },
  {
    id: "banho-hotelaria",
    category: "banho",
    categoryLabel: { pt: "Toalhas de Banho", en: "Bath Towels" },
    name: { pt: "Linha Hotelaria & Contract", en: "Hospitality & Contract" },
    subtitle: {
      pt: "Estrutura encorpada pensada para utilização intensiva.",
      en: "Substantial terry structure built for high-frequency laundering.",
    },
    description: {
      pt: "Desenvolvida para responder às exigências de hotelaria e alojamento, combinando conforto envolvente com costuras reforçadas e resistência duradoura.",
      en: "Engineered for hotels, spas, and hospitality groups, combining enveloping comfort with reinforced stitching and long service life.",
    },
    image: "/images/factory/real_toalhas_empilhadas.jpg",
    hoverImage: "/images/brand/marca.jpg",
    application: {
      pt: "Hotelaria, Spas e Alojamento",
      en: "Hotels, Spas & Hospitality",
    },
    finish: {
      pt: "Costuras reforçadas · Alta durabilidade",
      en: "Reinforced seams · High durability",
    },
    customization: {
      pt: "Bordado institucional ou etiqueta tecida",
      en: "Institutional embroidery or woven label",
    },
  },
  {
    id: "roupoes-spa",
    category: "roupoes",
    categoryLabel: { pt: "Roupões", en: "Bathrobes" },
    name: { pt: "Roupões Conforto & Spa", en: "Spa & Comfort Bathrobes" },
    subtitle: {
      pt: "Corte envolvente em felpo ou ninho de abelha.",
      en: "Enveloping tailoring in plush terry or waffle weave.",
    },
    description: {
      pt: "Roupões com gola xaile ou quimono, bolsos aplicados e cinto integrado, confecionados com atenção minuciosa ao cair da peça e ao acabamento interior.",
      en: "Shawl-collar and kimono bathrobes with patch pockets and stitched belts, tailored for clean drape and tactile comfort.",
    },
    image: "/images/products/roupoes.jpg",
    hoverImage: "/images/factory/real_inspecao_fabrica.jpg",
    application: { pt: "Lar, Spas e Hotelaria", en: "Home, Spas & Hospitality" },
    finish: {
      pt: "Gola xaile ou quimono · Costuras limpas",
      en: "Shawl or kimono collar · Clean seams",
    },
    customization: {
      pt: "Tamanhos S a XXL · Personalização de marca",
      en: "Sizes S to XXL · Brand customization",
    },
  },
  {
    id: "praia-lazer",
    category: "praia",
    categoryLabel: { pt: "Toalhas de Praia", en: "Beach Towels" },
    name: { pt: "Toalhas de Praia & Lazer", en: "Beach & Leisure Towels" },
    subtitle: {
      pt: "Texturas leves, generosas e resistentes ao exterior.",
      en: "Generous, lightweight textures crafted for sun and leisure.",
    },
    description: {
      pt: "Toalhas de praia pensadas para coleções sazonais e resorts, conciliando dimensões amplas, secagem prática e resistência ao uso exterior.",
      en: "Beach towels tailored for seasonal retail collections and resorts, balancing generous proportions with quick drying and outdoor durability.",
    },
    image: "/images/products/praia.jpg",
    hoverImage: "/images/factory/real_carrinhos_toalhas.jpg",
    application: { pt: "Praia, Piscina e Resorts", en: "Beach, Pool & Resorts" },
    finish: {
      pt: "Bainhas lisas ou franjas · Texturas caneladas",
      en: "Flat hems or fringes · Ribbed textures",
    },
    customization: {
      pt: "Dimensões especiais · Marca própria",
      en: "Custom dimensions · Private label",
    },
  },
  {
    id: "mesa-derivados",
    category: "mesa",
    categoryLabel: { pt: "Mesa & Derivados", en: "Table & Derivatives" },
    name: {
      pt: "Toalhas de Mesa & Derivados",
      en: "Table Linen & Derivatives",
    },
    subtitle: {
      pt: "Atoalhados de mesa e artigos têxteis derivados.",
      en: "Table textiles and tailored home textile derivatives.",
    },
    description: {
      pt: "Toalhas de mesa, guardanapos e artigos derivados confecionados à medida com rigor nos cantos, bainhas e caimento natural do tecido.",
      en: "Tablecloths, napkins, and derivative textile articles finished with crisp mitered corners, fine hems, and natural drape.",
    },
    image: "/images/products/mesa.jpg",
    hoverImage: "/images/factory/real_bobines_linhas.jpg",
    application: {
      pt: "Lar, Decoração e Restauração",
      en: "Home, Interiors & Dining",
    },
    finish: {
      pt: "Canto mitrado ou bainha fina",
      en: "Mitered corners or fine hem",
    },
    customization: {
      pt: "Medidas especiais por encomenda",
      en: "Bespoke sizes on request",
    },
  },
  {
    id: "felpo-detalhe",
    category: "banho",
    categoryLabel: { pt: "Toalhas de Banho", en: "Bath Towels" },
    name: { pt: "Conjuntos de Banho & Tapetes", en: "Bath Sets & Bath Mats" },
    subtitle: {
      pt: "Soluções coordenadas de rosto, mão, banho e piso.",
      en: "Coordinated face, hand, bath, and floor mat suites.",
    },
    description: {
      pt: "Conjuntos completos confecionados em harmonia de gramagem e acabamento, prontos para distribuição em retalho ou projetos hoteleiros.",
      en: "Complete coordinated bath suites tailored in matching weights and finishes for retail shelves or hospitality projects.",
    },
    image: "/images/brand/marca.jpg",
    hoverImage: "/images/factory/real_palete_toalhas.jpg",
    application: {
      pt: "Retalho, Boutiques e Hotelaria",
      en: "Retail, Boutiques & Hotels",
    },
    finish: {
      pt: "Moldura estruturada · Conjunto coordenado",
      en: "Structured border · Coordinated set",
    },
    customization: {
      pt: "Embalagem e etiquetas EAN por cliente",
      en: "Client packaging & EAN labeling",
    },
  },
];
