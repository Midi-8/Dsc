"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useConsent } from "@/components/legal/ConsentProvider";
import { DICTIONARY } from "@/i18n/dictionary";
import type { CookieConsentState } from "@/lib/consent";
import type { Locale } from "@/i18n/locales";

function CookieConsentDialog({
  locale,
  consent,
  preferencesOpen,
  onAcceptAll,
  onRejectAll,
  onSavePreferences,
  onClose,
}: {
  locale: Locale;
  consent: CookieConsentState | null;
  preferencesOpen: boolean;
  onAcceptAll: () => void;
  onRejectAll: () => void;
  onSavePreferences: (prefs: {
    analytics: boolean;
    thirdParty: boolean;
  }) => void;
  onClose: () => void;
}) {
  const t = DICTIONARY[locale].cookieConsent;
  const [customizing, setCustomizing] = useState(preferencesOpen);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    consent?.analytics ?? false
  );
  const [thirdPartyEnabled, setThirdPartyEnabled] = useState(
    consent?.thirdParty ?? false
  );

  useEffect(() => {
    if (!preferencesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [preferencesOpen, onClose]);

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-50 max-h-[82svh] overflow-y-auto bg-white border border-line shadow-[0_20px_60px_rgba(14,34,53,0.16)] p-5 sm:p-6 text-ink"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-medium mb-1">
            {t.eyebrow}
          </p>
          <h2
            id="cookie-consent-title"
            className="font-serif text-[19px] sm:text-[22px] leading-snug text-ink"
          >
            {t.title}
          </h2>
        </div>

        {consent !== null && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-muted hover:text-ink hover:border-ink/40 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        )}
      </div>

      <p className="text-[13px] text-body font-light leading-relaxed mb-4">
        {t.description}{" "}
        <Link
          href={`/${locale}/cookies`}
          className="underline decoration-ink/35 underline-offset-4 text-ink hover:text-gold transition-colors"
        >
          {t.cookiesPolicyLink}
        </Link>{" "}
        ·{" "}
        <Link
          href={`/${locale}/privacidade`}
          className="underline decoration-ink/35 underline-offset-4 text-ink hover:text-gold transition-colors"
        >
          {t.privacyPolicyLink}
        </Link>
        .
      </p>

      {customizing && (
        <div className="mb-5 pt-4 border-t border-line space-y-3.5">
          {/* Necessary */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[13px] font-medium text-ink">
                {t.categories.necessary.title}
              </p>
              <p className="text-[12px] text-muted font-light leading-relaxed">
                {t.categories.necessary.description}
              </p>
            </div>
            <span className="text-[11px] uppercase tracking-[0.14em] text-muted font-medium shrink-0 pt-0.5">
              {t.alwaysActive}
            </span>
          </div>

          {/* Statistics / Analytics */}
          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <span className="block text-[13px] font-medium text-ink">
                {t.categories.analytics.title}
              </span>
              <span className="block text-[12px] text-muted font-light leading-relaxed">
                {t.categories.analytics.description}
              </span>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="mt-1 h-4 w-4 accent-ink shrink-0 cursor-pointer"
            />
          </label>

          {/* Third-party / Maps */}
          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <span className="block text-[13px] font-medium text-ink">
                {t.categories.thirdParty.title}
              </span>
              <span className="block text-[12px] text-muted font-light leading-relaxed">
                {t.categories.thirdParty.description}
              </span>
            </div>
            <input
              type="checkbox"
              checked={thirdPartyEnabled}
              onChange={(e) => setThirdPartyEnabled(e.target.checked)}
              className="mt-1 h-4 w-4 accent-ink shrink-0 cursor-pointer"
            />
          </label>
        </div>
      )}

      {/* Equal-prominence Accept & Reject buttons + Customize */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onRejectAll}
          className="flex-1 min-w-[120px] px-4 py-2.5 rounded-full border border-ink bg-ink text-white text-[12px] font-medium tracking-[0.02em] hover:bg-ink-soft hover:border-ink-soft transition-colors cursor-pointer"
        >
          {t.rejectAll}
        </button>

        <button
          type="button"
          onClick={onAcceptAll}
          className="flex-1 min-w-[120px] px-4 py-2.5 rounded-full border border-ink bg-ink text-white text-[12px] font-medium tracking-[0.02em] hover:bg-ink-soft hover:border-ink-soft transition-colors cursor-pointer"
        >
          {t.acceptAll}
        </button>

        {customizing ? (
          <button
            type="button"
            onClick={() =>
              onSavePreferences({
                analytics: analyticsEnabled,
                thirdParty: thirdPartyEnabled,
              })
            }
            className="w-full px-4 py-2.5 rounded-full border border-gold bg-gold text-white text-[12px] font-medium tracking-[0.02em] hover:opacity-90 transition-opacity cursor-pointer"
          >
            {t.savePreferences}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCustomizing(true)}
            className="w-full pt-1 text-center text-[12px] text-muted hover:text-ink underline decoration-line underline-offset-4 transition-colors cursor-pointer"
          >
            {t.customize}
          </button>
        )}
      </div>
    </aside>
  );
}

export function CookieConsent({ locale }: { locale: Locale }) {
  const {
    consent,
    bannerOpen,
    preferencesOpen,
    acceptAll,
    rejectAll,
    savePreferences,
    closePreferences,
  } = useConsent();

  if (!bannerOpen) return null;

  return (
    <CookieConsentDialog
      key={`${consent?.updatedAt ?? "initial"}-${preferencesOpen ? "prefs" : "banner"}`}
      locale={locale}
      consent={consent}
      preferencesOpen={preferencesOpen}
      onAcceptAll={acceptAll}
      onRejectAll={rejectAll}
      onSavePreferences={savePreferences}
      onClose={closePreferences}
    />
  );
}
