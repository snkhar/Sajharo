import type {
  AdminWorkerSnapshot,
  AvailabilityState,
  JobActionResult,
  JobStatus,
  OverallAvailability,
  ServiceTrack,
  WorkerAvailability,
  WorkerWorkspace,
  WorkJob,
} from "@kaamsathi/types";

export function overallAvailability(availability: WorkerAvailability): OverallAvailability {
  const daily = availability.dailyWage.state === "active";
  const home = availability.homeService.state === "active";
  if (daily && home) return "both_active";
  if (daily) return "daily_wage_only";
  if (home) return "home_service_only";
  return "away";
}

export function isAvailableFor(availability: WorkerAvailability, track: ServiceTrack): boolean {
  return track === "daily_wage" ? availability.dailyWage.state === "active" : availability.homeService.state === "active";
}

export function lastAvailabilityUpdate(availability: WorkerAvailability): string {
  return availability.dailyWage.updatedAt > availability.homeService.updatedAt
    ? availability.dailyWage.updatedAt
    : availability.homeService.updatedAt;
}

export function setServiceAvailability(
  workspace: WorkerWorkspace,
  track: ServiceTrack,
  state: AvailabilityState,
  updatedAt: string,
): WorkerWorkspace {
  const availability = workspace.worker.availability;
  const nextAvailability: WorkerAvailability =
    track === "daily_wage"
      ? { ...availability, dailyWage: { state, updatedAt } }
      : { ...availability, homeService: { state, updatedAt } };
  return {
    ...workspace,
    worker: { ...workspace.worker, availability: nextAvailability },
    jobs: workspace.jobs,
  };
}

export function currentAssignment(jobs: readonly WorkJob[]): WorkJob | null {
  return jobs.find((job) => job.status === "in_progress") ?? jobs.find((job) => job.status === "assigned") ?? null;
}

export function toAdminWorkerSnapshot(workspace: WorkerWorkspace): AdminWorkerSnapshot {
  const current = currentAssignment(workspace.jobs);
  const availability = workspace.worker.availability;
  return {
    workerId: workspace.worker.id,
    name: workspace.worker.name,
    category: workspace.worker.primaryCategory,
    dailyWageAvailability: availability.dailyWage.state,
    homeServiceAvailability: availability.homeService.state,
    overallAvailability: overallAvailability(availability),
    lastAvailabilityUpdate: lastAvailabilityUpdate(availability),
    currentJobId: current?.id ?? null,
    currentJobStatus: current?.status ?? null,
  };
}

function replaceJob(workspace: WorkerWorkspace, jobId: string, next: WorkJob): WorkerWorkspace {
  return {
    ...workspace,
    worker: workspace.worker,
    jobs: workspace.jobs.map((job) => (job.id === jobId ? next : job)),
  };
}

export function acceptRequest(workspace: WorkerWorkspace, jobId: string): JobActionResult {
  const job = workspace.jobs.find((item) => item.id === jobId);
  if (!job) return { ok: false, reason: "missing" };
  if (job.status !== "pending") return { ok: false, reason: "not_allowed" };
  if (!isAvailableFor(workspace.worker.availability, job.track)) return { ok: false, reason: "away" };
  return { ok: true, workspace: replaceJob(workspace, jobId, { ...job, status: "accepted", closure: null }) };
}

export function rejectRequest(workspace: WorkerWorkspace, jobId: string): JobActionResult {
  const job = workspace.jobs.find((item) => item.id === jobId);
  if (!job || job.status !== "pending") return { ok: false, reason: job ? "not_allowed" : "missing" };
  return {
    ok: true,
    workspace: replaceJob(workspace, jobId, { ...job, status: "cancelled", closure: "rejected" }),
  };
}

const forward: Partial<Record<JobStatus, JobStatus>> = {
  accepted: "assigned",
  assigned: "in_progress",
  in_progress: "completed",
};

export function advanceJob(workspace: WorkerWorkspace, jobId: string): JobActionResult {
  const job = workspace.jobs.find((item) => item.id === jobId);
  if (!job) return { ok: false, reason: "missing" };
  const status = forward[job.status];
  if (!status) return { ok: false, reason: "not_allowed" };
  return { ok: true, workspace: replaceJob(workspace, jobId, { ...job, status, closure: null }) };
}

export function cancelJob(workspace: WorkerWorkspace, jobId: string): JobActionResult {
  const job = workspace.jobs.find((item) => item.id === jobId);
  if (!job) return { ok: false, reason: "missing" };
  if (job.status === "completed" || job.status === "cancelled" || job.status === "pending") {
    return { ok: false, reason: "not_allowed" };
  }
  return {
    ok: true,
    workspace: replaceJob(workspace, jobId, { ...job, status: "cancelled", closure: "cancelled" }),
  };
}
