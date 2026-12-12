import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "./providers";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://quadrate-landing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Quadrate pe",
    default: "Quadrate pe — La app web de estacionamiento de Lima",
  },
  description:
    "Quadrate pe es la app web progresiva de las playas de estacionamiento de Lima: garita digital, aforo en vivo, caja con liquidación automática y demanda visible antes de llegar.",
  keywords: [
    "estacionamiento lima",
    "cocheras san isidro",
    "parqueo miraflores",
    "aforo cocheras",
    "garita digital qr",
  ],
  authors: [{ name: "Grupo 04 — Ingeniería de Software" }],
  icons: {
    icon: "/assets/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Quadrate pe",
    title: "Quadrate pe — La app web de estacionamiento de Lima",
    description:
      "Garita digital, aforo en vivo, tarifas transparentes por fracción y liquidación automática en Lima Metropolitana.",
    images: [{ url: "/assets/logo.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quadrate pe — La app web de estacionamiento de Lima",
    description:
      "Garita digital, aforo en vivo, tarifas transparentes por fracción y liquidación automática en Lima Metropolitana.",
    images: ["/assets/logo.webp"],
  },
};

const SCRIPT_TEMA_INICIAL = `(function(){try{var t=localStorage.getItem("quadrate_theme")||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");if(t==="dark")document.documentElement.setAttribute("data-theme","dark");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/app-screen-hero.webp"
          as="image"
          type="image/webp"
        />
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA_INICIAL }} />
      </head>
      <body>
        <Providers>
          <SiteHeader />
          <main id="contenido-principal">{children}</main>
          <SiteFooter />
        </Providers>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
