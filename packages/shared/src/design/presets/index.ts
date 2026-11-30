import type { DesignConfig, DesignPresetId } from "@kaamsathi/types";
import { withPresetName } from "../resolve";
import { futuristicPreset } from "./futuristic";

const lightCanvas = {
  pageBackground: "#F7F8FA",
  pageText: "#142033",
  pageTextMuted: "#5C6B7A",
  surface: "#FFFFFF",
  surfaceMuted: "#F3F5F8",
  headerBackground: "#FFFFFF",
  headerText: "#0B1F3A",
  headerTextMuted: "#5C6B7A",
  headerBorder: "#E6EAF0",
  heroBackground: "#F7F8FA",
  heroText: "#0B1F3A",
  heroTextMuted: "#5C6B7A",
  footerBackground: "#FFFFFF",
  footerText: "#0B1F3A",
  footerTextMuted: "#5C6B7A",
  border: "#E6EAF0",
  glass: "#FFFFFF",
  glassBorder: "#E6EAF0",
  glow: "transparent",
};

export const minimalPreset: DesignConfig = withPresetName(futuristicPreset, {
  id: "minimal",
  name: "KaamSathi Minimal",
  mode: "light",
  colors: {
    ...lightCanvas,
    primary: "#0B1F3A",
    primaryHover: "#12325C",
    secondary: "#1F9D55",
    accent: "#1F9D55",
    accentStrong: "#157347",
    onAccent: "#FFFFFF",
    ctaStart: "#1F9D55",
    ctaEnd: "#157347",
    star: "#C89214",
    success: "#157347",
    successSoft: "#E7F6EE",
  },
  typography: {
    fontFamily: "geist",
    size: {
      display: 48,
      xxl: 32,
    },
  },
  layout: {
    container: 1040,
    headerHeight: 68,
    space: {
      xxl: 40,
      xxxl: 56,
    },
  },
  radius: {
    md: 8,
    lg: 12,
    xl: 16,
  },
  shadow: {
    card: { x: 0, y: 0, blur: 0, spread: 0, color: "transparent" },
    soft: { x: 0, y: 0, blur: 0, spread: 0, color: "transparent" },
    glow: { x: 0, y: 0, blur: 0, spread: 0, color: "transparent" },
  },
  button: {
    primaryStyle: "solid",
    radius: 10,
    height: { sm: 34, md: 40, lg: 46 },
  },
  card: {
    categoryStyle: "outline",
    professionalStyle: "outline",
    radius: 12,
  },
  hero: {
    variant: "centered",
    showTrustBadge: true,
    showGlow: false,
  },
  header: {
    variant: "bordered",
    sticky: true,
  },
  footer: {
    variant: "minimal",
    showMountains: false,
  },
  bands: {
    categories: "page",
    professionals: "page",
    process: "page",
  },
  process: {
    layout: "stacked",
    markLastComplete: false,
  },
  effects: {
    glass: false,
    glassBlur: 0,
    gradientBackground: false,
    animations: false,
  },
  motion: {
    enabled: false,
    durationMs: 0,
  },
});

export const premiumLightPreset: DesignConfig = withPresetName(futuristicPreset, {
  id: "premium-light",
  name: "KaamSathi Premium Light",
  mode: "light",
  colors: {
    primary: "#102033",
    primaryHover: "#1A3148",
    secondary: "#1F9D55",
    accent: "#1F9D55",
    accentStrong: "#188C49",
    onAccent: "#FFFFFF",
    pageBackground: "#F6F3EE",
    pageText: "#1A2330",
    pageTextMuted: "#667384",
    surface: "#FFFDFC",
    surfaceMuted: "#F3EFE8",
    headerBackground: "#FFFDFC",
    headerText: "#102033",
    headerTextMuted: "#667384",
    headerBorder: "#E7E1D8",
    heroBackground: "#FFFDFC",
    heroText: "#102033",
    heroTextMuted: "#667384",
    footerBackground: "#102033",
    footerText: "#F7F4EF",
    footerTextMuted: "#C9D0D8",
    border: "#E7E1D8",
    glass: "rgba(255, 253, 252, 0.8)",
    glassBorder: "#E7E1D8",
    glow: "rgba(31, 157, 85, 0.18)",
    ctaStart: "#1F9D55",
    ctaEnd: "#147A40",
    star: "#D29A2A",
    success: "#188C49",
    successSoft: "#E7F6EE",
  },
  typography: {
    fontFamily: "jakarta",
    size: {
      display: 54,
      xxl: 34,
    },
  },
  layout: {
    container: 1120,
    space: {
      xxl: 56,
      xxxl: 72,
    },
  },
  radius: {
    lg: 20,
    xl: 32,
  },
  shadow: {
    card: { x: 0, y: 24, blur: 50, spread: -28, color: "rgba(16, 32, 51, 0.12)" },
    soft: { x: 0, y: 12, blur: 28, spread: -18, color: "rgba(16, 32, 51, 0.08)" },
    glow: { x: 0, y: 0, blur: 0, spread: 0, color: "transparent" },
  },
  button: {
    radius: 14,
    height: { lg: 54 },
    paddingX: { lg: 24 },
  },
  card: {
    categoryStyle: "solid",
    professionalStyle: "solid",
    radius: 24,
    padding: 18,
  },
  hero: {
    variant: "stacked",
    showTrustBadge: true,
    showGlow: false,
  },
  header: {
    variant: "solid",
    sticky: true,
  },
  footer: {
    variant: "premium",
    showMountains: false,
  },
  bands: {
    categories: "page",
    professionals: "page",
    process: "page",
  },
  process: {
    layout: "stacked",
    markLastComplete: true,
  },
  effects: {
    glass: false,
    glassBlur: 0,
    gradientBackground: true,
    animations: true,
  },
  motion: {
    durationMs: 280,
  },
});

export const designPresets: Record<DesignPresetId, DesignConfig> = {
  futuristic: futuristicPreset,
  minimal: minimalPreset,
  "premium-light": premiumLightPreset,
};
