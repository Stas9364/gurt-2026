import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/analytics/Analytics";
import { LazyMotionProvider } from "@/components/providers/LazyMotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { createOrganizationJsonLd, createWebsiteJsonLd, getSiteUrl } from "@/lib/seo";
import "./globals.css";
import { Suspense } from 'react';

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Механообработка в Могилёве",
    template: "%s | НТООО «ГУРТ»",
  },
  description:
    "Производство деталей любой сложности: токарные, фрезерные и шлифовальные работы, сварка, плазменная резка и электроэрозионная обработка. Беларусь, Могилёв.",
  keywords: [
    "механообработка",
    "токарные работы",
    "фрезерование",
    "сварочные работы",
    "плазменная резка",
    "электроэрозионная обработка",
    "металлообработка",
    "Могилёв",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = createOrganizationJsonLd();
  const websiteJsonLd = createWebsiteJsonLd();

  return (
    <html lang="ru" className="dark">
      <head>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <LazyMotionProvider>{children}</LazyMotionProvider>
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
