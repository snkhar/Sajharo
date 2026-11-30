export const categoryPhotos = {
  plumbing: require("../../assets/visuals/cat-plumbing.jpg"),
  electrical: require("../../assets/visuals/cat-electrical.jpg"),
  cleaning: require("../../assets/visuals/cat-cleaning.jpg"),
  carpentry: require("../../assets/visuals/cat-carpentry.jpg"),
  painting: require("../../assets/visuals/cat-painting.jpg"),
  appliance: require("../../assets/visuals/cat-appliance.jpg"),
  ac: require("../../assets/visuals/cat-ac.jpg"),
  shifting: require("../../assets/visuals/cat-shifting.jpg"),
} as const;

export const portraits = {
  rajesh: require("../../assets/visuals/pro-rajesh.png"),
  sita: require("../../assets/visuals/pro-sita.png"),
  amit: require("../../assets/visuals/pro-amit.png"),
} as const;

export const heroPhoto = require("../../assets/visuals/hero-crew.png");

export type CategoryPhotoKey = keyof typeof categoryPhotos;
export type PortraitKey = keyof typeof portraits;
