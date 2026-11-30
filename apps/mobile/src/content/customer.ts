import type { CategoryPhotoKey, PortraitKey } from "../assets/visuals";

export const locationIds = ["kathmandu", "lalitpur", "bhaktapur", "pokhara"] as const;
export type LocationId = (typeof locationIds)[number];

export const workCategoryIds = [
  "construction",
  "loading",
  "shifting",
  "cleaning",
  "farming",
  "event",
  "general",
  "other",
] as const;
export type WorkCategoryId = (typeof workCategoryIds)[number];

export const serviceCategories: { id: CategoryPhotoKey }[] = [
  { id: "plumbing" },
  { id: "electrical" },
  { id: "cleaning" },
  { id: "carpentry" },
  { id: "painting" },
  { id: "appliance" },
  { id: "ac" },
  { id: "shifting" },
];

export type ProfessionalId = "rajesh" | "sita" | "amit";

export type DemoProfessional = {
  id: ProfessionalId;
  name: string;
  categoryId: CategoryPhotoKey;
  portrait: PortraitKey;
  rating: number;
  reviews: number;
};

export const professionals: DemoProfessional[] = [
  { id: "rajesh", name: "Rajesh Shrestha", categoryId: "plumbing", portrait: "rajesh", rating: 4.8, reviews: 245 },
  { id: "sita", name: "Sita Gurung", categoryId: "cleaning", portrait: "sita", rating: 4.7, reviews: 189 },
  { id: "amit", name: "Amit Khadka", categoryId: "electrical", portrait: "amit", rating: 4.9, reviews: 320 },
];

export type RequestStatus = "active" | "completed" | "cancelled";
export type RequestId = "labourActive" | "homeActive" | "homeDone" | "labourCancelled";
export type StepState = "done" | "current" | "waiting" | "stopped";

export type DemoRequest = {
  id: RequestId;
  flow: "labour" | "home";
  status: RequestStatus;
  place: LocationId;
  steps: StepState[];
};

export const demoRequests: DemoRequest[] = [
  { id: "labourActive", flow: "labour", status: "active", place: "kathmandu", steps: ["done", "current", "waiting", "waiting"] },
  { id: "homeActive", flow: "home", status: "active", place: "lalitpur", steps: ["done", "current", "waiting"] },
  { id: "homeDone", flow: "home", status: "completed", place: "bhaktapur", steps: ["done", "done"] },
  { id: "labourCancelled", flow: "labour", status: "cancelled", place: "pokhara", steps: ["done", "stopped"] },
];

export const notificationIds = ["n1", "n2", "n3"] as const;
export type NotificationId = (typeof notificationIds)[number];

export const demoProfile = {
  name: "Sample customer",
  phone: "+977 9800000000",
  email: "guest@example.com",
};

export type SampleAddress = { id: "home" | "site"; kind: "sample" };
export type CustomAddress = { id: string; kind: "custom"; label: string; line: string };
export type Address = SampleAddress | CustomAddress;

export const demoAddresses: Address[] = [
  { id: "home", kind: "sample" },
  { id: "site", kind: "sample" },
];
