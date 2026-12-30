import type { Metadata } from "next";
import { Inter, Mukta } from "next/font/google";
import { brand } from "@kaamsathi/shared";
import { MarketplaceProvider } from "@/components/marketplace";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mukta = Mukta({ variable: "--font-mukta", subsets: ["devanagari"], weight: ["400", "600"] });

export const metadata: Metadata = {
  title: { default: `${brand.name}: ${brand.tagline}`, template: `%s · ${brand.name}` },
  description: "Plumbers, masons, painters and helpers near you list themselves for free. Call them directly, with no commission.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${mukta.variable}`}>
      <body>
        <MarketplaceProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </MarketplaceProvider>
      </body>
    </html>
  );
}
