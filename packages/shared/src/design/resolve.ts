import type { DeepPartial, DesignConfig } from "@kaamsathi/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function mergeConfig<T>(base: T, overrides?: DeepPartial<T>): T {
  if (overrides === undefined) {
    return structuredClone(base);
  }

  if (Array.isArray(base) || Array.isArray(overrides)) {
    return structuredClone(overrides) as T;
  }

  if (isRecord(base) && isRecord(overrides)) {
    const result = structuredClone(base) as Record<string, unknown>;

    for (const key of Object.keys(overrides)) {
      const overrideValue = overrides[key];

      if (overrideValue === undefined) {
        continue;
      }

      const baseValue = result[key];

      if (
        isRecord(baseValue) &&
        isRecord(overrideValue) &&
        !Array.isArray(overrideValue)
      ) {
        result[key] = mergeConfig(baseValue, overrideValue);
        continue;
      }

      result[key] = structuredClone(overrideValue);
    }

    return result as T;
  }

  return structuredClone(overrides) as T;
}

export function withPresetName(
  base: DesignConfig,
  overrides: DeepPartial<DesignConfig>,
): DesignConfig {
  return mergeConfig<DesignConfig>(base, overrides);
}
