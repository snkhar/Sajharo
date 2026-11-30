import type { DesignConfig, DesignOverrides, DesignPresetId } from "@kaamsathi/types";
import { mergeConfig } from "./resolve";
import { designPresets } from "./presets";

/** Change this id to switch the active homepage preset. */
export const activeDesignPresetId: DesignPresetId = "futuristic";

export function resolveDesignConfig(
  presetId: DesignPresetId = activeDesignPresetId,
  overrides?: DesignOverrides,
): DesignConfig {
  const preset = designPresets[presetId] ?? designPresets.futuristic;
  return mergeConfig<DesignConfig>(preset, overrides);
}

export function listDesignPresets() {
  return Object.values(designPresets).map((preset) => ({
    id: preset.id,
    name: preset.name,
    mode: preset.mode,
  }));
}

export const activeDesign = resolveDesignConfig(activeDesignPresetId);
