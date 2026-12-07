import { Suspense } from "react";
import type { Metadata } from "next";
import { normalizeLocale } from "@/i18n/locales";
import { HeroSection } from "@/components/home/HeroSection";
import { HeritageSticky } from "@/components/home/HeritageSticky";
import { EditorialProducts } from "@/components/home/EditorialProducts";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { SustainabilityAndContact } from "@/components/home/SustainabilityAndContact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const pt = normalizeLocale((await params).locale) === "pt";
  return {
    title: pt
      ? "DSC Têxteis — Atoalhados & Confeção Têxtil em Portugal"
      : "DSC Têxteis — Terry Textiles & Tailored Manufacturing in Portugal",
    description: pt
      ? "Domingos Silva & Cunha, Lda. (DSC) — Fabricação, comercialização e serviços de confeção de atoalhados em Roriz, Santo Tirso. Experiência desde 1993. ISO 9001."
      : "Domingos Silva & Cunha, Lda. (DSC) — Family-owned Portuguese manufacturer of terry textiles and tailored confection in Roriz, Santo Tirso since 1993. ISO 9001.",
  };
}

async function HomeContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);

  return (
    <main>
      <HeroSection locale={locale} />
      <HeritageSticky locale={locale} />
      <EditorialProducts locale={locale} />
      <ServicesShowcase locale={locale} />
      <SustainabilityAndContact locale={locale} />
    </main>
  );
}

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-cream" />}>
      <HomeContent params={params} />
    </Suspense>
  );
}
