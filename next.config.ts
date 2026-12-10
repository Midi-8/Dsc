import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const isProd = process.env.NODE_ENV === "production";
const isHstsEnabled = isProd && process.env.ENABLE_HSTS === "true";

interface LegacyRedirectSpec {
  sources: string[];
  destination: string;
}

function buildLegacyRedirects() {
  const specs: LegacyRedirectSpec[] = [
    // Live www.dsc-texteis.com (Wix) & legacy static HTML home routes
    {
      sources: [
        "/home",
        "/home.html",
        "/home.php",
        "/index.html",
        "/index.php",
        "/html",
        "/html/index.html",
      ],
      destination: "/pt",
    },
    // About / Quem Somos
    {
      sources: [
        "/quem-somos",
        "/quem-somos.html",
        "/quem-somos.php",
        "/sobre",
        "/sobre.html",
        "/sobre.php",
        "/html/sobre.html",
      ],
      destination: "/pt/quem-somos",
    },
    {
      sources: ["/about", "/about.html", "/about.php"],
      destination: "/en/quem-somos",
    },
    // Services / Serviços
    {
      sources: [
        "/servicos",
        "/servicos.html",
        "/servicos.php",
        "/html/servicos.html",
      ],
      destination: "/pt/servicos",
    },
    {
      sources: ["/services", "/services.html", "/services.php"],
      destination: "/en/servicos",
    },
    // Quality Policy / Política da Qualidade
    {
      sources: [
        "/politica-qualidade",
        "/politica-qualidade.html",
        "/politica-qualidade.php",
      ],
      destination: "/pt/quem-somos#qualidade",
    },
    {
      sources: [
        "/quality-policy",
        "/quality-policy.html",
        "/quality-policy.php",
      ],
      destination: "/en/quem-somos#qualidade",
    },
    // Projects & Sustainability
    {
      sources: [
        "/projeto",
        "/projeto.html",
        "/projeto.php",
        "/sustentabilidade",
        "/sustentabilidade.html",
        "/sustentabilidade.php",
        "/html/sustentabilidade.html",
      ],
      destination: "/pt/qualidade-projetos",
    },
    {
      sources: [
        "/projeto-de-descarbonização",
        "/projeto-de-descarboniza%C3%A7%C3%A3o",
        "/projeto-de-descarbonizacao",
      ],
      destination: "/pt/qualidade-projetos#descarbonizacao",
    },
    {
      sources: [
        "/internacionalizacao",
        "/internacionalizacao.html",
        "/internacionalizacao.php",
      ],
      destination: "/pt/qualidade-projetos#internacionalizacao",
    },
    // Contacts / Contactos
    {
      sources: [
        "/contactos",
        "/contactos.html",
        "/contactos.php",
        "/html/contactos.html",
      ],
      destination: "/pt/contactos",
    },
    {
      sources: ["/contacts", "/contacts.html", "/contacts.php"],
      destination: "/en/contactos",
    },
    // Discontinued catalog/products -> closest service overview (no product catalog on new site)
    {
      sources: [
        "/produtos",
        "/produtos.html",
        "/produtos.php",
        "/catalogo",
        "/catalogo.html",
        "/catalogo.php",
        "/html/catalogo.html",
      ],
      destination: "/pt/servicos",
    },
    {
      sources: ["/products", "/products.html", "/products.php"],
      destination: "/en/servicos",
    },
    // Discontinued blog -> company overview
    {
      sources: ["/blog", "/blog.html", "/blog.php", "/html/blog.html"],
      destination: "/pt/quem-somos",
    },
  ];

  return specs.flatMap((spec) =>
    spec.sources.map((source) => ({
      source,
      destination: spec.destination,
      permanent: true,
    }))
  );
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  // Note: `cacheComponents` / `partialPrefetching` are intentionally disabled because
  // per-request CSP nonces in `src/proxy.ts` require dynamic server rendering so every
  // HTML document and framework bootstrap `<script>` receives the fresh request nonce.
  images: {
    formats: ["image/webp"],
    qualities: [75, 82, 88, 95],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920, 2200],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return buildLegacyRedirects();
  },
  async headers() {
    if (!isProd) {
      return [];
    }

    return [
      {
        // Baseline security headers for API routes, static assets, and fallback routes.
        // Dynamic page routes also receive per-request nonce CSP from `src/proxy.ts`.
        source: "/(.*)",
        headers: [
          ...(isHstsEnabled
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000; includeSubDomains",
                },
              ]
            : []),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/videos/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: true,
  sourcemaps: {
    disable: !process.env.SENTRY_AUTH_TOKEN,
  },
});
