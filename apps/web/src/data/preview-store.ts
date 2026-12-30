import { sampleJobs, sampleWorkers } from "@/content/samples";
import { findTrade } from "@/content/trades";
import type { Listing, PostedJob, Store, User } from "./types";

export const previewUser: User = { id: "preview", email: null };
const myId = "mine";

/** Holds everything in memory so the whole flow can be tried without a database. A reload clears it. */
export function createPreviewStore(): Store {
  let workers: Listing[] = sampleWorkers;
  let jobs: PostedJob[] | null = null;
  const mine = new Set<string>();
  const requested = new Set<string>();

  // Dates are relative to today, so the samples are built on first use.
  const allJobs = () => (jobs ??= sampleJobs().map((job) => ({ ...job, closed: false, interested: [] })));

  return {
    async listWorkers({ city, trade, availableOnly, limit }) {
      return workers
        .filter((worker) => worker.city === city && (!trade || worker.trade === trade) && (!availableOnly || worker.available))
        .slice(0, limit);
    },
    async getWorker(id) {
      return workers.find((worker) => worker.id === id) ?? null;
    },
    async getPhone(id) {
      return workers.find((worker) => worker.id === id)?.phone ?? null;
    },
    async jobBoard() {
      return { jobs: allJobs().filter((job) => !job.closed), mine: new Set(mine), requested: new Set(requested) };
    },
    async myListing() {
      return workers.find((worker) => worker.id === myId) ?? null;
    },
    async saveListing(_user, { photo, ...input }) {
      const current = workers.find((worker) => worker.id === myId);
      const photoUrl = photo === undefined ? (current?.photoUrl ?? null) : photo && URL.createObjectURL(photo);
      const figure = findTrade(input.trade)?.figure ?? "w1";
      const listing = { ...input, id: myId, available: current?.available ?? true, figure, photoUrl };
      workers = [listing, ...workers.filter((worker) => worker.id !== myId)];
      return myId;
    },
    async setAvailable(id, available) {
      workers = workers.map((worker) => (worker.id === id ? { ...worker, available } : worker));
    },
    async removeListing(_user, id) {
      workers = workers.filter((worker) => worker.id !== id);
      requested.clear();
    },
    async postJob(input) {
      const id = `new-${allJobs().length + 1}`;
      jobs = [{ ...input, id, closed: false, interested: [] }, ...allJobs()];
      mine.add(id);
    },
    async closeJob(id) {
      jobs = allJobs().map((job) => (job.id === id ? { ...job, closed: true } : job));
    },
    async myJobs() {
      return allJobs().filter((job) => mine.has(job.id));
    },
    async requestJob(id) {
      requested.add(id);
    },
    async withdrawRequest(id) {
      requested.delete(id);
    },
  };
}
