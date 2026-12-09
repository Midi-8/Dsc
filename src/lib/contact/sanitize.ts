import type { ContactFormParsed } from "@/lib/contact/schema";
import type { Locale } from "@/i18n/locales";

// Strip ASCII control characters except newline (\n)
const CONTROL_CHARS_EXCEPT_LF = /[\u0000-\u0009\u000B-\u001F\u007F]/g;
// Strip all ASCII control chars including CR and LF (for headers)
const ALL_CONTROL_AND_NEWLINES = /[\u0000-\u001F\u007F\r\n]+/g;
const HTML_TAG_REGEX = /<[^>]*>/g;

export function stripHtmlTags(value: string): string {
  return value.replace(HTML_TAG_REGEX, "");
}

/**
 * Sanitizes single-line fields and email header values (name, subject, email, phone)
 * to prevent CRLF / header injection attacks.
 */
export function sanitizeHeaderValue(value: string): string {
  return stripHtmlTags(value.normalize("NFC"))
    .replace(ALL_CONTROL_AND_NEWLINES, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/**
 * Sanitizes multi-line body text while preserving intentional line breaks.
 */
export function sanitizeMessageBody(value: string): string {
  return stripHtmlTags(value.normalize("NFC").replace(/\r\n?/g, "\n"))
    .replace(CONTROL_CHARS_EXCEPT_LF, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface SanitizedContactData {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
  locale: Locale;
}

export function sanitizeContactPayload(
  data: ContactFormParsed
): SanitizedContactData {
  return {
    nome: sanitizeHeaderValue(data.nome),
    email: sanitizeHeaderValue(data.email).toLowerCase(),
    telefone: sanitizeHeaderValue(data.telefone),
    assunto: sanitizeHeaderValue(data.assunto),
    mensagem: sanitizeMessageBody(data.mensagem),
    locale: data.locale,
  };
}
