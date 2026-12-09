const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

interface TurnstileSiteverifyResponse {
  success: boolean;
  "error-codes"?: string[];
}

export interface TurnstileVerificationResult {
  success: boolean;
  skipped?: boolean;
  reason?: string;
}

/**
 * Verifies a Cloudflare Turnstile token server-side.
 * Fails closed: rejects if verification fails, times out, or secret is missing in production.
 */
export async function verifyTurnstileToken({
  token,
  ip,
}: {
  token: string;
  ip: string;
}): Promise<TurnstileVerificationResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const isTestMode = process.env.CONTACT_TEST_MODE === "true";

  if (!secret) {
    if (process.env.NODE_ENV === "production" && !isTestMode) {
      return { success: false, reason: "turnstile_not_configured" };
    }
    return { success: true, skipped: true };
  }

  const trimmedToken = token.trim();
  if (!trimmedToken) {
    return { success: false, reason: "missing_token" };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: trimmedToken,
    });
    if (ip && ip !== "unknown") {
      body.set("remoteip", ip);
    }

    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return { success: false, reason: `http_${response.status}` };
    }

    const data = (await response.json()) as TurnstileSiteverifyResponse;
    if (!data.success) {
      return {
        success: false,
        reason: data["error-codes"]?.join(",") || "verification_failed",
      };
    }

    return { success: true };
  } catch {
    return { success: false, reason: "verification_error" };
  }
}
