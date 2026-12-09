import { NextRequest, NextResponse } from "next/server";
import { DICTIONARY } from "@/i18n/dictionary";
import { normalizeLocale, type Locale } from "@/i18n/locales";
import {
  MailerConfigurationError,
  sendContactEmail,
} from "@/lib/contact/mailer";
import { sanitizeContactPayload } from "@/lib/contact/sanitize";
import {
  contactFormSchema,
  extractFieldErrors,
  type ContactFieldName,
  type ContactValidationCode,
} from "@/lib/contact/schema";

// Next.js 16 runs Route Handlers on the Node.js runtime by default;
// `export const runtime` is incompatible with `cacheComponents: true`.

function translateFieldErrors(
  codes: Partial<Record<ContactFieldName, ContactValidationCode>>,
  locale: Locale
): Partial<Record<ContactFieldName, string>> {
  const dict = DICTIONARY[locale].contactForm.validation;
  const translated: Partial<Record<ContactFieldName, string>> = {};
  for (const [field, code] of Object.entries(codes)) {
    if (code) {
      translated[field as ContactFieldName] = dict[code];
    }
  }
  return translated;
}

function methodNotAllowedResponse() {
  return NextResponse.json(
    { ok: false, code: "method_not_allowed", error: "Method not allowed." },
    {
      status: 405,
      headers: { Allow: "POST" },
    }
  );
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_json", error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, code: "invalid_body", error: "Invalid request body." },
      { status: 400 }
    );
  }

  const localeGuess = normalizeLocale(
    typeof (rawBody as { locale?: unknown }).locale === "string"
      ? (rawBody as { locale: string }).locale
      : "pt"
  );
  const t = DICTIONARY[localeGuess].contactForm;

  const parsed = contactFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrorCodes = extractFieldErrors(parsed.error);
    return NextResponse.json(
      {
        ok: false,
        code: "validation_error",
        error: t.genericError,
        fieldErrors: translateFieldErrors(fieldErrorCodes, localeGuess),
      },
      { status: 422 }
    );
  }

  // Honeypot rejection
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "spam_detected",
        error: t.genericError,
      },
      { status: 422 }
    );
  }

  const sanitized = sanitizeContactPayload(parsed.data);

  try {
    const result = await sendContactEmail(sanitized);
    console.info(`[api/contact] Delivered via ${result.provider}`);
    return NextResponse.json(
      {
        ok: true,
        message: t.success,
      },
      { status: 200 }
    );
  } catch (err) {
    if (err instanceof MailerConfigurationError) {
      console.error("[api/contact] Mailer not configured");
    } else {
      console.error("[api/contact] Email delivery failed");
    }
    return NextResponse.json(
      {
        ok: false,
        code: "delivery_failed",
        error: t.serverError,
      },
      { status: 500 }
    );
  }
}

export function GET() {
  return methodNotAllowedResponse();
}

export function PUT() {
  return methodNotAllowedResponse();
}

export function PATCH() {
  return methodNotAllowedResponse();
}

export function DELETE() {
  return methodNotAllowedResponse();
}

export function OPTIONS() {
  return methodNotAllowedResponse();
}

export function HEAD() {
  return methodNotAllowedResponse();
}
