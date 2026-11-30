import type { Metadata } from "next";
import { Geist, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { activeDesign, brand, toCssVariables } from "@kaamsathi/shared";
import { fontStacks } from "@/design/assets";
import { buildResponsiveCss } from "@/design/responsive";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const themeStyle = toCssVariables(activeDesign, {
  fontSans: fontStacks[activeDesign.typography.fontFamily],
});

export const metadata: Metadata = {
  title: {
    default: brand.name,
    template: `%s · ${brand.name}`,
  },
  description: brand.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-preset={activeDesign.id}
      data-mode={activeDesign.mode}
      data-motion={activeDesign.motion.enabled ? "true" : "false"}
      className={`${inter.variable} ${geist.variable} ${jakarta.variable} h-full antialiased`}
      style={themeStyle}
    >
      <body className="min-h-full">
        <style>{buildResponsiveCss(activeDesign)}</style>
        {children}
      </body>
    </html>
  );
}
