import type { Metadata } from "next";
import { Castoro, Montserrat } from "next/font/google";
import { connection } from "next/server";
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

export const metadata: Metadata = {
  title: {
    default: "DSC Têxteis - Domingos Silva & Cunha, Lda.",
    template: "%s | DSC Têxteis",
  },
  description:
    "Fabricação, comercialização e serviços de confeção de atoalhados em Roriz, Santo Tirso, Portugal. Experiência desde 1993. Certificação ISO 9001.",
  metadataBase: new URL("https://www.dsc-texteis.com"),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Opt into dynamic SSR so Next.js injects the per-request CSP nonce from proxy.ts
  await connection();

  return (
    <html lang="pt" className={`${castoro.variable} ${montserrat.variable}`}>
      <body className="bg-cream text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
