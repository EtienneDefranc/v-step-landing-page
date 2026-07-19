import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FlexSole | Plantillas Deportivas Personalizadas",
  description:
    "FlexSole crea plantillas deportivas personalizables para voleibol y deporte recreativo. Mayor comodidad, mejor soporte y menos lesiones. Personaliza la tuya por WhatsApp.",
  keywords: [
    "plantillas deportivas",
    "plantillas personalizadas",
    "voleibol",
    "soporte plantar",
    "plantillas para zapatos",
    "comodidad deportiva",
    "prevención de lesiones",
    "plantillas Ecuador",
  ],
  authors: [{ name: "FlexSole" }],
  openGraph: {
    title: "FlexSole | Plantillas Deportivas Personalizadas",
    description:
      "Plantillas deportivas hechas a tu medida. Más comodidad, mejor rendimiento, sin lesiones.",
    type: "website",
    locale: "es_EC",
    siteName: "FlexSole",
    images: [
      {
        url: "/hero-insoles.png",
        width: 1200,
        height: 630,
        alt: "FlexSole – Plantillas Deportivas Personalizadas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FlexSole | Plantillas Deportivas Personalizadas",
    description:
      "Plantillas deportivas hechas a tu medida. Más comodidad, mejor rendimiento.",
    images: ["/hero-insoles.png"],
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
