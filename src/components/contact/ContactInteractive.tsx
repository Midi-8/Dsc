"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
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
  const pt = locale === "pt";
  const searchParams = useSearchParams();
  const produtoParam = searchParams.get("produto");

  const defaultMessage = produtoParam
    ? pt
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
    return `contact-input w-full bg-transparent border-0 border-b py-2 sm:py-2.5 text-[14px] sm:text-[15px] text-ink caret-gold placeholder:text-muted/40 focus:outline-none focus-visible:outline-none focus:ring-0 transition-colors duration-200 ${
      hasError ? "border-red-600" : "border-ink/18 hover:border-ink/40"
    }`;
  }

  function labelClass(hasError: boolean) {
    return `block text-[12px] sm:text-[13px] font-normal mb-1 transition-colors duration-300 ${
      hasError ? "text-red-700" : "text-ink/70 group-focus-within:text-gold"
    }`;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
      {/* Left Column: Pure Minimalist Contact Details (logo + name + address/phone/email) */}
      <div className="lg:col-span-5 lg:pt-2 space-y-4 sm:space-y-6">
        <div className="space-y-3 sm:space-y-5">
          <Image
            src="/images/brand/dsc-confeccoes-logo-dark.webp"
            alt="DSC Confecções"
            width={150}
            height={141}
            className="h-10 sm:h-16 lg:h-20 w-auto object-contain"
          />
          <h2 className="font-serif text-[21px] sm:text-[28px] lg:text-[32px] leading-[1.2] text-ink">
            {COMPANY.name}
          </h2>
        </div>

        <dl className="space-y-4 sm:space-y-6 text-[13.5px] sm:text-[15px] text-body font-light leading-relaxed">
          <div className="space-y-0.5 sm:space-y-1">
            <dt className="text-[11.5px] sm:text-[12px] font-medium text-gold tracking-[0.02em]">
              {pt ? "Localização" : "Location"}
            </dt>
            <dd className="text-ink">
              {COMPANY.addressLine1}
              <br />
              {COMPANY.addressLine2}, {COMPANY.country}
            </dd>
          </div>

          <div className="space-y-0.5 sm:space-y-1">
            <dt className="text-[11.5px] sm:text-[12px] font-medium text-gold tracking-[0.02em]">
              {pt ? "Telefone" : "Phone"}
            </dt>
            <dd>
              <a
                href={COMPANY.phoneHref}
                className="link-sweep text-ink font-normal hover:text-gold transition-colors duration-250 tabular-nums"
              >
                {COMPANY.phoneDisplay}
              </a>
            </dd>
          </div>

          <div className="space-y-0.5 sm:space-y-1">
            <dt className="text-[11.5px] sm:text-[12px] font-medium text-gold tracking-[0.02em]">
              Email
            </dt>
            <dd>
              <a
                href={`mailto:${COMPANY.email}`}
                className="link-sweep text-ink font-normal hover:text-gold transition-colors duration-250"
              >
                {COMPANY.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      {/* Right Column: Clean, Airy Editorial Contact Form */}
      <div className="lg:col-span-7 lg:pl-6 lg:pt-2">
        <div className="mb-6 sm:mb-10 space-y-1.5 sm:space-y-2">
          <h2 className="font-serif text-[22px] sm:text-[34px] lg:text-[40px] leading-[1.12] text-ink">
            {pt ? "Enviar mensagem." : "Send a message."}
          </h2>
          <p className="text-[12.5px] sm:text-[14px] text-muted font-light">
            {pt
              ? "Partilhe o seu pedido - respondemos com brevidade."
              : "Share your inquiry - we will get back to you promptly."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-8" noValidate>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
            <div className="group">
              <label
                htmlFor="nome"
                className={labelClass(Boolean(fieldErrors.nome))}
              >
                {pt ? "Nome" : "Name"}{" "}
                <span className="text-gold" aria-hidden="true">
                  *
                </span>
              </label>
              <div className="field-sweep">
                <input
                  ref={nomeRef}
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  maxLength={CONTACT_LIMITS.nomeMax}
                  autoComplete="name"
                  placeholder={pt ? "O seu nome" : "Your name"}
                  value={nome}
                  aria-invalid={Boolean(fieldErrors.nome)}
                  aria-describedby={fieldErrors.nome ? "nome-error" : undefined}
                  onChange={(e) => {
                    setNome(e.target.value);
                    clearFieldError("nome");
                  }}
                  style={{ outline: "none", boxShadow: "none" }}
                  className={inputClass(Boolean(fieldErrors.nome))}
                />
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

            <div className="group">
              <label
                htmlFor="telefone"
                className={labelClass(Boolean(fieldErrors.telefone))}
              >
                {pt ? "Telefone" : "Phone"}
              </label>
              <div className="field-sweep">
                <input
                  ref={telefoneRef}
                  id="telefone"
                  name="telefone"
                  type="tel"
                  maxLength={CONTACT_LIMITS.telefoneMax}
                  autoComplete="tel"
                  placeholder="+351"
                  value={telefone}
                  aria-invalid={Boolean(fieldErrors.telefone)}
                  aria-describedby={
                    fieldErrors.telefone ? "telefone-error" : undefined
                  }
                  onChange={(e) => {
                    setTelefone(e.target.value);
                    clearFieldError("telefone");
                  }}
                  style={{ outline: "none", boxShadow: "none" }}
                  className={inputClass(Boolean(fieldErrors.telefone))}
                />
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
            <div className="group">
              <label
                htmlFor="email"
                className={labelClass(Boolean(fieldErrors.email))}
              >
                Email{" "}
                <span className="text-gold" aria-hidden="true">
                  *
                </span>
              </label>
              <div className="field-sweep">
                <input
                  ref={emailRef}
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={CONTACT_LIMITS.emailMax}
                  autoComplete="email"
                  placeholder="nome@empresa.com"
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={
                    fieldErrors.email ? "email-error" : undefined
                  }
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  style={{ outline: "none", boxShadow: "none" }}
                  className={inputClass(Boolean(fieldErrors.email))}
                />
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

            <div className="group">
              <label
                htmlFor="assunto"
                className={labelClass(Boolean(fieldErrors.assunto))}
              >
                {pt ? "Assunto" : "Subject"}
              </label>
              <div className="field-sweep">
                <input
                  ref={assuntoRef}
                  id="assunto"
                  name="assunto"
                  type="text"
                  maxLength={CONTACT_LIMITS.assuntoMax}
                  placeholder={
                    pt ? "Informações ou orçamento" : "Inquiry or quotation"
                  }
                  value={assunto}
                  aria-invalid={Boolean(fieldErrors.assunto)}
                  aria-describedby={
                    fieldErrors.assunto ? "assunto-error" : undefined
                  }
                  onChange={(e) => {
                    setAssunto(e.target.value);
                    clearFieldError("assunto");
                  }}
                  style={{ outline: "none", boxShadow: "none" }}
                  className={inputClass(Boolean(fieldErrors.assunto))}
                />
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

          <div className="group">
            <label
              htmlFor="mensagem"
              className={labelClass(Boolean(fieldErrors.mensagem))}
            >
              {pt ? "Mensagem" : "Message"}{" "}
              <span className="text-gold" aria-hidden="true">
                *
              </span>
            </label>
            <div className="field-sweep">
              <textarea
                ref={mensagemRef}
                id="mensagem"
                name="mensagem"
                rows={3}
                required
                maxLength={CONTACT_LIMITS.mensagemMax}
                placeholder={
                  pt ? "Como podemos ajudar?" : "How can we help you?"
                }
                value={mensagem}
                aria-invalid={Boolean(fieldErrors.mensagem)}
                aria-describedby={
                  fieldErrors.mensagem ? "mensagem-error" : undefined
                }
                onChange={(e) => {
                  setCustomMessage(e.target.value);
                  clearFieldError("mensagem");
                }}
                style={{ outline: "none", boxShadow: "none" }}
                className={`${inputClass(Boolean(fieldErrors.mensagem))} block resize-y`}
              />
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
            <label className="flex items-start gap-2.5 sm:gap-3 text-[12px] sm:text-[13px] text-muted font-light leading-relaxed cursor-pointer">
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
                className="mt-1 accent-gold shrink-0"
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

          <div className="pt-1">
            <button
              type="submit"
              disabled={formState === "loading"}
              aria-busy={formState === "loading"}
              className="btn-dsc-orange group inline-flex items-center gap-2 sm:gap-2.5 px-5.5 py-2.5 sm:px-7 sm:py-3 rounded-full bg-ink text-white text-[12px] sm:text-[13px] font-medium tracking-[0.015em] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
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
