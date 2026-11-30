import type { WorkerCategory, WorkerWorkspace } from "@kaamsathi/types";

export const skillIds = ["loading", "cleaning", "pipes", "wiring", "wood", "paint", "appliance", "ac"] as const;
export type SkillId = (typeof skillIds)[number];

export const jobIds = [
  "reqLabour",
  "reqHome",
  "jobAccepted",
  "jobAssigned",
  "jobActive",
  "jobDone",
  "jobOld",
  "jobCancelled",
] as const;
export type DemoJobId = (typeof jobIds)[number];

export const workerCategories: WorkerCategory[] = [
  "general_labour",
  "plumbing",
  "electrical",
  "carpentry",
  "painting",
  "cleaning",
  "appliance",
  "ac",
  "shifting",
];

export function isSkillId(value: string): value is SkillId {
  return (skillIds as readonly string[]).includes(value);
}

export function isDemoJobId(value: string): value is DemoJobId {
  return (jobIds as readonly string[]).includes(value);
}

export const demoWorkspace: WorkerWorkspace = {
  entered: false,
  worker: {
    id: "W-2048",
    name: "Ramesh Tamang",
    phone: "9801112233",
    email: "ramesh.demo@example.com",
    city: "kathmandu",
    primaryCategory: "general_labour",
    experienceYears: 6,
    skillIds: ["loading", "cleaning"],
    verification: "pending_review",
    availability: {
      dailyWage: { state: "active", updatedAt: "2026-11-30T08:30:00.000Z" },
      homeService: { state: "away", updatedAt: "2026-11-28T04:15:00.000Z" },
    },
  },
  jobs: [
    { id: "reqLabour", track: "daily_wage", category: "general_labour", status: "pending", closure: null, sampleAmount: 0 },
    { id: "reqHome", track: "home_service", category: "cleaning", status: "pending", closure: null, sampleAmount: 0 },
    { id: "jobAccepted", track: "daily_wage", category: "general_labour", status: "accepted", closure: null, sampleAmount: 0 },
    { id: "jobAssigned", track: "home_service", category: "cleaning", status: "assigned", closure: null, sampleAmount: 0 },
    { id: "jobActive", track: "daily_wage", category: "general_labour", status: "in_progress", closure: null, sampleAmount: 0 },
    { id: "jobDone", track: "home_service", category: "cleaning", status: "completed", closure: null, sampleAmount: 2400 },
    { id: "jobOld", track: "daily_wage", category: "general_labour", status: "completed", closure: null, sampleAmount: 1800 },
    { id: "jobCancelled", track: "daily_wage", category: "general_labour", status: "cancelled", closure: "cancelled", sampleAmount: 0 },
  ],
};
