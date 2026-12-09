export interface CookieConsentState {
  version: 1;
  necessary: true;
  analytics: boolean;
  thirdParty: boolean;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = "dsc_cookie_consent";
export const CONSENT_COOKIE_NAME = "dsc_cookie_consent";
export const CONSENT_MAX_AGE_DAYS = 180;
export const CONSENT_MAX_AGE_SECONDS = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60;

export function buildConsentState({
  analytics,
  thirdParty,
}: {
  analytics: boolean;
  thirdParty: boolean;
}): CookieConsentState {
  return {
    version: 1,
    necessary: true,
    analytics,
    thirdParty,
    updatedAt: new Date().toISOString(),
  };
}

function parseConsentJson(raw: string | null | undefined): CookieConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (
      parsed &&
      parsed.version === 1 &&
      typeof parsed.analytics === "boolean" &&
      typeof parsed.thirdParty === "boolean" &&
      typeof parsed.updatedAt === "string"
    ) {
      return {
        version: 1,
        necessary: true,
        analytics: parsed.analytics,
        thirdParty: parsed.thirdParty,
        updatedAt: parsed.updatedAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function readStoredConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;

  try {
    const fromStorage = parseConsentJson(
      window.localStorage.getItem(CONSENT_STORAGE_KEY)
    );
    if (fromStorage) return fromStorage;
  } catch {
    // Ignore storage access errors in private browsing
  }

  try {
    const prefix = `${CONSENT_COOKIE_NAME}=`;
    const cookieMatch = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(prefix));
    if (cookieMatch) {
      const value = decodeURIComponent(cookieMatch.slice(prefix.length));
      return parseConsentJson(value);
    }
  } catch {
    // Ignore cookie parse errors
  }

  return null;
}

export function writeStoredConsent(state: CookieConsentState): void {
  if (typeof window === "undefined") return;

  const serialized = JSON.stringify(state);

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage write errors
  }

  try {
    const secureFlag =
      window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(
      serialized
    )}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie write errors
  }
}
