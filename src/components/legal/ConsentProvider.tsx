"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  buildConsentState,
  CONSENT_STORAGE_KEY,
  readStoredConsent,
  writeStoredConsent,
  type CookieConsentState,
} from "@/lib/consent";

type HydratedConsent = CookieConsentState | null | undefined;

const listeners = new Set<() => void>();
let cachedRawKey: string | null | undefined;
let cachedSnapshot: CookieConsentState | null = null;

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_STORAGE_KEY || e.key === null) {
      cachedRawKey = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): CookieConsentState | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    raw = null;
  }

  if (raw !== cachedRawKey || cachedRawKey === undefined) {
    cachedRawKey = raw;
    cachedSnapshot = readStoredConsent();
  }

  return cachedSnapshot;
}

function getServerSnapshot(): undefined {
  return undefined;
}

interface ConsentContextValue {
  consent: CookieConsentState | null;
  hydrated: boolean;
  preferencesOpen: boolean;
  bannerOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  savePreferences: (prefs: { analytics: boolean; thirdParty: boolean }) => void;
  grantThirdParty: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const snapshot: HydratedConsent = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const hydrated = snapshot !== undefined;
  const consent = snapshot ?? null;
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const persist = useCallback(
    (next: { analytics: boolean; thirdParty: boolean }) => {
      const state = buildConsentState(next);
      writeStoredConsent(state);
      cachedRawKey = JSON.stringify(state);
      cachedSnapshot = state;
      for (const listener of listeners) {
        listener();
      }
      setPreferencesOpen(false);
    },
    []
  );

  const acceptAll = useCallback(() => {
    persist({ analytics: true, thirdParty: true });
  }, [persist]);

  const rejectAll = useCallback(() => {
    persist({ analytics: false, thirdParty: false });
  }, [persist]);

  const savePreferences = useCallback(
    (prefs: { analytics: boolean; thirdParty: boolean }) => {
      persist(prefs);
    },
    [persist]
  );

  const grantThirdParty = useCallback(() => {
    persist({
      analytics: consent?.analytics ?? false,
      thirdParty: true,
    });
  }, [consent, persist]);

  const openPreferences = useCallback(() => {
    setPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setPreferencesOpen(false);
  }, []);

  // Keep the cookie consent system ready in code without auto-opening on page load.
  // Flip to `true` if non-essential marketing/tracking cookies are enabled in the future.
  const AUTO_SHOW_COOKIE_BANNER = false;
  const bannerOpen =
    hydrated && ((AUTO_SHOW_COOKIE_BANNER && consent === null) || preferencesOpen);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hydrated,
        preferencesOpen,
        bannerOpen,
        acceptAll,
        rejectAll,
        savePreferences,
        grantThirdParty,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}
