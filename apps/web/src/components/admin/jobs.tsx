"use client";

import { store } from "@/data/client";
import type { AdminJob } from "@/data/types";
import { useChange } from "@/data/use-change";
import { useLoad } from "@/data/use-load";
import { formatWhen, nepalDay, rupees } from "@/lib/format";
import { LoadFailed, Loading } from "../load-state";
import { ConfirmButton } from "./confirm-button";

export function AdminJobs() {
  const { data, failed, reload } = useLoad("jobs", () => store.admin.jobs());
  return (
    <>
      <h1>Jobs</h1>
      {failed ? (
        <LoadFailed what="jobs" retry={reload} />
      ) : !data ? (
        <Loading what="jobs" />
      ) : data.length === 0 ? (
        <p className="empty">Nobody has posted a job yet.</p>
      ) : (
        <ul className="rows">
          {data.map((job) => (
            <JobRow key={job.id} job={job} reload={reload} />
          ))}
        </ul>
      )}
    </>
  );
}

function JobRow({ job, reload }: { job: AdminJob; reload: () => void }) {
  const { busy, run, problem } = useChange(reload);
  const state = job.hidden ? "Hidden from the website" : job.closed ? "Closed by the customer" : job.date < nepalDay() ? "Day has passed" : null;
  return (
    <li className="row">
      <div className="row-main">
        <h2>{job.title}</h2>
        <p className="muted">
          {job.people} {job.people === 1 ? "person" : "people"}, {job.area}, {job.city}, {formatWhen(job.date, job.time)}, {rupees(job.dailyPay)} a day
        </p>
        <p className="marks">{state ? <span className="status">{state}</span> : <span className="status free">Open</span>}</p>
      </div>
      <div className="actions">
        <button type="button" className="button quiet small" disabled={busy} onClick={() => run(() => store.admin.setJobHidden(job.id, !job.hidden))}>
          {job.hidden ? "Show again" : "Hide"}
        </button>
        <ConfirmButton disabled={busy} onConfirm={() => run(() => store.admin.removeJob(job.id))} />
      </div>
      {problem}
    </li>
  );
}
