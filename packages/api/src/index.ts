import type { PublicRuntimeConfig } from "@kaamsathi/types";
import { isHttpsUrl, isNonEmptyString } from "@kaamsathi/validation";

const SUPABASE_URL_ENV_KEYS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "EXPO_PUBLIC_SUPABASE_URL",
] as const;

const SUPABASE_KEY_ENV_KEYS = [
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
] as const;

function readFirst(
  env: Record<string, string | undefined>,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    const value = env[key];

    if (isNonEmptyString(value)) {
      return value;
    }
  }

  return undefined;
}

export function readPublicRuntimeConfig(
  env: Record<string, string | undefined>,
): PublicRuntimeConfig {
  const url = readFirst(env, SUPABASE_URL_ENV_KEYS);
  const publishableKey = readFirst(env, SUPABASE_KEY_ENV_KEYS);

  return {
    supabaseConfigured: isHttpsUrl(url) && isNonEmptyString(publishableKey),
  };
}
