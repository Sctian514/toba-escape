import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { TravelProvider } from "@/components/travel-context";
import { Shell } from "@/components/shell";
import "./globals.css";

export const metadata: Metadata = {
  description: "Panduan perjalanan Danau Toba, Sumatera Utara, Indonesia.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#12383A",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>
        <TravelProvider>
          <Shell>{children}</Shell>
        </TravelProvider>
      </body>
    </html>
  );
}
