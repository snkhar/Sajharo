"use client";

import Link from "next/link";
import { useState } from "react";
import { store } from "@/data/client";
import type { Job } from "@/data/types";
import { useLoad } from "@/data/use-load";
import { formatWhen, rupees } from "@/lib/format";
import { LoadFailed, Loading } from "./load-state";
import { useUser } from "./session";

export function JobSummary({ job }: { job: Job }) {
  return (
    <>
      <div className="person">
        <p className="count">
          <strong>{job.people}</strong> {job.people === 1 ? "person" : "people"}
        </p>
        <div>
          <h3>{job.title}</h3>
          <p>
            {job.area}, {job.city}
          </p>
        </div>
      </div>
      <div className="split ruled">
        <span>{formatWhen(job.date, job.time)}</span>
        <strong>{rupees(job.dailyPay)} a day</strong>
      </div>
    </>
  );
}

export function JobList({ limit }: { limit?: number }) {
  const user = useUser();
  const { data, failed, reload } = useLoad(user === undefined ? null : `jobs:${user?.id}`, async () => ({
    board: await store.jobBoard(user ?? null),
    listing: user ? await store.myListing(user) : null,
  }));
  const [busyJob, setBusyJob] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);

  if (failed) {
    return <LoadFailed what="jobs" retry={reload} />;
  }
  if (!data) {
    return <Loading what="jobs" />;
  }
  const { board, listing } = data;
  if (board.jobs.length === 0) {
    return (
      <div className="empty">
        <p>No jobs are posted right now. Need work done?</p>
        <Link href="/post-a-job" className="button">
          Post a job
        </Link>
      </div>
    );
  }

  async function toggle(jobId: string, workerId: string, requested: boolean) {
    setBusyJob(jobId);
    setProblem(null);
    try {
      await (requested ? store.withdrawRequest(jobId, workerId) : store.requestJob(jobId, workerId));
      reload();
    } catch (error) {
      console.error(error);
      setProblem(jobId);
    }
    setBusyJob(null);
  }

  return (
    <ul className="cards jobs">
      {board.jobs.slice(0, limit).map((job) => {
        const requested = board.requested.has(job.id);
        return (
          <li key={job.id} className="card">
            <JobSummary job={job} />
            {board.mine.has(job.id) ? (
              <Link href="/account" className="button quiet">
                Your job: see who wants it
              </Link>
            ) : listing ? (
              <button
                type="button"
                className={requested ? "button quiet" : "button"}
                aria-pressed={requested}
                disabled={busyJob === job.id}
                onClick={() => toggle(job.id, listing.id, requested)}
              >
                {requested ? "You asked for this job" : "I want this job"}
              </button>
            ) : (
              <Link href="/list-yourself" className="button">
                List yourself to get this job
              </Link>
            )}
            {problem === job.id ? (
              <p role="alert" className="error">
                That did not work. Try again.
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
