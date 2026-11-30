export type ServiceTrack = "daily_wage" | "home_service";

export type AvailabilityState = "active" | "away";

export type JobStatus = "pending" | "accepted" | "assigned" | "in_progress" | "completed" | "cancelled";

export type JobClosure = "rejected" | "cancelled" | null;

export type OverallAvailability = "both_active" | "daily_wage_only" | "home_service_only" | "away";

export type WorkerCategory =
  | "general_labour"
  | "plumbing"
  | "electrical"
  | "carpentry"
  | "painting"
  | "cleaning"
  | "appliance"
  | "ac"
  | "shifting";

export type VerificationState = "not_submitted" | "pending_review";

export type TrackAvailability = {
  state: AvailabilityState;
  updatedAt: string;
};

export type WorkerAvailability = {
  dailyWage: TrackAvailability;
  homeService: TrackAvailability;
};

export type WorkerProfile = {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  primaryCategory: WorkerCategory;
  experienceYears: number;
  skillIds: string[];
  verification: VerificationState;
  availability: WorkerAvailability;
};

export type WorkJob = {
  id: string;
  track: ServiceTrack;
  category: WorkerCategory;
  status: JobStatus;
  closure: JobClosure;
  sampleAmount: number;
};

export type WorkerWorkspace = {
  entered: boolean;
  worker: WorkerProfile;
  jobs: WorkJob[];
};

export type AdminWorkerSnapshot = {
  workerId: string;
  name: string;
  category: WorkerCategory;
  dailyWageAvailability: AvailabilityState;
  homeServiceAvailability: AvailabilityState;
  overallAvailability: OverallAvailability;
  lastAvailabilityUpdate: string;
  currentJobId: string | null;
  currentJobStatus: JobStatus | null;
};

export type JobActionResult =
  | { ok: true; workspace: WorkerWorkspace }
  | { ok: false; reason: "missing" | "not_allowed" | "away" };
