import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import "@/styles/globals.css";

const archivo = Archivo({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["800", "900"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AMMPLA MOB — a mobilidade de Petrolina num aplicativo só",
  description:
    "Ônibus em tempo real, transporte escolar, vans e linhas rurais, corrida por app, táxi, moto-táxi, multas, denúncias e avisos oficiais. O aplicativo da AMMPLA, autarquia de mobilidade da Prefeitura de Petrolina.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "AMMPLA MOB — a mobilidade de Petrolina num aplicativo só",
    description:
      "Ônibus em tempo real, transporte escolar, vans e linhas rurais, corrida por app, táxi, moto-táxi, multas, denúncias e avisos oficiais. O aplicativo da AMMPLA, autarquia de mobilidade da Prefeitura de Petrolina.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AMMPLA MOB — a mobilidade de Petrolina num aplicativo só",
    description:
      "Ônibus em tempo real, transporte escolar, vans e linhas rurais, corrida por app, táxi, moto-táxi, multas, denúncias e avisos oficiais. O aplicativo da AMMPLA, autarquia de mobilidade da Prefeitura de Petrolina.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B2450",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${archivo.variable} ${ibmPlexSans.variable}`}>{children}</body>
    </html>
  );
}
