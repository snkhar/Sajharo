export type ThemeMode = "dark" | "light" | "hybrid";

export type DesignPresetId = "futuristic" | "minimal" | "premium-light";

export type FontFamilyId = "inter" | "geist" | "jakarta";

export type HeroVariant = "split" | "centered" | "stacked";

export type HeaderVariant = "blend" | "solid" | "bordered";

export type FooterVariant = "premium" | "light" | "minimal";

export type CardStyle = "glass" | "solid" | "outline";

export type ButtonStyle = "solid" | "outline" | "ghost" | "soft";

export type BandSurface = "hero" | "page";

export type ProcessLayout = "inline-cta" | "stacked";

export type HomeSectionId =
  | "header"
  | "hero"
  | "categories"
  | "professionals"
  | "process"
  | "footer";

export type VisualAssetKey =
  | "heroWorker"
  | "professionalRajesh"
  | "professionalSita"
  | "professionalAmit"
  | "ctaHome"
  | "categoryPlumbing"
  | "categoryElectrical"
  | "categoryCleaning"
  | "categoryCarpentry"
  | "categoryPainting"
  | "categoryAppliance"
  | "categoryAc"
  | "categoryShifting";

export type CategoryIconName =
  | "plumbing"
  | "electrical"
  | "cleaning"
  | "carpentry"
  | "painting"
  | "appliance"
  | "ac"
  | "shifting";

export type SocialIconName = "facebook" | "youtube" | "x" | "linkedin";

export type ShadowToken = {
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string;
};

export type DesignColors = {
  primary: string;
  primaryHover: string;
  secondary: string;
  accent: string;
  accentStrong: string;
  onAccent: string;
  pageBackground: string;
  pageText: string;
  pageTextMuted: string;
  surface: string;
  surfaceMuted: string;
  headerBackground: string;
  headerText: string;
  headerTextMuted: string;
  headerBorder: string;
  heroBackground: string;
  heroText: string;
  heroTextMuted: string;
  footerBackground: string;
  footerText: string;
  footerTextMuted: string;
  border: string;
  glass: string;
  glassBorder: string;
  glow: string;
  ctaStart: string;
  ctaEnd: string;
  star: string;
  success: string;
  successSoft: string;
};

export type HomeSection = {
  id: HomeSectionId;
  visible: boolean;
};

export type DesignConfig = {
  id: DesignPresetId;
  name: string;
  mode: ThemeMode;
  colors: DesignColors;
  typography: {
    fontFamily: FontFamilyId;
    size: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
      display: number;
    };
    weight: {
      regular: number;
      medium: number;
      semibold: number;
      bold: number;
    };
    lineHeight: {
      tight: number;
      normal: number;
      relaxed: number;
    };
  };
  layout: {
    container: number;
    containerPadding: number;
    headerHeight: number;
    breakpoints: {
      md: number;
      lg: number;
    };
    space: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
      xxxl: number;
    };
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    pill: number;
  };
  shadow: {
    card: ShadowToken;
    soft: ShadowToken;
    glow: ShadowToken;
  };
  border: {
    width: number;
  };
  button: {
    primaryStyle: ButtonStyle;
    radius: number;
    height: {
      sm: number;
      md: number;
      lg: number;
    };
    paddingX: {
      sm: number;
      md: number;
      lg: number;
    };
    weight: number;
  };
  card: {
    categoryStyle: CardStyle;
    professionalStyle: CardStyle;
    radius: number;
    padding: number;
    borderWidth: number;
  };
  hero: {
    variant: HeroVariant;
    asset: VisualAssetKey;
    showTrustBadge: boolean;
    showGlow: boolean;
    minHeight: number;
  };
  header: {
    variant: HeaderVariant;
    sticky: boolean;
  };
  footer: {
    variant: FooterVariant;
    showMountains: boolean;
  };
  bands: {
    categories: BandSurface;
    professionals: BandSurface;
    process: BandSurface;
  };
  process: {
    layout: ProcessLayout;
    markLastComplete: boolean;
  };
  effects: {
    glass: boolean;
    glassBlur: number;
    gradientBackground: boolean;
    animations: boolean;
  };
  motion: {
    enabled: boolean;
    durationMs: number;
    easing: string;
    respectReducedMotion: boolean;
  };
  sections: HomeSection[];
};

export type DeepPartial<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

export type DesignOverrides = DeepPartial<DesignConfig>;

export type HomeLink = {
  id: string;
  label: string;
  href: string;
  current?: boolean;
};

export type HomeCategory = {
  id: string;
  label: string;
  icon: CategoryIconName;
  image: VisualAssetKey;
};

export type ServicePath = {
  kicker: string;
  title: string;
  description: string;
  action: string;
  href: string;
};

export type LabourPageCopy = {
  eyebrow: string;
  title: string;
  description: string;
  arrangeNote: string;
  demoNote: string;
  submitLabel: string;
  resetLabel: string;
  requiredMessage: string;
  successTitle: string;
  successBody: string;
  workTypes: string[];
  otherWorkType: string;
  otherPlaceholder: string;
  fields: {
    workType: string;
    workers: string;
    location: string;
    date: string;
    time: string;
    duration: string;
    durationUnit: string;
    instructions: string;
  };
  durationUnits: string[];
  workersHint: string;
};

export type HomeProfessional = {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviews: number;
  experience: string;
  keywords: string;
  image: VisualAssetKey;
  available: boolean;
};

export type HomeContent = {
  header: {
    loginLabel: string;
    signupLabel: string;
    links: HomeLink[];
    serviceLinks: HomeLink[];
  };
  hero: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    searchPlaceholder: string;
    searchButtonLabel: string;
    locations: string[];
    defaultLocation: string;
    popularLabel: string;
    popularServices: string[];
    locationHint: string;
    trustValue: string;
    trustLabel: string;
    imageAlt: string;
    emptyResults: string;
    paths: {
      labour: ServicePath;
      home: ServicePath;
    };
  };
  categories: {
    eyebrow: string;
    title: string;
    description: string;
    items: HomeCategory[];
  };
  professionals: {
    eyebrow: string;
    title: string;
    description: string;
    viewAllLabel: string;
    viewProfileLabel: string;
    availableLabel: string;
    reviewsLabel: string;
    people: HomeProfessional[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: {
      id: string;
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaDescription: string;
    ctaLabel: string;
    ctaImage: VisualAssetKey;
    ctaImageAlt: string;
  };
  footer: {
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    quickLinks: HomeLink[];
    services: HomeLink[];
    phone: string;
    email: string;
    copyright: string;
    social: {
      id: SocialIconName;
      label: string;
    }[];
  };
};
