export const colors = {
  primary: "#0B1F3A",
  primaryHover: "#12325C",
  secondary: "#1F9D55",
  secondaryStrong: "#157347",
  secondarySoft: "#E7F6EE",
  background: "#FFFFFF",
  backgroundMuted: "#F5F7FA",
  surface: "#FFFFFF",
  border: "#E6EAF0",
  text: "#122033",
  textMuted: "#5C6B7A",
  onPrimary: "#FFFFFF",
  onPrimaryMuted: "#D5DDE8",
  onSecondary: "#FFFFFF",
} as const;

export const palette = [
  { name: "Deep Navy Blue", token: "primary", value: colors.primary },
  { name: "Fresh Green", token: "secondary", value: colors.secondary },
  { name: "White", token: "background", value: colors.background },
  { name: "Light Gray", token: "backgroundMuted", value: colors.backgroundMuted },
] as const;
