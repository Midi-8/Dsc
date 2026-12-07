"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import type { Locale } from "@/i18n/locales";

export function ContactInteractive({ locale }: { locale: Locale }) {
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
  const [customMessage, setCustomMessage] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [rgpd, setRgpd] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);
  const [status, setStatus] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const mensagem = customMessage ?? defaultMessage;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (honeypot.trim().length > 0) return;

    const now = Date.now();
    if (now - lastSubmittedAt < 8000) {
      setStatus({
        type: "error",
        message: pt
          ? "Por favor, aguarde alguns segundos antes de enviar novamente."
          : "Please wait a few seconds before submitting again.",
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!nome.trim() || !emailValid || !mensagem.trim() || !rgpd) {
      setStatus({
        type: "error",
        message:
          !emailValid && email.trim()
            ? pt
              ? "Por favor, indique um endereço de email válido."
              : "Please enter a valid email address."
            : pt
              ? "Por favor, preencha os campos obrigatórios e aceite o consentimento."
              : "Please complete the required fields and accept consent.",
      });
      return;
    }

    setLastSubmittedAt(now);
    setStatus({
      type: "success",
      message: pt
        ? "Mensagem registada com sucesso. A equipa da DSC entrará em contacto brevemente."
        : "Your message has been received. The DSC team will get back to you shortly.",
    });
    setNome("");
    setTelefone("");
    setEmail("");
    setCustomMessage("");
    setRgpd(false);
  }

  const inputClass =
    "w-full bg-transparent border-0 border-b border-ink/25 py-3.5 text-[15px] text-ink placeholder:text-muted/80 focus:outline-none transition-colors";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
      {/* Left Column: Exact LASA "WHERE TO FIND US" block */}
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
            <span className="text-muted">
              {pt ? "Telefone: " : "Phone: "}
            </span>
            <a
              href={COMPANY.phoneHref}
              className="link-sweep font-normal text-ink hover:text-gold transition-colors duration-250 tabular-nums"
            >
              {COMPANY.phoneDisplay}
            </a>
          </p>

          <p>
            <span className="text-muted">Email: </span>
            <a
              href={`mailto:${COMPANY.email}`}
              className="link-sweep font-normal text-ink hover:text-gold transition-colors duration-250"
            >
              {COMPANY.email}
            </a>
          </p>
        </div>
      </div>

      {/* Right Column: Exact LASA "LET'S TALK" minimal underline form */}
      <div className="lg:col-span-7 lg:pl-8">
        <h2 className="font-serif text-[32px] sm:text-[38px] leading-[1.16] text-ink mb-8">
          {pt ? "Enviar mensagem" : "Send a message"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="field-sweep">
              <label htmlFor="nome" className="sr-only">
                {pt ? "Nome *" : "Name *"}
              </label>
              <input
                id="nome"
                type="text"
                required
                maxLength={120}
                autoComplete="name"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder={pt ? "Nome *" : "Name *"}
                className={inputClass}
              />
            </div>

            <div className="field-sweep">
              <label htmlFor="telefone" className="sr-only">
                {pt ? "Telefone" : "Phone Number"}
              </label>
              <input
                id="telefone"
                type="tel"
                maxLength={40}
                autoComplete="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                placeholder={pt ? "Telefone" : "Phone Number"}
                className={inputClass}
              />
            </div>
          </div>

          <div className="field-sweep">
            <label htmlFor="email" className="sr-only">
              {pt ? "Endereço de Email *" : "Email Address *"}
            </label>
            <input
              id="email"
              type="email"
              required
              maxLength={160}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={pt ? "Endereço de Email *" : "Email Address *"}
              className={inputClass}
            />
          </div>

          <div className="field-sweep">
            <label htmlFor="mensagem" className="sr-only">
              {pt ? "Mensagem *" : "Message *"}
            </label>
            <textarea
              id="mensagem"
              rows={4}
              required
              maxLength={2000}
              value={mensagem}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder={pt ? "Mensagem *" : "Message *"}
              className={`${inputClass} block resize-y`}
            />
          </div>

          {/* Exact LASA consent statement */}
          <label className="flex items-start gap-3 text-[13px] text-muted font-light leading-relaxed cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={rgpd}
              onChange={(e) => setRgpd(e.target.checked)}
              className="mt-1 accent-ink shrink-0"
            />
            <span>
              {pt
                ? "Ao submeter os dados do formulário, autoriza a Domingos Silva & Cunha, Lda. a utilizar a informação fornecida para responder ao seu pedido."
                : "By submitting the form data, you are consenting to Domingos Silva & Cunha, Lda. using the information to respond to your inquiry."}
            </span>
          </label>

          {status && (
            <div
              role="status"
              className={`text-[14px] p-4 border ${
                status.type === "error"
                  ? "border-red-300 bg-red-50 text-red-800"
                  : "border-ink/25 bg-stone text-ink"
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="btn-dsc-orange group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-ink text-white text-[13px] font-medium tracking-[0.015em] cursor-pointer"
            >
              <span>{pt ? "Enviar" : "Send"}</span>
              <ArrowRight
                className="w-4 h-4 transition-[translate] duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
