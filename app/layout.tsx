import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "@fontsource-variable/geist-mono/wght.css";
import "@fontsource-variable/geist/wght.css";
import "@ui-sdk/core/web.css";
import "./globals.css";

const referenceInter = localFont({
  src: "./fonts/reference-inter.woff2",
  weight: "100 900",
  variable: "--reference-inter",
  adjustFontFallback: false,
});

const referenceMono = localFont({
  src: "./fonts/reference-geist-mono.woff2",
  weight: "100 900",
  variable: "--reference-mono",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Alex Lohinov | Product designer and design engineer",
  description: "The portfolio of Alex Lohinov, a product designer and design engineer in Vilnius designing enterprise SaaS, data-intensive workflows and cross-platform products.",
  icons: { icon: "/images/logo.svg" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "black",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${referenceInter.variable} ${referenceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
