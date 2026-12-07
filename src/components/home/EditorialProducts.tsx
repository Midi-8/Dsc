"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_LOOKBOOK_LINES } from "@/data/products";
import type { Locale } from "@/i18n/locales";
import { FadeIn } from "@/components/ui/Reveal";

export function EditorialProducts({ locale }: { locale: Locale }) {
  const pt = locale === "pt";
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="produtos"
      className="scroll-mt-16 bg-stone border-b border-line"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Full-bleed interactive photography (mirrors LASA Home Section 9) */}
        <div className="relative min-h-[440px] sm:min-h-[540px] lg:min-h-[720px] bg-[#1E232A] overflow-hidden order-2 lg:order-1">
          {FEATURED_LOOKBOOK_LINES.map((line, idx) => (
            <div
              key={line.cat}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                idx === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={line.image}
                alt={line.title[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 bg-gradient-to-t from-black/65 via-black/20 to-transparent text-white flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/75 mb-1 tabular-nums">
                    {line.num} · DSC
                  </p>
                  <p className="font-serif text-[26px] leading-tight">
                    {line.title[locale]}
                  </p>
                </div>
                <span className="text-[12px] text-white/80 font-light hidden sm:inline max-w-[240px] text-right">
                  {line.desc[locale]}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right 50%: LASA Brand / Product Portfolio panel */}
        <div className="px-6 sm:px-12 lg:px-20 xl:px-24 py-20 lg:py-28 flex flex-col justify-center order-1 lg:order-2">
          <div className="max-w-xl">
            <FadeIn>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-5 font-medium">
                {pt ? "PORTFÓLIO DE PRODUTOS" : "PRODUCT PORTFOLIO"}
              </p>
              <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.08] text-ink mb-6">
                {pt
                  ? "Descubra todas as linhas de atoalhados no universo DSC."
                  : "Discover all terry lines in the DSC universe."}
              </h2>
              <p className="text-[15px] text-body font-light leading-[1.75] mb-9">
                {pt
                  ? "Fabricamos e comercializamos atoalhados — toalhas de banho, roupões, toalhas de praia, toalhas de mesa e artigos derivados — adaptados a retalho, hotelaria e marca própria."
                  : "We manufacture and commercialize terry textiles — bath towels, bathrobes, beach towels, table linen, and derivative articles — tailored for retail, hospitality, and private label."}
              </p>
            </FadeIn>

            {/* Interactive 4-line architectural index */}
            <div className="border-t border-ink/15 divide-y divide-ink/15 mb-10">
              {FEATURED_LOOKBOOK_LINES.map((line, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <Link
                    key={line.cat}
                    href={`/${locale}/produtos?cat=${line.cat}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={`group py-4 flex items-center justify-between gap-4 transition-colors ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-[11px] tabular-nums text-gold font-medium">
                        {line.num}
                      </span>
                      <span className="font-serif text-[23px] sm:text-[26px] leading-tight">
                        {line.title[locale]}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                );
              })}
            </div>

            <FadeIn delay={0.12}>
              <Link
                href={`/${locale}/produtos`}
                className="link-editorial text-[13px] uppercase tracking-[0.14em] text-ink font-medium group"
              >
                <span>{pt ? "Ver todos os produtos" : "See all products"}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
