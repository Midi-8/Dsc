import { Suspense, type ReactNode } from "react";
import { headers } from "next/headers";
import { AnalyticsGate } from "@/components/analytics/AnalyticsGate";
import { ConsentProvider } from "@/components/legal/ConsentProvider";
import { CookieConsent } from "@/components/legal/CookieConsent";
import { SiteShell } from "@/components/layout/SiteShell";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { COMPANY, SITE_URL } from "@/data/company";
import { LOCALES, normalizeLocale } from "@/i18n/locales";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: `${COMPANY.short} - ${COMPANY.name}`,
  alternateName: COMPANY.brand,
  url: SITE_URL,
  foundingDate: COMPANY.founded,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.addressLine1,
    addressLocality: "Roriz",
    addressRegion: "Santo Tirso",
    postalCode: "4795-512",
    addressCountry: "PT",
  },
  telephone: "+351-252-881-145",
  email: COMPANY.email,
};

async function LocaleShell({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <ConsentProvider>
      <MotionProvider>
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORG_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <SiteShell locale={locale} footer={<SiteFooter locale={locale} />}>
          {children}
        </SiteShell>
        <CookieConsent locale={locale} />
        <AnalyticsGate />
      </MotionProvider>
    </ConsentProvider>
  );
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <LocaleShell params={params}>{children}</LocaleShell>
    </Suspense>
  );
}
