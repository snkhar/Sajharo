import en from "./en.json";
import ne from "./ne.json";

type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? DeepString<Item>[]
    : T extends object
      ? { [Key in keyof T]: DeepString<T[Key]> }
      : T;

export type Copy = DeepString<typeof en>;
export type LanguageChoice = "en" | "ne";

const catalogs = { en, ne } satisfies Record<LanguageChoice, Copy>;

export function catalog(language: LanguageChoice): Copy {
  return catalogs[language];
}

export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key];
    return value === undefined ? match : String(value);
  });
}

export function displayName(name: string, copy: Copy): string {
  if (name === en.profile.sampleName || name === ne.profile.sampleName) return copy.profile.sampleName;
  return name;
}

/**
 * Nepali uses the platform font cascade. Android sans-serif and iOS system
 * text fall back to a Devanagari face, so screens do not pin a Latin-only family.
 */
export const nepaliFontNote = "platform-devanagari-fallback";
