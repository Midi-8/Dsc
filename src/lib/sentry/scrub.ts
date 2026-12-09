import type { ErrorEvent } from "@sentry/nextjs";

const SENSITIVE_KEYS = new Set([
  "nome",
  "name",
  "email",
  "telefone",
  "phone",
  "assunto",
  "subject",
  "mensagem",
  "message",
  "turnstiletoken",
  "website",
  "authorization",
  "cookie",
  "x-forwarded-for",
  "x-real-ip",
]);

function scrubRecord(input: unknown): unknown {
  if (!input || typeof input !== "object") return input;
  if (Array.isArray(input)) return input.map(scrubRecord);

  const output: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      output[key] = "[Filtered]";
    } else if (value && typeof value === "object") {
      output[key] = scrubRecord(value);
    } else {
      output[key] = value;
    }
  }
  return output;
}

export function scrubSentryEvent(event: ErrorEvent): ErrorEvent {
  if (event.user) {
    event.user = {
      ...event.user,
      email: undefined,
      ip_address: undefined,
      username: undefined,
    };
  }

  if (event.request) {
    if (event.request.headers) {
      event.request.headers = scrubRecord(event.request.headers) as Record<
        string,
        string
      >;
    }
    if (event.request.data) {
      event.request.data = scrubRecord(event.request.data);
    }
    event.request.cookies = undefined;
  }

  if (event.extra) {
    event.extra = scrubRecord(event.extra) as Record<string, unknown>;
  }

  return event;
}
