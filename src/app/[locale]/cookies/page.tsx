import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { ManageCookiesButton } from "@/components/legal/ManageCookiesButton";
import { COMPANY, COMPANY_LEGAL } from "@/data/company";
import { normalizeLocale } from "@/i18n/locales";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { FadeIn, MaskedLine } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const pt = locale === "pt";
  return buildPageMetadata({
    locale,
    routePath: "/cookies",
    title: pt ? "Política de Cookies" : "Cookie Policy",
    description: pt
      ? "Informação detalhada sobre cookies e armazenamento local utilizados no website da Domingos Silva & Cunha, Lda. (DSC Têxteis)."
      : "Detailed information about cookies and local storage used on the Domingos Silva & Cunha, Lda. (DSC Têxteis) website.",
  });
}

interface CookieRow {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  category: string;
}

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const pt = locale === "pt";
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    {
      name: pt ? "Política de Cookies" : "Cookie Policy",
      path: "/cookies",
    },
  ]);

  const rows: CookieRow[] = pt
    ? [
        {
          name: "dsc_cookie_consent (cookie + localStorage)",
          provider: "DSC Têxteis (1.ª parte)",
          purpose:
            "Guarda as suas preferências de consentimento de cookies para não repetir o pedido em cada visita.",
          duration: "180 dias",
          category: "Necessário",
        },
        {
          name: "dsc_keep_menu_open (sessionStorage)",
          provider: "DSC Têxteis (1.ª parte)",
          purpose:
            "Mantém o estado do menu de navegação durante a troca de idioma PT/EN.",
          duration: "Sessão",
          category: "Necessário",
        },
        {
          name: "__cf_bm / cf_clearance (Cloudflare Turnstile)",
          provider: "Cloudflare (página de contactos)",
          purpose:
            "Verificação anti-bot e prevenção de spam no formulário de contacto.",
          duration: "Sessão / até 30 min",
          category: "Necessário (segurança)",
        },
        {
          name: "Vercel Web Analytics & Speed Insights",
          provider: "Vercel Inc.",
          purpose:
            "Métricas agregadas de desempenho e visitas, sem cookies nem identificadores pessoais. Carregado apenas após consentimento em Estatísticas.",
          duration: "Sem cookies",
          category: "Estatísticas",
        },
        {
          name: "NID, AEC, SOCS (Google Maps)",
          provider: "Google LLC (página de contactos)",
          purpose:
            "Apresentação do mapa interativo de localização da fábrica. O iframe só é carregado após consentimento explícito em Terceiros/Mapas.",
          duration: "Variável (política Google, até 6-13 meses)",
          category: "Terceiros / Mapas",
        },
      ]
    : [
        {
          name: "dsc_cookie_consent (cookie + localStorage)",
          provider: "DSC Têxteis (1st party)",
          purpose:
            "Stores your cookie consent choices so you are not asked on every visit.",
          duration: "180 days",
          category: "Necessary",
        },
        {
          name: "dsc_keep_menu_open (sessionStorage)",
          provider: "DSC Têxteis (1st party)",
          purpose:
            "Preserves the navigation drawer state when switching between PT and EN.",
          duration: "Session",
          category: "Necessary",
        },
        {
          name: "__cf_bm / cf_clearance (Cloudflare Turnstile)",
          provider: "Cloudflare (contacts page)",
          purpose:
            "Anti-bot verification and spam prevention on the contact form.",
          duration: "Session / up to 30 min",
          category: "Necessary (security)",
        },
        {
          name: "Vercel Web Analytics & Speed Insights",
          provider: "Vercel Inc.",
          purpose:
            "Aggregated performance and traffic metrics without cookies or personal identifiers. Loaded only after Statistics consent.",
          duration: "Cookie-free",
          category: "Statistics",
        },
        {
          name: "NID, AEC, SOCS (Google Maps)",
          provider: "Google LLC (contacts page)",
          purpose:
            "Displays the interactive factory location map. The iframe is loaded only after explicit consent under Third-Party/Maps.",
          duration: "Varies (Google policy, up to 6-13 months)",
          category: "Third-Party / Maps",
        },
      ];

  return (
    <main id="main-content" tabIndex={-1} className="bg-white space-y-6 sm:space-y-8 focus:outline-none">
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageIntro
        title={pt ? "Política de Cookies" : "Cookie Policy"}
        subtitle={
          pt
            ? `Transparência e consentimento · Atualizado em ${COMPANY_LEGAL.lastUpdatedPt}`
            : `Transparency & consent · Updated ${COMPANY_LEGAL.lastUpdatedEn}`
        }
        imageSrc="/images/hero/hero-cookies-producao.webp"
        imageAlt={
          pt
            ? "Produção industrial automatizada de atoalhados na DSC em Roriz"
            : "Automated industrial terry production at DSC in Roriz"
        }
      />

      {/* Band 1: 2-Column Editorial Explanation */}
      <section id="conteudo" className="scroll-mt-20 py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[42px] leading-[1.08] text-ink">
              <MaskedLine>
                {pt
                  ? "O que são cookies e armazenamento local?"
                  : "What are cookies and local storage?"}
              </MaskedLine>
            </h2>
          </div>

          <FadeIn delay={0.08} className="lg:col-span-7">
            <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.78]">
              {pt
                ? `Cookies são pequenos ficheiros de texto armazenados no seu navegador quando visita um website. Tecnologias semelhantes, como o armazenamento local (localStorage e sessionStorage), permitem guardar preferências técnicas diretamente no dispositivo. No website da ${COMPANY.name}, utilizamos apenas os mecanismos estritamente necessários ao funcionamento e, mediante o seu consentimento prévio, serviços de estatística sem cookies invasivos e mapas interativos.`
                : `Cookies are small text files stored in your browser when you visit a website. Similar technologies, such as localStorage and sessionStorage, allow technical preferences to be saved directly on your device. On the ${COMPANY.name} website, we use only mechanisms strictly necessary for technical operation and, subject to your prior consent, privacy-friendly statistics and interactive maps.`}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Band 2: Full-Container Technical Inventory Table on Warm Stone */}
      <section className="py-14 sm:py-20 lg:py-24 bg-stone">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 space-y-6 sm:space-y-8">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <h2 className="font-serif text-[24px] sm:text-[32px] lg:text-[38px] leading-tight text-ink">
              {pt
                ? "Cookies e armazenamento utilizados"
                : "Cookies and storage technologies used"}
            </h2>
            <p className="text-[14px] sm:text-[15px] text-body font-light leading-relaxed">
              {pt
                ? "A tabela seguinte reflete exclusivamente os cookies e entradas de armazenamento efetivamente utilizados por este website e pelas suas integrações:"
                : "The table below lists exclusively the cookies and browser storage entries actually used by this website and its integrations:"}
            </p>
          </div>

          <FadeIn delay={0.06}>
            <div className="overflow-x-auto border border-line bg-white">
              <table className="w-full min-w-[640px] text-left border-collapse text-[12px] sm:text-[13px]">
                <thead>
                  <tr className="border-b border-line bg-white text-ink">
                    <th className="py-3 px-3.5 sm:py-4 sm:px-5 font-medium">
                      {pt ? "Nome / Tecnologia" : "Name / Technology"}
                    </th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-5 font-medium">
                      {pt ? "Fornecedor" : "Provider"}
                    </th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-5 font-medium">
                      {pt ? "Finalidade" : "Purpose"}
                    </th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-5 font-medium">
                      {pt ? "Duração" : "Duration"}
                    </th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-5 font-medium">
                      {pt ? "Categoria" : "Category"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-body font-light">
                  {rows.map((row) => (
                    <tr key={row.name}>
                      <td className="py-3 px-3.5 sm:py-4 sm:px-5 font-medium text-ink align-top">
                        {row.name}
                      </td>
                      <td className="py-3 px-3.5 sm:py-4 sm:px-5 align-top">{row.provider}</td>
                      <td className="py-3 px-3.5 sm:py-4 sm:px-5 align-top leading-relaxed">
                        {row.purpose}
                      </td>
                      <td className="py-3 px-3.5 sm:py-4 sm:px-5 align-top whitespace-nowrap">
                        {row.duration}
                      </td>
                      <td className="py-3 px-3.5 sm:py-4 sm:px-5 align-top whitespace-nowrap">
                        {row.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Band 3: Split Preference Control & Privacy Cross-Link */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          <FadeIn className="lg:col-span-7 space-y-4 sm:space-y-5">
            <h2 className="font-serif text-[24px] sm:text-[32px] lg:text-[38px] leading-tight text-ink">
              {pt
                ? "Como gerir ou retirar o consentimento"
                : "How to manage or withdraw consent"}
            </h2>
            <p className="text-[14px] sm:text-[15px] text-body font-light leading-[1.75]">
              {pt
                ? "Pode alterar ou retirar o seu consentimento a qualquer momento clicando no botão abaixo ou através da ligação «Gerir cookies» disponível no rodapé de todas as páginas. Pode também configurar o seu navegador para bloquear ou eliminar cookies existentes."
                : "You can change or withdraw your consent at any time by clicking the button below or via the 'Manage cookies' link in the footer of every page. You may also configure your browser to block or delete existing cookies."}
            </p>
            <div className="pt-2">
              <ManageCookiesButton
                label={
                  pt
                    ? "Alterar preferências de cookies"
                    : "Change cookie preferences"
                }
                className="btn-dsc-orange inline-flex items-center px-6 py-3 rounded-full bg-ink text-white text-[13px] font-medium tracking-[0.015em] cursor-pointer"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-5">
            <aside className="p-6 sm:p-8 bg-stone border border-line text-[13px] text-muted font-light leading-relaxed space-y-3">
              <p>
                {pt
                  ? "Nota informativa: este documento tem caráter informativo e deve ser validado por aconselhamento jurídico antes da publicação final."
                  : "Notice: this document is provided for informational purposes and should be reviewed by legal counsel prior to final publication."}
              </p>
              <p>
                <Link
                  href={`/${locale}/privacidade`}
                  className="underline decoration-ink/35 underline-offset-4 text-ink hover:text-gold transition-colors"
                >
                  {pt
                    ? "Consultar Política de Privacidade"
                    : "View Privacy Policy"}
                </Link>
              </p>
            </aside>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
