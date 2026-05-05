import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PeptiHub Colombia | Péptidos con respaldo científico",
  description:
    "Encuentra artículos educativos sobre péptidos, compara distribuidores verificados y agenda consultas con médicos especializados en Colombia.",
  openGraph: {
    title: "PeptiHub Colombia",
    description:
      "Péptidos con información real. Distribuidores verificados. Médicos especializados.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-white text-[#222222] antialiased">
        {children}
      </body>
    </html>
  );
}
