import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource/lacquer/latin-400.css";
import "lenis/dist/lenis.css";
import "@ui-sdk/core/web.css";
import "./globals.css";
import { SmoothScroll } from "./smooth-scroll";

export const metadata: Metadata = {
  title: "Oleksandr Lohinov | Product Designer",
  description: "Oleksandr Lohinov is a product designer based in Ukraine specializing in B2B SaaS, internal tools and mobile apps.",
  icons: { icon: "/images/logo.svg" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "black",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
