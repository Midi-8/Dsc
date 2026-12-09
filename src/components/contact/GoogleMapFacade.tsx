import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";

export function GoogleMapFacade({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale].mapFacade;
  const mapLang = locale === "pt" ? "pt-PT" : "en";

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
