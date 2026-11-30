export type {
  BandSurface,
  ButtonStyle,
  CardStyle,
  CategoryIconName,
  DeepPartial,
  DesignColors,
  DesignConfig,
  DesignOverrides,
  DesignPresetId,
  FontFamilyId,
  FooterVariant,
  HeaderVariant,
  HeroVariant,
  HomeCategory,
  HomeContent,
  HomeLink,
  HomeProfessional,
  HomeSection,
  HomeSectionId,
  LabourPageCopy,
  ProcessLayout,
  ServicePath,
  ShadowToken,
  SocialIconName,
  ThemeMode,
  VisualAssetKey,
} from "./design";

export type UserRole = "customer" | "worker" | "admin";

export type ClientPlatform = "web" | "ios" | "android";

export type PublicRuntimeConfig = {
  supabaseConfigured: boolean;
};
