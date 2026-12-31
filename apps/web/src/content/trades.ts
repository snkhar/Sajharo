import type { WorkerCategory } from "@kaamsathi/shared";

/** Masons are new on the open platform; the rest match the mobile app's categories. */
export type TradeId = WorkerCategory | "masonry";

export type Trade = {
  id: TradeId;
  name: string;
  plural: string;
  nepali: string;
};

export const trades: Trade[] = [
  { id: "plumbing", name: "Plumber", plural: "Plumbers", nepali: "प्लम्बर" },
  { id: "electrical", name: "Electrician", plural: "Electricians", nepali: "इलेक्ट्रिसियन" },
  { id: "masonry", name: "Mason", plural: "Masons", nepali: "डकर्मी" },
  { id: "painting", name: "Painter", plural: "Painters", nepali: "पेन्टर" },
  { id: "cleaning", name: "Cleaner", plural: "Cleaners", nepali: "सरसफाइ" },
  { id: "carpentry", name: "Carpenter", plural: "Carpenters", nepali: "सिकर्मी" },
  { id: "general_labour", name: "Helper", plural: "Helpers", nepali: "ज्यामी" },
  { id: "appliance", name: "Appliance repair", plural: "Appliance repairers", nepali: "उपकरण मर्मत" },
  { id: "ac", name: "AC repair", plural: "AC repairers", nepali: "एसी मर्मत" },
  { id: "shifting", name: "Home shifting", plural: "Home shifters", nepali: "घर सर्ने" },
];

export const cities = ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara"] as const;
export type City = (typeof cities)[number];

export function findTrade(id: string | null | undefined): Trade | undefined {
  return trades.find((trade) => trade.id === id);
}

export function isCity(value: string | null | undefined): value is City {
  return (cities as readonly string[]).includes(value ?? "");
}
