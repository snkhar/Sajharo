import type { slideLinks } from "@/content/slides";
import type { City, TradeId } from "@/content/trades";

export type Worker = {
  id: string;
  name: string;
  trade: TradeId;
  city: City;
  area: string;
  years: number | null;
  dailyRate: number;
  available: boolean;
  about: string;
  /** An admin called the number and spoke to this person. */
  verified: boolean;
  photoUrl: string | null;
};

export type Job = {
  id: string;
  title: string;
  people: number;
  city: City;
  area: string;
  /** Day of the work in Nepal, as YYYY-MM-DD. */
  date: string;
  /** HH:MM, or null when the customer left it open. */
  time: string | null;
  dailyPay: number;
};

export type Listing = Worker & { phone: string; /** Taken off the site by an admin. */ hidden: boolean };

export type ListingInput = Pick<Worker, "name" | "trade" | "city" | "area" | "years" | "dailyRate" | "about"> & {
  phone: string;
  /** A new photo, null to show initials, or undefined to keep the current one. */
  photo: Blob | null | undefined;
};

export type JobInput = Omit<Job, "id">;

export type PostedJob = Job & { closed: boolean; interested: Worker[] };

export type WorkerFilter = { city: City; trade?: TradeId; availableOnly?: boolean; limit?: number };

export type JobBoard = {
  jobs: Job[];
  /** Jobs the signed-in person posted. */
  mine: ReadonlySet<string>;
  /** Jobs the signed-in person asked for. */
  requested: ReadonlySet<string>;
};

export type User = { id: string; email: string | null };

export type Slide = {
  id: string;
  photoUrl: string;
  heading: string;
  /** The second part of the heading, shown in green. */
  highlight: string;
  body: string;
  buttonLabel: string;
  buttonHref: (typeof slideLinks)[number]["href"];
  visible: boolean;
};

export type SlideInput = Omit<Slide, "id" | "photoUrl"> & {
  /** Null for a new slide. */
  id: string | null;
  /** Undefined keeps the current photo. */
  photo: Blob | undefined;
};

export const reportReasons = {
  fake: "Not a real person",
  wrong_number: "Wrong phone number",
  bad_behaviour: "Bad behaviour or cheating",
  other: "Something else",
} as const;
export type ReportReason = keyof typeof reportReasons;

export type Report = { id: string; reason: ReportReason; note: string; createdAt: string; worker: Pick<Worker, "id" | "name"> };

export type AdminWorker = Worker & { hidden: boolean };
export type AdminJob = Job & { closed: boolean; hidden: boolean };
export type AdminPerson = { id: string; email: string };

export type Overview = Record<
  "accounts" | "workers" | "newWorkers" | "freeWorkers" | "hiddenWorkers" | "openJobs" | "jobRequests" | "openReports",
  number
>;

export type WorkerView = "all" | "hidden" | "unchecked";

/** What the admin panel can do. The database refuses all of it for anyone who is not an admin. */
export type AdminStore = {
  isAdmin(): Promise<boolean>;
  overview(): Promise<Overview>;
  slides(): Promise<Slide[]>;
  /** Adds a new slide at the end, or changes one. */
  saveSlide(input: SlideInput): Promise<void>;
  orderSlides(ids: string[]): Promise<void>;
  removeSlide(id: string): Promise<void>;
  workers(filter: { search: string; view: WorkerView }): Promise<AdminWorker[]>;
  markWorker(id: string, marks: { hidden: boolean; verified: boolean }): Promise<void>;
  removeWorker(id: string): Promise<void>;
  jobs(): Promise<AdminJob[]>;
  setJobHidden(id: string, hidden: boolean): Promise<void>;
  removeJob(id: string): Promise<void>;
  reports(): Promise<Report[]>;
  resolveReport(id: string): Promise<void>;
  admins(): Promise<AdminPerson[]>;
  /** False when nobody has signed in with that email yet. */
  addAdmin(email: string): Promise<boolean>;
  removeAdmin(id: string): Promise<void>;
};

/** Everything the pages need. The preview keeps it in memory, the live site in Supabase. */
export type Store = {
  listWorkers(filter: WorkerFilter): Promise<Worker[]>;
  getWorker(id: string): Promise<Worker | null>;
  getPhone(workerId: string): Promise<string | null>;
  jobBoard(user: User | null): Promise<JobBoard>;
  myListing(user: User): Promise<Listing | null>;
  saveListing(user: User, input: ListingInput): Promise<string>;
  setAvailable(workerId: string, available: boolean): Promise<void>;
  removeListing(user: User, workerId: string): Promise<void>;
  postJob(input: JobInput): Promise<void>;
  closeJob(jobId: string): Promise<void>;
  myJobs(user: User): Promise<PostedJob[]>;
  requestJob(jobId: string, workerId: string): Promise<void>;
  withdrawRequest(jobId: string, workerId: string): Promise<void>;
  /** Visible slides of the home page, in order. */
  slides(): Promise<Slide[]>;
  reportWorker(workerId: string, reason: ReportReason, note: string): Promise<void>;
  admin: AdminStore;
};
