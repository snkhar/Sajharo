import { sampleJobs, sampleReports, sampleWorkers } from "@/content/samples";
import { defaultSlides } from "@/content/slides";
import { nepalDay } from "@/lib/format";
import type { AdminJob, AdminPerson, AdminStore, Listing, PostedJob, Report, Slide, Store, User } from "./types";

export const previewUser: User = { id: "preview", email: null };
const myId = "mine";

/** Holds everything in memory so the whole flow can be tried without a database. A reload clears it. */
export function createPreviewStore(): Store {
  let workers: Listing[] = sampleWorkers;
  let jobs: (PostedJob & AdminJob)[] | null = null;
  let slides: Slide[] = defaultSlides;
  let reports: Report[] | null = null;
  let admins: AdminPerson[] = [{ id: previewUser.id, email: "you@example.com" }];
  const mine = new Set<string>();
  const requested = new Set<string>();

  // Dates are relative to today, so the samples are built on first use.
  const allJobs = () => (jobs ??= sampleJobs().map((job) => ({ ...job, closed: false, hidden: false, interested: [] })));
  const allReports = () => (reports ??= sampleReports());
  const drop = (id: string) => {
    workers = workers.filter((worker) => worker.id !== id);
    reports = allReports().filter((report) => report.worker.id !== id);
  };

  const admin: AdminStore = {
    async isAdmin() {
      return true;
    },
    async overview() {
      const open = allJobs().filter((job) => !job.closed && !job.hidden && job.date >= nepalDay());
      return {
        accounts: 1,
        workers: workers.length,
        newWorkers: workers.filter((worker) => worker.id === myId).length,
        freeWorkers: workers.filter((worker) => worker.available && !worker.hidden).length,
        hiddenWorkers: workers.filter((worker) => worker.hidden).length,
        openJobs: open.length,
        jobRequests: requested.size,
        openReports: allReports().length,
      };
    },
    async slides() {
      return slides;
    },
    async saveSlide({ id, photo, ...input }) {
      const photoUrl = photo && URL.createObjectURL(photo);
      slides = id
        ? slides.map((slide) => (slide.id === id ? { ...slide, ...input, photoUrl: photoUrl ?? slide.photoUrl } : slide))
        : [...slides, { ...input, id: `slide-${Date.now()}`, photoUrl: photoUrl ?? "" }];
    },
    async orderSlides(ids) {
      slides = ids.flatMap((id) => slides.filter((slide) => slide.id === id));
    },
    async removeSlide(id) {
      slides = slides.filter((slide) => slide.id !== id);
    },
    async workers({ search, view }) {
      const text = search.toLowerCase();
      return workers.filter(
        (worker) => worker.name.toLowerCase().includes(text) && (view === "all" || (view === "hidden" ? worker.hidden : !worker.verified)),
      );
    },
    async markWorker(id, marks) {
      workers = workers.map((worker) => (worker.id === id ? { ...worker, ...marks } : worker));
    },
    async removeWorker(id) {
      drop(id);
    },
    async jobs() {
      return allJobs();
    },
    async setJobHidden(id, hidden) {
      jobs = allJobs().map((job) => (job.id === id ? { ...job, hidden } : job));
    },
    async removeJob(id) {
      jobs = allJobs().filter((job) => job.id !== id);
    },
    async reports() {
      return allReports();
    },
    async resolveReport(id) {
      reports = allReports().filter((report) => report.id !== id);
    },
    async admins() {
      return admins;
    },
    async addAdmin(email) {
      admins = [...admins, { id: email, email }];
      return true;
    },
    async removeAdmin(id) {
      admins = admins.filter((person) => person.id !== id);
    },
  };

  return {
    async listWorkers({ city, trade, availableOnly, limit }) {
      return workers
        .filter((worker) => !worker.hidden && worker.city === city && (!trade || worker.trade === trade) && (!availableOnly || worker.available))
        .slice(0, limit);
    },
    async getWorker(id) {
      return workers.find((worker) => worker.id === id) ?? null;
    },
    async getPhone(id) {
      return workers.find((worker) => worker.id === id)?.phone ?? null;
    },
    async jobBoard() {
      return { jobs: allJobs().filter((job) => !job.closed && !job.hidden), mine: new Set(mine), requested: new Set(requested) };
    },
    async myListing() {
      return workers.find((worker) => worker.id === myId) ?? null;
    },
    async saveListing(_user, { photo, ...input }) {
      const current = workers.find((worker) => worker.id === myId);
      const photoUrl = photo === undefined ? (current?.photoUrl ?? null) : photo && URL.createObjectURL(photo);
      const listing = { ...input, id: myId, available: current?.available ?? true, hidden: current?.hidden ?? false, verified: false, photoUrl };
      workers = [listing, ...workers.filter((worker) => worker.id !== myId)];
      return myId;
    },
    async setAvailable(id, available) {
      workers = workers.map((worker) => (worker.id === id ? { ...worker, available } : worker));
    },
    async removeListing(_user, id) {
      drop(id);
      requested.clear();
    },
    async postJob(input) {
      const id = `new-${allJobs().length + 1}`;
      jobs = [{ ...input, id, closed: false, hidden: false, interested: [] }, ...allJobs()];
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
    async slides() {
      return slides.filter((slide) => slide.visible);
    },
    async reportWorker(id, reason, note) {
      const worker = workers.find((item) => item.id === id);
      if (worker) {
        reports = [{ id: `r-${Date.now()}`, reason, note, createdAt: new Date().toISOString(), worker }, ...allReports()];
      }
    },
    admin,
  };
}
