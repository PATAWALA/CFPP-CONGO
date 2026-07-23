import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "CFPP CONGO | Pré-inscription Rentrée 2026 - 2027",
  description:
    "Assurez votre avenir professionnel avec le CFPP CONGO. Formations qualifiantes et diplômes reconnus sur les sites de Songolo et Tié-Tié (Pointe-Noire).",
  keywords: [
    "CFPP CONGO",
    "Formation professionnelle Pointe-Noire",
    "Songolo",
    "Tié-Tié",
    "Pré-inscription Congo",
    "Rentrée 2026",
  ],
  authors: [{ name: "CFPP CONGO" }],
  openGraph: {
    title: "CFPP CONGO | Centre de Formation Professionnelle Polyvalente",
    description:
      "Réservez votre place pour la Rentrée 2026-2027. Formations à Songolo & Tié-Tié (Pointe-Noire).",
    url: "https://cfpp-congo.vercel.app",
    siteName: "CFPP CONGO",
    locale: "fr_CG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CFPP CONGO | Rentrée 2026 - 2027",
    description: "Pré-inscriptions ouvertes sur les sites de Songolo et Tié-Tié.",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark scroll-smooth">
      <body
        className={`${jakarta.className} bg-slate-950 text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-950`}
      >
        {children}
      </body>
    </html>
  );
}