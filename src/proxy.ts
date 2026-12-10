import { NextRequest, NextResponse } from "next/server";

const isDev = process.env.NODE_ENV === "development";
const isProd = process.env.NODE_ENV === "production";
const isHttpsDeployment = Boolean(
  process.env.VERCEL || process.env.ENABLE_HSTS === "true"
);
const isHstsEnabled = isProd && process.env.ENABLE_HSTS === "true";

function buildCspHeader(nonce: string): string {
  // Style exception: Framer Motion inline transform/clip-path styles and next/image
  // responsive inline styles apply DOM `style="..."` attributes, which cannot carry a
  // nonce in CSP. Keeping `'unsafe-inline'` in `style-src` prevents console violations
  // while `script-src` strictly enforces nonces with zero `'unsafe-inline'`.
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com https://va.vercel-scripts.com${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self' https://challenges.cloudflare.com https://vitals.vercel-insights.com https://*.ingest.sentry.io https://*.ingest.de.sentry.io https://*.ingest.us.sentry.io",
    "frame-src 'self' https://www.google.com https://maps.google.com https://challenges.cloudflare.com",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    ...(isHttpsDeployment ? ["upgrade-insecure-requests"] : []),
  ];

  return directives.join("; ");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const localeFromPath =
    pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";

  // Keep local development (`next dev`) free of strict CSP/X-Frame-Options so HMR,
  // Next.js DevTools, and embedded localhost previews never get blocked, while still
  // passing x-locale so <html lang> is accurate in dev too.
  if (isDev) {
    const devHeaders = new Headers(request.headers);
    devHeaders.set("x-locale", localeFromPath);
    return NextResponse.next({
      request: {
        headers: devHeaders,
      },
    });
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const cspHeaderValue = buildCspHeader(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-locale", localeFromPath);
  requestHeaders.set("Content-Security-Policy", cspHeaderValue);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set("Content-Security-Policy", cspHeaderValue);
  response.headers.set("Cross-Origin-Resource-Policy", "same-origin");
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );

  if (isHstsEnabled) {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }

  return response;
}

export const config = {
  matcher: [
    {
      source:
        "/((?!api/|_next/static|_next/image|favicon.ico|icon.svg|manifest.webmanifest|robots.txt|sitemap.xml|images/|videos/|\\.well-known/).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
