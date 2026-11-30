import type { CSSProperties } from "react";
import { colors } from "@kaamsathi/shared";

export const themeStyle = {
  "--ks-navy": colors.primary,
  "--ks-navy-hover": colors.primaryHover,
  "--ks-green": colors.secondary,
  "--ks-green-strong": colors.secondaryStrong,
  "--ks-green-soft": colors.secondarySoft,
  "--ks-canvas": colors.backgroundMuted,
  "--ks-surface": colors.surface,
  "--ks-line": colors.border,
  "--ks-ink": colors.text,
  "--ks-muted": colors.textMuted,
  "--ks-white": colors.background,
} as CSSProperties;
