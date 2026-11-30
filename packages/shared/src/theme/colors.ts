import { activeDesign } from "../design/active";

export const colors = {
  primary: activeDesign.colors.primary,
  primaryHover: activeDesign.colors.primaryHover,
  secondary: activeDesign.colors.secondary,
  secondaryStrong: activeDesign.colors.accentStrong,
  secondarySoft: activeDesign.colors.successSoft,
  background: activeDesign.colors.surface,
  backgroundMuted: activeDesign.colors.pageBackground,
  surface: activeDesign.colors.surface,
  border: activeDesign.colors.border,
  text: activeDesign.colors.pageText,
  textMuted: activeDesign.colors.pageTextMuted,
  onPrimary: activeDesign.colors.heroText,
  onPrimaryMuted: activeDesign.colors.heroTextMuted,
  onSecondary: activeDesign.colors.onAccent,
} as const;

export const palette = [
  { name: "Deep Navy Blue", token: "primary", value: colors.primary },
  { name: "Fresh Green", token: "accent", value: activeDesign.colors.accent },
  { name: "White", token: "surface", value: colors.surface },
  { name: "Light Gray", token: "pageBackground", value: colors.backgroundMuted },
] as const;
