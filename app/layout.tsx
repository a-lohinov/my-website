import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "@fontsource/gasoek-one/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex Lohinov | Product designer and design engineer",
  description: "The portfolio of Alex Lohinov, a product designer and design engineer based in Vilnius.",
  icons: { icon: "/images/logo.svg" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "black",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
