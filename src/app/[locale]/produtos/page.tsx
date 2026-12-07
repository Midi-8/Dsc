import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { normalizeLocale } from "@/i18n/locales";
import { CatalogExplorer } from "@/components/products/CatalogExplorer";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const pt = normalizeLocale((await params).locale) === "pt";
  return {
    title: pt ? "Produtos — Atoalhados" : "Products — Terry Textiles",
    description: pt
      ? "Toalhas de banho, roupões, toalhas de praia, toalhas de mesa e artigos derivados fabricados em Portugal pela DSC."
      : "Bath towels, bathrobes, beach towels, table linen, and derivative textiles manufactured in Portugal by DSC.",
  };
}

async function ProdutosContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";

  return (
    <main className="bg-white">
      <PageIntro
        title={
          pt
            ? "Descubra as coleções de atoalhados DSC."
            : "Discover all about DSC terry collections."
        }
        subtitle={pt ? "Portfólio de Produtos" : "Product Portfolio"}
        imageSrc="/images/products/banho.jpg"
        imageAlt="Coleções de atoalhados DSC"
      />

      <div id="conteudo" className="scroll-mt-20 pt-16 bg-white">
        <Suspense
          fallback={
            <div className="max-w-[1380px] mx-auto px-6 lg:px-12 py-20 text-sm text-muted">
              {pt ? "A carregar catálogo..." : "Loading catalog..."}
            </div>
          }
        >
          <CatalogExplorer locale={locale} />
        </Suspense>
      </div>

      <section className="py-20 bg-stone border-t border-line">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-3 font-medium">
              {pt ? "MARCA PRÓPRIA & CONFEÇÃO" : "PRIVATE LABEL & CONFECTION"}
            </p>
            <h2 className="font-serif text-[34px] sm:text-[44px] leading-tight text-ink mb-3">
              {pt
                ? "Especificações adaptadas à sua coleção."
                : "Specifications tailored to your collection."}
            </h2>
            <p className="text-[15px] text-body font-light">
              {pt
                ? "Produzimos em medidas, acabamentos, bordados e etiquetagem definidos por cada cliente."
                : "We produce to exact client sizes, finishes, embroidery, and labeling."}
            </p>
          </div>
          <Link
            href={`/${locale}/contactos`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-ink text-white text-[13px] tracking-[0.06em] hover:bg-gold transition-colors duration-200 self-start lg:self-auto"
          >
            <span>{pt ? "Pedir informação" : "Request info"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function ProdutosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <ProdutosContent params={params} />
    </Suspense>
  );
}
