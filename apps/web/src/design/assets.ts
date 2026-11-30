import type { FontFamilyId, VisualAssetKey } from "@kaamsathi/shared";

export const visualAssets: Record<VisualAssetKey, string> = {
  heroWorker: "/visuals/hero-crew.png",
  professionalRajesh: "/visuals/pro-rajesh.png",
  professionalSita: "/visuals/pro-sita.png",
  professionalAmit: "/visuals/pro-amit.png",
  ctaHome: "/visuals/cta-home.png",
  categoryPlumbing: "/visuals/cat-plumbing.jpg",
  categoryElectrical: "/visuals/cat-electrical.jpg",
  categoryCleaning: "/visuals/cat-cleaning.jpg",
  categoryCarpentry: "/visuals/cat-carpentry.jpg",
  categoryPainting: "/visuals/cat-painting.jpg",
  categoryAppliance: "/visuals/cat-appliance.jpg",
  categoryAc: "/visuals/cat-ac.jpg",
  categoryShifting: "/visuals/cat-shifting.jpg",
};

export const fontStacks: Record<FontFamilyId, string> = {
  inter: "var(--font-inter), Inter, system-ui, sans-serif",
  geist: "var(--font-geist), Geist, system-ui, sans-serif",
  jakarta: "var(--font-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif",
};
