import { Suspense } from "react";
import type { Metadata } from "next";
import { buildLocaleAlternates, normalizeLocale } from "@/i18n/locales";
import { HeroSection } from "@/components/home/HeroSection";
import { HeritageSticky } from "@/components/home/HeritageSticky";
import { SustainabilitySplit } from "@/components/home/SustainabilitySplit";
import { SustainabilityAndContact } from "@/components/home/SustainabilityAndContact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const pt = locale === "pt";
  return {
    title: pt
      ? "DSC Têxteis - Atoalhados & Confeção Têxtil em Portugal"
      : "DSC Têxteis - Terry Textiles & Tailored Manufacturing in Portugal",
    description: pt
      ? "Domingos Silva & Cunha, Lda. (DSC) - Fabricação, comercialização e serviços de confeção de atoalhados em Roriz, Santo Tirso. Experiência desde 1993. ISO 9001."
      : "Domingos Silva & Cunha, Lda. (DSC) - Family-owned Portuguese manufacturer of terry textiles and tailored confection in Roriz, Santo Tirso since 1993. ISO 9001.",
    alternates: buildLocaleAlternates(locale),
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
    <main className="bg-white space-y-6 sm:space-y-8">
      <HeroSection locale={locale} />
      <HeritageSticky locale={locale} />
      <SustainabilitySplit locale={locale} />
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
