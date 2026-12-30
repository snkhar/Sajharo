import type { WorkerCategory } from "@kaamsathi/shared";

/** Masons are new on the open platform; the rest match the mobile app's categories. */
export type TradeId = WorkerCategory | "masonry";

export type FigureId = `w${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}`;

export type Trade = {
  id: TradeId;
  name: string;
  plural: string;
  nepali: string;
  figure: FigureId;
  /** Shown as a card on the home page. */
  featured: boolean;
};

export const trades: Trade[] = [
  { id: "plumbing", name: "Plumber", plural: "Plumbers", nepali: "प्लम्बर", figure: "w1", featured: true },
  { id: "electrical", name: "Electrician", plural: "Electricians", nepali: "इलेक्ट्रिसियन", figure: "w2", featured: true },
  { id: "masonry", name: "Mason", plural: "Masons", nepali: "डकर्मी", figure: "w3", featured: true },
  { id: "painting", name: "Painter", plural: "Painters", nepali: "पेन्टर", figure: "w4", featured: true },
  { id: "cleaning", name: "Cleaner", plural: "Cleaners", nepali: "सरसफाइ", figure: "w5", featured: true },
  { id: "carpentry", name: "Carpenter", plural: "Carpenters", nepali: "सिकर्मी", figure: "w6", featured: true },
  { id: "general_labour", name: "Helper", plural: "Helpers", nepali: "ज्यामी", figure: "w7", featured: true },
  { id: "appliance", name: "Appliance repair", plural: "Appliance repairers", nepali: "उपकरण मर्मत", figure: "w9", featured: false },
  { id: "ac", name: "AC repair", plural: "AC repairers", nepali: "एसी मर्मत", figure: "w10", featured: false },
  { id: "shifting", name: "Home shifting", plural: "Home shifters", nepali: "घर सर्ने", figure: "w7", featured: false },
];

export const cities = ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara"] as const;
export type City = (typeof cities)[number];

export function findTrade(id: string | null | undefined): Trade | undefined {
  return trades.find((trade) => trade.id === id);
}

export function isCity(value: string | null | undefined): value is City {
  return (cities as readonly string[]).includes(value ?? "");
}
