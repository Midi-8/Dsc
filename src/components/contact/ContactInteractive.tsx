"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { TurnstileWidget } from "@/components/contact/TurnstileWidget";
import { COMPANY } from "@/data/company";
import { DICTIONARY } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import {
  CONTACT_LIMITS,
  contactFormSchema,
  extractFieldErrors,
  type ContactFieldName,
} from "@/lib/contact/schema";

type FormState = "idle" | "loading" | "success" | "error";

interface ApiResponseBody {
  ok?: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Partial<Record<ContactFieldName, string>>;
}

export function ContactInteractive({ locale }: { locale: Locale }) {
  const t = DICTIONARY[locale].contactForm;
  const searchParams = useSearchParams();
  const produtoParam = searchParams.get("produto");

  const defaultMessage = produtoParam
    ? locale === "pt"
      ? `Pedido de informação sobre ${produtoParam}.`
      : `Information request regarding ${produtoParam}.`
    : "";

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [assunto, setAssunto] = useState("");
  const [customMessage, setCustomMessage] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [rgpd, setRgpd] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);

  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

  const [formState, setFormState] = useState<FormState>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<ContactFieldName, string>>
  >({});

  const nomeRef = useRef<HTMLInputElement>(null);
  const telefoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const assuntoRef = useRef<HTMLInputElement>(null);
  const mensagemRef = useRef<HTMLTextAreaElement>(null);
  const rgpdRef = useRef<HTMLInputElement>(null);

  const mensagem = customMessage ?? defaultMessage;

  function focusFirstInvalid(
    errors: Partial<Record<ContactFieldName, string>>
  ) {
    const order: {
      field: ContactFieldName;
      ref: { current: HTMLElement | null };
    }[] = [
      { field: "nome", ref: nomeRef },
      { field: "telefone", ref: telefoneRef },
      { field: "email", ref: emailRef },
      { field: "assunto", ref: assuntoRef },
      { field: "mensagem", ref: mensagemRef },
      { field: "rgpd", ref: rgpdRef },
    ];
    for (const item of order) {
      if (errors[item.field]) {
        item.ref.current?.focus();
        break;
      }
    }
  }

  function clearFieldError(field: ContactFieldName) {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (formState === "loading") return;

    const payload = {
      nome,
      telefone,
      email,
      assunto,
      mensagem,
      rgpd,
      website: honeypot,
      turnstileToken,
      locale,
      formStartedAt: formStartedAtRef.current || undefined,
    };

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const codes = extractFieldErrors(parsed.error);
      const translated: Partial<Record<ContactFieldName, string>> = {};
      for (const [field, code] of Object.entries(codes)) {
        if (code) {
          translated[field as ContactFieldName] = t.validation[code];
        }
      }
      setFieldErrors(translated);
      setFormState("error");
      setStatusMessage(t.genericError);
      focusFirstInvalid(translated);
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      const turnstileErr = {
        turnstileToken: t.validation.turnstile_required,
      };
      setFieldErrors(turnstileErr);
      setFormState("error");
      setStatusMessage(t.validation.turnstile_required);
      return;
    }

    setFieldErrors({});
    setFormState("loading");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const body = (await response.json().catch(() => ({}))) as ApiResponseBody;

      if (!response.ok || !body.ok) {
        const serverFieldErrors = body.fieldErrors ?? {};
        setFieldErrors(serverFieldErrors);
        setFormState("error");
        setStatusMessage(
          body.error ||
            (response.status === 429 ? t.rateLimitError : t.serverError)
        );
        if (turnstileSiteKey) {
          setTurnstileResetSignal((s) => s + 1);
        }
        focusFirstInvalid(serverFieldErrors);
        return;
      }

      setFormState("success");
      setStatusMessage(body.message || t.success);
      setNome("");
      setTelefone("");
      setEmail("");
      setAssunto("");
      setCustomMessage("");
      setHoneypot("");
      setRgpd(false);
      setTurnstileToken("");
      formStartedAtRef.current = Date.now();
      if (turnstileSiteKey) {
        setTurnstileResetSignal((s) => s + 1);
      }
    } catch {
      setFormState("error");
      setStatusMessage(t.networkError);
      if (turnstileSiteKey) {
        setTurnstileResetSignal((s) => s + 1);
      }
    }
  }

  function inputClass(hasError: boolean) {
    return `floating-input peer w-full bg-transparent border-0 border-b pt-2 pb-2.5 text-[15px] text-ink placeholder-transparent focus:outline-none transition-colors ${
      hasError ? "border-red-600" : "border-ink/25"
    }`;
  }

  function labelClass(hasError: boolean) {
    return `floating-label pointer-events-none absolute left-0 top-6 text-[15px] transition-all duration-200 ease-out peer-focus:top-0 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.14em] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em] ${
      hasError
        ? "text-red-700 peer-focus:text-red-700 peer-[:not(:placeholder-shown)]:text-red-700"
        : "text-muted peer-focus:text-gold peer-[:not(:placeholder-shown)]:text-ink/75"
    }`;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
      {/* Left Column: Location & Direct Contacts */}
      <div className="lg:col-span-5 space-y-10">
        <div>
          <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] text-ink">
            {COMPANY.addressLine1}, {COMPANY.addressLine2}
          </h2>
          <p className="text-[14px] text-muted font-light mt-3">
            {COMPANY.name} · {COMPANY.country}
          </p>
        </div>

        <div className="pt-8 border-t border-line space-y-5 text-[16px] text-ink font-light">
          <p>
            <span className="text-muted">{t.phoneLabel}</span>
            <a
              href={COMPANY.phoneHref}
              className="link-sweep font-normal text-ink hover:text-gold transition-colors duration-250 tabular-nums"
            >
              {COMPANY.phoneDisplay}
            </a>
          </p>

          <p>
            <span className="text-muted">{t.emailLabel}</span>
            <a
              href={`mailto:${COMPANY.email}`}
              className="link-sweep font-normal text-ink hover:text-gold transition-colors duration-250"
            >
              {COMPANY.email}
            </a>
          </p>
        </div>
      </div>

      {/* Right Column: Minimalist Floating-Label Contact Form */}
      <div className="lg:col-span-7 lg:pl-8">
        <h2 className="font-serif text-[32px] sm:text-[38px] leading-[1.16] text-ink mb-8">
          {t.heading}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-7" noValidate>
          {/* Honeypot field */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            <div>
              <div className="field-sweep relative pt-4">
                <input
                  ref={nomeRef}
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  maxLength={CONTACT_LIMITS.nomeMax}
                  autoComplete="name"
                  placeholder=" "
                  value={nome}
                  aria-invalid={Boolean(fieldErrors.nome)}
                  aria-describedby={fieldErrors.nome ? "nome-error" : undefined}
                  onChange={(e) => {
                    setNome(e.target.value);
                    clearFieldError("nome");
                  }}
                  className={inputClass(Boolean(fieldErrors.nome))}
                />
                <label
                  htmlFor="nome"
                  className={labelClass(Boolean(fieldErrors.nome))}
                >
                  {t.fields.nome}
                </label>
              </div>
              {fieldErrors.nome && (
                <p
                  id="nome-error"
                  role="alert"
                  className="mt-1.5 text-[12px] text-red-700"
                >
                  {fieldErrors.nome}
                </p>
              )}
            </div>

            <div>
              <div className="field-sweep relative pt-4">
                <input
                  ref={telefoneRef}
                  id="telefone"
                  name="telefone"
                  type="tel"
                  maxLength={CONTACT_LIMITS.telefoneMax}
                  autoComplete="tel"
                  placeholder=" "
                  value={telefone}
                  aria-invalid={Boolean(fieldErrors.telefone)}
                  aria-describedby={
                    fieldErrors.telefone ? "telefone-error" : undefined
                  }
                  onChange={(e) => {
                    setTelefone(e.target.value);
                    clearFieldError("telefone");
                  }}
                  className={inputClass(Boolean(fieldErrors.telefone))}
                />
                <label
                  htmlFor="telefone"
                  className={labelClass(Boolean(fieldErrors.telefone))}
                >
                  {t.fields.telefone}
                </label>
              </div>
              {fieldErrors.telefone && (
                <p
                  id="telefone-error"
                  role="alert"
                  className="mt-1.5 text-[12px] text-red-700"
                >
                  {fieldErrors.telefone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            <div>
              <div className="field-sweep relative pt-4">
                <input
                  ref={emailRef}
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={CONTACT_LIMITS.emailMax}
                  autoComplete="email"
                  placeholder=" "
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={
                    fieldErrors.email ? "email-error" : undefined
                  }
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  className={inputClass(Boolean(fieldErrors.email))}
                />
                <label
                  htmlFor="email"
                  className={labelClass(Boolean(fieldErrors.email))}
                >
                  {t.fields.email}
                </label>
              </div>
              {fieldErrors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-1.5 text-[12px] text-red-700"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <div className="field-sweep relative pt-4">
                <input
                  ref={assuntoRef}
                  id="assunto"
                  name="assunto"
                  type="text"
                  maxLength={CONTACT_LIMITS.assuntoMax}
                  placeholder=" "
                  value={assunto}
                  aria-invalid={Boolean(fieldErrors.assunto)}
                  aria-describedby={
                    fieldErrors.assunto ? "assunto-error" : undefined
                  }
                  onChange={(e) => {
                    setAssunto(e.target.value);
                    clearFieldError("assunto");
                  }}
                  className={inputClass(Boolean(fieldErrors.assunto))}
                />
                <label
                  htmlFor="assunto"
                  className={labelClass(Boolean(fieldErrors.assunto))}
                >
                  {t.fields.assunto}
                </label>
              </div>
              {fieldErrors.assunto && (
                <p
                  id="assunto-error"
                  role="alert"
                  className="mt-1.5 text-[12px] text-red-700"
                >
                  {fieldErrors.assunto}
                </p>
              )}
            </div>
          </div>

          <div>
            <div className="field-sweep relative pt-4">
              <textarea
                ref={mensagemRef}
                id="mensagem"
                name="mensagem"
                rows={4}
                required
                maxLength={CONTACT_LIMITS.mensagemMax}
                placeholder=" "
                value={mensagem}
                aria-invalid={Boolean(fieldErrors.mensagem)}
                aria-describedby={
                  fieldErrors.mensagem ? "mensagem-error" : undefined
                }
                onChange={(e) => {
                  setCustomMessage(e.target.value);
                  clearFieldError("mensagem");
                }}
                className={`${inputClass(Boolean(fieldErrors.mensagem))} block resize-y`}
              />
              <label
                htmlFor="mensagem"
                className={labelClass(Boolean(fieldErrors.mensagem))}
              >
                {t.fields.mensagem}
              </label>
            </div>
            {fieldErrors.mensagem && (
              <p
                id="mensagem-error"
                role="alert"
                className="mt-1.5 text-[12px] text-red-700"
              >
                {fieldErrors.mensagem}
              </p>
            )}
          </div>

          <div>
            <label className="flex items-start gap-3 text-[13px] text-muted font-light leading-relaxed cursor-pointer pt-1">
              <input
                ref={rgpdRef}
                id="rgpd"
                name="rgpd"
                type="checkbox"
                checked={rgpd}
                aria-invalid={Boolean(fieldErrors.rgpd)}
                aria-describedby={fieldErrors.rgpd ? "rgpd-error" : undefined}
                onChange={(e) => {
                  setRgpd(e.target.checked);
                  clearFieldError("rgpd");
                }}
                className="mt-1 accent-ink shrink-0"
              />
              <span>
                {t.consentPrefix}
                <Link
                  href={`/${locale}/privacidade`}
                  className="underline decoration-ink/35 underline-offset-4 text-ink hover:text-gold transition-colors"
                >
                  {t.consentLink}
                </Link>
                {t.consentSuffix}
              </span>
            </label>
            {fieldErrors.rgpd && (
              <p
                id="rgpd-error"
                role="alert"
                className="mt-1.5 text-[12px] text-red-700"
              >
                {fieldErrors.rgpd}
              </p>
            )}
          </div>

          {turnstileSiteKey && (
            <div>
              <TurnstileWidget
                siteKey={turnstileSiteKey}
                locale={locale}
                resetSignal={turnstileResetSignal}
                onTokenChange={(token) => {
                  setTurnstileToken(token);
                  if (token) clearFieldError("turnstileToken");
                }}
                onError={() => {
                  setFieldErrors((prev) => ({
                    ...prev,
                    turnstileToken: t.turnstileError,
                  }));
                }}
              />
              {fieldErrors.turnstileToken && (
                <p
                  id="turnstile-error"
                  role="alert"
                  className="mt-1.5 text-[12px] text-red-700"
                >
                  {fieldErrors.turnstileToken}
                </p>
              )}
            </div>
          )}

          <div aria-live="polite" aria-atomic="true">
            {(formState === "success" || formState === "error") &&
              statusMessage && (
                <div
                  role={formState === "error" ? "alert" : "status"}
                  className={`text-[14px] p-4 border ${
                    formState === "error"
                      ? "border-red-300 bg-red-50 text-red-800"
                      : "border-ink/25 bg-stone text-ink"
                  }`}
                >
                  {statusMessage}
                </div>
              )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={formState === "loading"}
              aria-busy={formState === "loading"}
              className="btn-dsc-orange group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-ink text-white text-[13px] font-medium tracking-[0.015em] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {formState === "loading" ? (
                <>
                  <Loader2
                    className="w-4 h-4 animate-spin"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{t.submitting}</span>
                </>
              ) : (
                <>
                  <span>{t.submit}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-[translate] duration-300 ease-out group-hover:translate-x-1"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
