import type { Metadata } from "next";
import { Castoro, Montserrat } from "next/font/google";
import { headers } from "next/headers";
import { connection } from "next/server";
import { SITE_URL } from "@/data/company";
import "./globals.css";

const castoro = Castoro({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  variable: "--font-castoro",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DSC Têxteis - Domingos Silva & Cunha, Lda.",
    template: "%s | DSC Têxteis",
  },
  description:
    "Fabricação, comercialização e serviços de confeção de atoalhados em Roriz, Santo Tirso, Portugal. Experiência desde 1993. Certificação ISO 9001.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: "DSC Têxteis",
    title: "DSC Têxteis - Domingos Silva & Cunha, Lda.",
    description:
      "Fabricação, comercialização e serviços de confeção de atoalhados em Roriz, Santo Tirso, Portugal. Experiência desde 1993. Certificação ISO 9001.",
    url: SITE_URL,
    locale: "pt_PT",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "DSC Têxteis - Domingos Silva & Cunha, Lda.",
    description:
      "Atoalhados e confeção têxtil em Portugal desde 1993. Certificação ISO 9001.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Opt into dynamic SSR so Next.js injects the per-request CSP nonce from proxy.ts
  await connection();
  const reqHeaders = await headers();
  const lang = reqHeaders.get("x-locale") === "en" ? "en" : "pt";

  return (
    <html lang={lang} className={`${castoro.variable} ${montserrat.variable}`}>
      <body className="bg-cream text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
