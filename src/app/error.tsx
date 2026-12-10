"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Sentry from "@sentry/nextjs";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  retry,
  reset,
}: {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}) {
  const pathname = usePathname();
  const pt = !(pathname === "/en" || pathname?.startsWith("/en/"));
  const locale = pt ? "pt" : "en";

  useEffect(() => {
    Sentry.captureException(error);
    console.error(error);
  }, [error]);

  function handleRetry() {
    if (retry) {
      retry();
      return;
    }
    reset?.();
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-cream text-ink flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-lg text-center space-y-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold font-medium tabular-nums">
          {pt ? "Erro · DSC Têxteis" : "Error · DSC Têxteis"}
        </p>
        <h1 className="font-serif text-[38px] sm:text-[50px] leading-[1.06] text-ink">
          {pt ? "Algo correu mal." : "Something went wrong."}
        </h1>
        <p className="text-[15px] text-body font-light leading-relaxed">
          {pt
            ? "Ocorreu um erro inesperado ao carregar esta página. Pode tentar novamente ou regressar à página inicial."
            : "An unexpected error occurred while loading this page. You can try again or return to the home page."}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRetry}
            className="btn-dsc-orange inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ink text-white text-[13px] font-medium tracking-[0.015em] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            <span>{pt ? "Tentar novamente" : "Try again"}</span>
          </button>

          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line text-ink text-[13px] font-medium tracking-[0.015em] hover:border-gold hover:text-gold transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            <span>{pt ? "Voltar ao início" : "Back to home"}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
