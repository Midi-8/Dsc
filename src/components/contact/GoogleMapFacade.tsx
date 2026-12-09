"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { useConsent } from "@/components/legal/ConsentProvider";
import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

export function GoogleMapFacade({ locale }: { locale: Locale }) {
  const { consent, hydrated, grantThirdParty } = useConsent();
  const t = DICTIONARY[locale].mapFacade;

  const canLoadMap = hydrated && Boolean(consent?.thirdParty);
  const mapLang = locale === "pt" ? "pt-PT" : "en";

  if (canLoadMap) {
    return (
      <iframe
        title={t.iframeTitle}
        src={`${COMPANY.mapEmbed}&hl=${mapLang}`}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-stone px-6 py-12">
      <div className="max-w-lg text-center space-y-5 bg-white border border-line p-8 sm:p-10 shadow-sm">
        <div className="w-11 h-11 rounded-full bg-stone text-ink mx-auto flex items-center justify-center">
          <MapPin className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-medium">
            {t.eyebrow}
          </p>
          <h3 className="font-serif text-[26px] leading-snug text-ink">
            {COMPANY.addressLine1}, {COMPANY.addressLine2}
          </h3>
          <p className="text-[13px] text-body font-light leading-relaxed">
            {t.description}{" "}
            <Link
              href={`/${locale}/cookies`}
              className="underline decoration-ink/35 underline-offset-4 text-ink hover:text-gold transition-colors"
            >
              {t.policyLink}
            </Link>
            .
          </p>
        </div>

        <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={grantThirdParty}
            className="btn-dsc-orange px-6 py-3 rounded-full bg-ink text-white text-[13px] font-medium tracking-[0.015em] cursor-pointer"
          >
            {t.acceptButton}
          </button>

          <a
            href={`https://www.google.com/maps?q=${COMPANY.coordinates.lat},${COMPANY.coordinates.lng}&hl=${mapLang}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-sweep text-[13px] text-muted hover:text-ink transition-colors"
          >
            {t.externalLink}
          </a>
        </div>
      </div>
    </div>
  );
}
