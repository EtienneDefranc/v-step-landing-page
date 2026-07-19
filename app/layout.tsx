import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "V-Step | Suela Interna Modular para Voleibol",
  description:
    "V-Step es la suela interna modular diseñada para jugadores amateurs de voleibol. Absorbe el impacto de saltos y aterrizajes, protege tus articulaciones y se adapta a tu calzado. Accesible y sin necesidad de calzado especializado.",
  keywords: [
    "plantilla voleibol",
    "suela interna modular",
    "absorción de impacto",
    "voleibol amateur",
    "protección articulaciones",
    "plantilla EVA",
    "plantilla viscoelástica",
    "voleibol Ecuador",
    "V-Step",
  ],
  authors: [{ name: "V-Step" }],
  openGraph: {
    title: "V-Step | Suela Interna Modular para Voleibol",
    description:
      "Suela interna modular con absorción inteligente de impacto para jugadores amateurs de voleibol. Protege tus articulaciones sin comprar calzado costoso.",
    type: "website",
    locale: "es_EC",
    siteName: "V-Step",
    images: [
      {
        url: "/vstep-hero.png",
        width: 1200,
        height: 630,
        alt: "V-Step – Suela Interna Modular para Voleibol",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "V-Step | Suela Interna Modular para Voleibol",
    description:
      "Protege tus articulaciones con la suela modular diseñada para voleibol amateur.",
    images: ["/vstep-hero.png"],
  },
  robots: { index: true, follow: true },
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
