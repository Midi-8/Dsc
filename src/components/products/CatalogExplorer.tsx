"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductItem,
} from "@/data/products";
import type { Locale } from "@/i18n/locales";
import { LUXURY_EASE } from "@/components/ui/Reveal";

type CatKey = "all" | ProductCategory;
const VALID_KEYS: CatKey[] = ["all", "banho", "roupoes", "praia", "mesa"];

export function CatalogExplorer({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("cat") as CatKey | null;
  const paramCat: CatKey =
    initialParam && VALID_KEYS.includes(initialParam) ? initialParam : "all";

  const [selectedCat, setSelectedCat] = useState<CatKey | null>(null);
  const [selected, setSelected] = useState<ProductItem | null>(null);
  const category = selectedCat ?? paramCat;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const filtered =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === category);

  return (
    <>
      {/* Animated Filter Tabs with Framer Motion layoutId */}
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-line pb-1">
          <div className="flex flex-wrap items-center gap-7" role="tablist">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCat(cat.key)}
                  className={`relative pb-3.5 text-[13px] transition-colors cursor-pointer ${
                    active
                      ? "text-ink font-medium"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {cat.label[locale]}
                  {active && (
                    <m.span
                      layoutId="catalog-filter-underline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-muted pb-3 tabular-nums">
            {filtered.length}{" "}
            {locale === "pt"
              ? filtered.length === 1
                ? "artigo"
                : "artigos"
              : filtered.length === 1
              ? "article"
              : "articles"}
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1380px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <m.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <m.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                onClick={() => setSelected(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={item.name[locale]}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] bg-beige overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.name[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
                  />
                  <Image
                    src={item.hoverImage}
                    alt={`${item.name[locale]} — detalhe DSC`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-0 scale-[1.06] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
                  />
                  <div className="absolute bottom-4 left-4 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span className="px-3.5 py-2 bg-cream/92 backdrop-blur-md text-ink text-[11px] uppercase tracking-[0.14em]">
                      {locale === "pt" ? "Ver detalhes" : "Quick view"}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] uppercase tracking-[0.14em] text-muted mb-1">
                  {item.categoryLabel[locale]}
                </p>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-serif text-[26px] text-ink leading-snug group-hover:text-ink-soft transition-colors">
                    {item.name[locale]}
                  </h2>
                  <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-ink group-hover:translate-x-1 transition-all shrink-0" />
                </div>
                <p className="text-[13px] text-body font-light mt-1 leading-relaxed">
                  {item.subtitle[locale]}
                </p>
              </m.article>
            ))}
          </AnimatePresence>
        </m.div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selected && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-6"
          >
            <m.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cream max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 relative shadow-2xl border border-line"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar"
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-cream/90 text-ink flex items-center justify-center hover:bg-ink hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <div className="relative aspect-square md:aspect-auto min-h-[300px] bg-beige">
                <Image
                  src={selected.image}
                  alt={selected.name[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>

              <div className="p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-gold font-medium mb-3">
                    {selected.categoryLabel[locale]}
                  </p>
                  <h3 className="font-serif text-[34px] leading-tight text-ink mb-4">
                    {selected.name[locale]}
                  </h3>
                  <p className="text-[14px] text-body font-light leading-relaxed mb-8">
                    {selected.description[locale]}
                  </p>

                  <dl className="border-t border-line divide-y divide-line text-[13px]">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-muted">
                        {locale === "pt" ? "Aplicação" : "Application"}
                      </dt>
                      <dd className="text-ink text-right font-medium">
                        {selected.application[locale]}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-muted">
                        {locale === "pt" ? "Acabamentos" : "Finishes"}
                      </dt>
                      <dd className="text-ink text-right font-medium">
                        {selected.finish[locale]}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-muted">
                        {locale === "pt" ? "Personalização" : "Customization"}
                      </dt>
                      <dd className="text-ink text-right font-medium">
                        {selected.customization[locale]}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-8 mt-8 border-t border-line">
                  <Link
                    href={`/${locale}/contactos?produto=${encodeURIComponent(
                      selected.name[locale]
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-ink text-white text-[12px] tracking-[0.1em] uppercase hover:bg-gold transition-colors duration-200"
                  >
                    <span>
                      {locale === "pt"
                        ? "Pedir informação sobre este artigo"
                        : "Inquire about this article"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
