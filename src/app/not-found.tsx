import Link from "next/link";
import { headers } from "next/headers";
import { ArrowLeft } from "lucide-react";
import { normalizeLocale } from "@/i18n/locales";

export default async function NotFound() {
  const headerStore = await headers();
  const locale = normalizeLocale(headerStore.get("x-locale") ?? "pt");
  const pt = locale === "pt";

  return (
    <main
      id="main-content"
      className="min-h-screen bg-cream text-ink flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-lg text-center space-y-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold font-medium tabular-nums">
          404 · DSC Têxteis
        </p>
        <h1 className="font-serif text-[40px] sm:text-[54px] leading-[1.06] text-ink">
          {pt ? "Página não encontrada." : "Page not found."}
        </h1>
        <p className="text-[15px] text-body font-light leading-relaxed">
          {pt
            ? "O endereço solicitado não existe ou foi movido. Regresse à página inicial para continuar a navegar."
            : "The requested address does not exist or has been moved. Return to the home page to continue browsing."}
        </p>
        <p className="text-[13px] text-muted font-light leading-relaxed">
          {pt
            ? "Page not found — return to the English or Portuguese home page below."
            : "Página não encontrada — regresse à página inicial em Português ou Inglês abaixo."}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${locale}`}
            className="btn-dsc-orange group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ink text-white text-[13px] font-medium tracking-[0.015em]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="w-4 h-4 transition-[translate] duration-300 ease-out group-hover:-translate-x-1"
              strokeWidth={1.7}
            />
            <span>{pt ? "Início (PT)" : "Home (EN)"}</span>
          </Link>

          <Link
            href={pt ? "/en" : "/pt"}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-line text-ink text-[13px] font-medium tracking-[0.015em] hover:border-gold hover:text-gold transition-colors duration-200"
          >
            <span>{pt ? "Home (EN)" : "Início (PT)"}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
