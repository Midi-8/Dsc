import { z } from "zod";

export const CONTACT_LIMITS = {
  nomeMin: 2,
  nomeMax: 120,
  emailMax: 160,
  telefoneMax: 40,
  assuntoMin: 2,
  assuntoMax: 150,
  mensagemMin: 10,
  mensagemMax: 2000,
} as const;

export type ContactFieldName =
  | "nome"
  | "telefone"
  | "email"
  | "assunto"
  | "mensagem"
  | "rgpd"
  | "turnstileToken";

export type ContactValidationCode =
  | "nome_required"
  | "nome_too_short"
  | "nome_too_long"
  | "email_required"
  | "email_invalid"
  | "email_too_long"
  | "telefone_invalid"
  | "telefone_too_long"
  | "assunto_too_short"
  | "assunto_too_long"
  | "mensagem_required"
  | "mensagem_too_short"
  | "mensagem_too_long"
  | "rgpd_required"
  | "turnstile_required";

const PHONE_REGEX = /^[+\d\s().-]+$/;

export const contactFormSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, { message: "nome_required" })
    .min(CONTACT_LIMITS.nomeMin, { message: "nome_too_short" })
    .max(CONTACT_LIMITS.nomeMax, { message: "nome_too_long" }),
  telefone: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.telefoneMax, { message: "telefone_too_long" })
    .refine(
      (val) => {
        if (val.length === 0) return true;
        const digitsCount = val.replace(/\D/g, "").length;
        return PHONE_REGEX.test(val) && digitsCount >= 6;
      },
      { message: "telefone_invalid" }
    )
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .min(1, { message: "email_required" })
    .max(CONTACT_LIMITS.emailMax, { message: "email_too_long" })
    .email({ message: "email_invalid" }),
  assunto: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.assuntoMax, { message: "assunto_too_long" })
    .refine(
      (val) => val.length === 0 || val.length >= CONTACT_LIMITS.assuntoMin,
      { message: "assunto_too_short" }
    )
    .optional()
    .default(""),
  mensagem: z
    .string()
    .trim()
    .min(1, { message: "mensagem_required" })
    .min(CONTACT_LIMITS.mensagemMin, { message: "mensagem_too_short" })
    .max(CONTACT_LIMITS.mensagemMax, { message: "mensagem_too_long" }),
  rgpd: z.boolean().refine((val) => val === true, {
    message: "rgpd_required",
  }),
  website: z.string().optional().default(""),
  turnstileToken: z.string().optional().default(""),
  locale: z.enum(["pt", "en"]).optional().default("pt"),
  formStartedAt: z.number().finite().optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormParsed = z.output<typeof contactFormSchema>;

const VALID_FIELDS = new Set<ContactFieldName>([
  "nome",
  "telefone",
  "email",
  "assunto",
  "mensagem",
  "rgpd",
  "turnstileToken",
]);

export function extractFieldErrors(
  error: z.ZodError<ContactFormInput>
): Partial<Record<ContactFieldName, ContactValidationCode>> {
  const fieldErrors: Partial<Record<ContactFieldName, ContactValidationCode>> =
    {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (
      typeof field === "string" &&
      VALID_FIELDS.has(field as ContactFieldName)
    ) {
      const key = field as ContactFieldName;
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message as ContactValidationCode;
      }
    }
  }

  return fieldErrors;
}
