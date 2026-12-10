"use client";

import { useEffect } from "react";
import Link from "next/link";
import * as Sentry from "@sentry/nextjs";

export default function GlobalError({
  error,
  retry,
  reset,
}: {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}) {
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
    <html lang="pt">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          backgroundColor: "#FFFFFF",
          color: "#0E2235",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <main
          id="main-content"
          style={{ maxWidth: "540px", textAlign: "center" }}
        >
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#C86D14",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            DSC Têxteis · Domingos Silva &amp; Cunha, Lda.
          </p>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "40px",
              lineHeight: 1.08,
              fontWeight: 400,
              margin: "0 0 16px",
            }}
          >
            Ocorreu um erro inesperado.
          </h1>
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.65,
              color: "#464E56",
              margin: "0 0 8px",
            }}
          >
            Não foi possível apresentar a página. Por favor, tente novamente.
          </p>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.65,
              color: "#6E747A",
              margin: "0 0 28px",
            }}
          >
            An unexpected error occurred. Please try again.
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={handleRetry}
              style={{
                padding: "12px 24px",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: "#0E2235",
                color: "#FFFFFF",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Tentar novamente / Try again
            </button>

            <Link
              href="/pt"
              style={{
                padding: "12px 22px",
                borderRadius: "9999px",
                border: "1px solid #DFDBD3",
                color: "#0E2235",
                fontSize: "13px",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Início (PT)
            </Link>
            <Link
              href="/en"
              style={{
                padding: "12px 22px",
                borderRadius: "9999px",
                border: "1px solid #DFDBD3",
                color: "#0E2235",
                fontSize: "13px",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Home (EN)
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
