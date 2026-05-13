import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Momento Dashboard",
  description: "Sistema de gerenciamento da empresa Momento",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
      `}
    >
      <body>

        <div className="app-layout">

          {/* BACKGROUND */}
          <div className="bg-gradient"></div>

          {/* CONTEÚDO */}
          <main className="main-content">
            {children}
          </main>

        </div>

      </body>
    </html>
  );
}