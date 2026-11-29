import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Open_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleTagManager } from "@next/third-parties/google";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import { MotionProvider } from "@/components/ui/motion";
import { AnalyticsClicks } from "@/components/analytics-clicks";
import { site } from "@/data/site";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["italic"],
  variable: "--font-barlow",
  display: "swap",
});

const sans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

const descripcion =
  "Taller mecánico en Mar del Plata: alineación y balanceo, frenos, tren delantero, escaneo computarizado, aceite y más. Presupuesto previo y consultas por WhatsApp.";

const titulo = "Taller mecánico en Mar del Plata | Centro de Servicio Faisal";
const portada = { url: "/fotos/portada.jpg", alt: "Centro de Servicio Faisal, taller mecánico en Mar del Plata" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: titulo,
  description: descripcion,
  applicationName: site.nombre,
  category: "automotive",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: site.url,
    siteName: site.nombre,
    title: titulo,
    description: descripcion,
    images: [portada],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: [portada.url] },
  // [GOOGLE SEARCH CONSOLE] cuando Braian verifique el dominio, pegar acá el código que da Google:
  // verification: { google: "CODIGO" },
};

// GTM solo en producción. En producción el ID sale de NEXT_PUBLIC_GTM_ID (GTM-NK72SQP3).
const gtmId = process.env.NODE_ENV === "production" ? process.env.NEXT_PUBLIC_GTM_ID : undefined;

export const viewport: Viewport = {
  themeColor: "#0a0f1a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${display.variable} ${sans.variable}`}>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body className="bg-fondo font-sans text-white antialiased">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
        {gtmId && <AnalyticsClicks />}
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}
