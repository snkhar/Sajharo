import type { City, FigureId, TradeId } from "@/content/trades";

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
  figure: FigureId;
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

export type Listing = Worker & { phone: string };

export type ListingInput = Pick<Worker, "name" | "trade" | "city" | "area" | "years" | "dailyRate" | "about"> & {
  phone: string;
  /** A new photo, null to use the drawing, or undefined to keep the current one. */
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
};
