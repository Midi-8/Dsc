import type { Metadata } from "next";
import { Castoro, Montserrat } from "next/font/google";
import { headers } from "next/headers";
import { COMPANY, SITE_URL } from "@/data/company";
import { normalizeLocale } from "@/i18n/locales";
import "./globals.css";

const castoro = Castoro({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-castoro",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const DEFAULT_TITLE = "DSC Têxteis - Domingos Silva & Cunha, Lda.";
const DEFAULT_DESCRIPTION =
  "Fabricação, comercialização e serviços de confeção de atoalhados em Roriz, Santo Tirso, Portugal. Experiência desde 1993. Certificação ISO 9001.";

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: "%s | DSC Têxteis",
  },
  description: DEFAULT_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: COMPANY.brand,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    locale: "pt_PT",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: DEFAULT_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Reading headers opts into dynamic SSR so Next.js injects the per-request CSP nonce
  // from proxy.ts and sets <html lang> dynamically per route (/pt or /en).
  const headerStore = await headers();
  const lang = normalizeLocale(headerStore.get("x-locale") ?? "pt");

  return (
    <html lang={lang} className={`${castoro.variable} ${montserrat.variable}`}>
      <body className="bg-cream text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
