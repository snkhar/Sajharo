import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { resolveDesignConfig, type DesignConfig } from "@kaamsathi/shared";
import { demoAddresses, demoProfile, locations } from "../content/customer";

export type Appearance = "dark" | "light";
export type LanguageChoice = "en" | "ne";

export type AppColors = {
  canvas: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  muted: string;
  accent: string;
  accentStrong: string;
  onAccent: string;
  border: string;
  hero: string;
  heroText: string;
  heroMuted: string;
  star: string;
  success: string;
  successSoft: string;
  glow: string;
};

type Address = { id: string; label: string; line: string; note: string };
type Profile = { name: string; phone: string; email: string; note: string };

type CustomerContextValue = {
  config: DesignConfig;
  appearance: Appearance;
  setAppearance: (value: Appearance) => void;
  colors: AppColors;
  location: string;
  setLocation: (value: string) => void;
  language: LanguageChoice;
  setLanguage: (value: LanguageChoice) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (value: boolean) => void;
  profile: Profile;
  updateProfile: (value: Profile) => void;
  addresses: Address[];
  addAddress: (value: { label: string; line: string }) => void;
};

const CustomerContext = createContext<CustomerContextValue | null>(null);

function colorsFor(config: DesignConfig, appearance: Appearance): AppColors {
  const palette = config.colors;
  if (appearance === "dark") {
    return {
      canvas: palette.heroBackground,
      surface: palette.primaryHover,
      surfaceMuted: palette.primary,
      text: palette.heroText,
      muted: palette.heroTextMuted,
      accent: palette.accent,
      accentStrong: palette.accentStrong,
      onAccent: palette.onAccent,
      border: palette.glassBorder,
      hero: palette.heroBackground,
      heroText: palette.heroText,
      heroMuted: palette.heroTextMuted,
      star: palette.star,
      success: palette.success,
      successSoft: palette.successSoft,
      glow: palette.glow,
    };
  }

  return {
    canvas: palette.pageBackground,
    surface: palette.surface,
    surfaceMuted: palette.surfaceMuted,
    text: palette.pageText,
    muted: palette.pageTextMuted,
    accent: palette.accent,
    accentStrong: palette.accentStrong,
    onAccent: palette.onAccent,
    border: palette.border,
    hero: palette.primary,
    heroText: palette.footerText,
    heroMuted: palette.footerTextMuted,
    star: palette.star,
    success: palette.success,
    successSoft: palette.successSoft,
    glow: palette.glow,
  };
}

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [appearance, setAppearance] = useState<Appearance>("dark");
  const [location, setLocation] = useState<string>(locations[0]);
  const [language, setLanguage] = useState<LanguageChoice>("en");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [profile, updateProfile] = useState(demoProfile);
  const [addresses, setAddresses] = useState<Address[]>(demoAddresses);
  const config = resolveDesignConfig(appearance === "dark" ? "futuristic" : "premium-light");
  const colors = useMemo(() => colorsFor(config, appearance), [appearance, config]);

  const value = useMemo<CustomerContextValue>(
    () => ({
      config,
      appearance,
      setAppearance,
      colors,
      location,
      setLocation,
      language,
      setLanguage,
      notificationsEnabled,
      setNotificationsEnabled,
      profile,
      updateProfile,
      addresses,
      addAddress: (next) =>
        setAddresses((current) => [
          ...current,
          { id: `local-${current.length + 1}`, label: next.label, line: next.line, note: "Saved in this preview only" },
        ]),
    }),
    [addresses, appearance, colors, config, language, location, notificationsEnabled, profile],
  );

  return <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>;
}

export function useCustomer() {
  const value = useContext(CustomerContext);
  if (!value) {
    throw new Error("useCustomer must be used within CustomerProvider");
  }
  return value;
}
