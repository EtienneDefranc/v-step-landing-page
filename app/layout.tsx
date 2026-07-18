import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LiquidDx | Diagnóstico Temprano con Biopsia Líquida",
  description:
    "LiquidDx lleva la biopsia líquida a su alcance: detección temprana de enfermedades mediante análisis de sangre mínimamente invasivo, con resultados rápidos y precisos.",
  keywords: [
    "biopsia líquida",
    "diagnóstico temprano",
    "detección de cáncer",
    "análisis de sangre",
    "biotecnología",
    "HealthTech",
    "oncología",
  ],
  authors: [{ name: "LiquidDx" }],
  openGraph: {
    title: "LiquidDx | Diagnóstico Temprano con Biopsia Líquida",
    description:
      "Detección temprana de enfermedades mediante biopsia líquida: mínimamente invasivo, rápido y accesible.",
    type: "website",
    locale: "es_EC",
    siteName: "LiquidDx",
    images: [
      {
        url: "/hero-lab.png",
        width: 1200,
        height: 630,
        alt: "LiquidDx – Diagnóstico con Biopsia Líquida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LiquidDx | Diagnóstico Temprano con Biopsia Líquida",
    description:
      "Detección temprana de enfermedades mediante biopsia líquida.",
    images: ["/hero-lab.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased bg-white text-slate-800 font-sans">
        {children}
      </body>
    </html>
  );
}
