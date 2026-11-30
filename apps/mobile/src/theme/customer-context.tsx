import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { resolveDesignConfig, type DesignConfig } from "@kaamsathi/shared";
import { catalog, type Copy, type LanguageChoice } from "../i18n";
import { demoAddresses, demoProfile, type Address, type LocationId } from "../content/customer";

export type Appearance = "dark" | "light";
export type ThemeChoice = Appearance | "system";
export type { LanguageChoice };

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

type Profile = { name: string; phone: string; email: string };

type CustomerContextValue = {
  config: DesignConfig;
  theme: ThemeChoice;
  setTheme: (value: ThemeChoice) => void;
  appearance: Appearance;
  colors: AppColors;
  location: LocationId;
  setLocation: (value: LocationId) => void;
  language: LanguageChoice;
  setLanguage: (value: LanguageChoice) => void;
  copy: Copy;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (value: boolean) => void;
  profile: Profile;
  updateProfile: (value: Profile) => void;
  addresses: Address[];
  addAddress: (value: { label: string; line: string }) => void;
  ready: boolean;
};

const STORAGE_KEY = "kaamsathi.customer.settings";

type StoredSettings = {
  language?: LanguageChoice;
  theme?: ThemeChoice;
  notificationsEnabled?: boolean;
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

function isLanguage(value: unknown): value is LanguageChoice {
  return value === "en" || value === "ne";
}

function isTheme(value: unknown): value is ThemeChoice {
  return value === "light" || value === "dark" || value === "system";
}

export function CustomerProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [theme, setTheme] = useState<ThemeChoice>("dark");
  const [location, setLocation] = useState<LocationId>("kathmandu");
  const [language, setLanguage] = useState<LanguageChoice>("en");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [profile, updateProfile] = useState(demoProfile);
  const [addresses, setAddresses] = useState<Address[]>(demoAddresses);
  const [ready, setReady] = useState(false);
  const appearance: Appearance = theme === "system" ? (systemScheme === "light" ? "light" : "dark") : theme;
  const config = resolveDesignConfig(appearance === "dark" ? "futuristic" : "premium-light");
  const colors = useMemo(() => colorsFor(config, appearance), [appearance, config]);
  const copy = catalog(language);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw) as StoredSettings;
        if (isLanguage(parsed.language)) setLanguage(parsed.language);
        if (isTheme(parsed.theme)) setTheme(parsed.theme);
        if (typeof parsed.notificationsEnabled === "boolean") setNotificationsEnabled(parsed.notificationsEnabled);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const payload: StoredSettings = { language, theme, notificationsEnabled };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => undefined);
  }, [language, notificationsEnabled, ready, theme]);

  const value = useMemo<CustomerContextValue>(
    () => ({
      config,
      theme,
      setTheme,
      appearance,
      colors,
      location,
      setLocation,
      language,
      setLanguage,
      copy,
      notificationsEnabled,
      setNotificationsEnabled,
      profile,
      updateProfile,
      addresses,
      addAddress: (next) =>
        setAddresses((current) => [
          ...current,
          { id: `local-${current.length + 1}`, kind: "custom", label: next.label, line: next.line },
        ]),
      ready,
    }),
    [addresses, appearance, colors, config, copy, language, location, notificationsEnabled, profile, ready, theme],
  );

  if (!ready) return null;

  return <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>;
}

export function useCustomer() {
  const value = useContext(CustomerContext);
  if (!value) {
    throw new Error("useCustomer must be used within CustomerProvider");
  }
  return value;
}
