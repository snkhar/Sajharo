import type { Metadata } from "next";
import { Anek_Devanagari } from "next/font/google";
import { brand } from "@kaamsathi/shared";
import { SessionProvider } from "@/components/session";
import "./globals.css";

/** One family for both scripts, so English and Nepali text match. */
const anek = Anek_Devanagari({ variable: "--font-anek", subsets: ["latin", "devanagari"] });

export const metadata: Metadata = {
  title: { default: `${brand.name}: ${brand.tagline}`, template: `%s · ${brand.name}` },
  description: "Plumbers, masons, painters and helpers near you list themselves for free. Call them directly, with no commission.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
