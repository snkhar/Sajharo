"use client";

import { CalendarDays, Check, MapPin, Users } from "lucide-react";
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
      <div className="split">
        <span className="tag">
          <CalendarDays size={16} aria-hidden="true" />
          {formatWhen(job.date, job.time)}
        </span>
        <span className="meta">
          <Users size={16} aria-hidden="true" />
          {job.people} {job.people === 1 ? "person" : "people"}
        </span>
      </div>
      <div>
        <h3>{job.title}</h3>
        <p className="meta">
          <MapPin size={16} aria-hidden="true" />
          {job.area}, {job.city}
        </p>
      </div>
      <p>
        <strong className="rate">{rupees(job.dailyPay)}</strong> a day each
      </p>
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
              <Link href="/account" className="button quiet small">
                Your job: see who wants it
              </Link>
            ) : listing ? (
              <button
                type="button"
                className={requested ? "button quiet small" : "button small"}
                aria-pressed={requested}
                disabled={busyJob === job.id}
                onClick={() => toggle(job.id, listing.id, requested)}
              >
                {requested ? <Check size={16} aria-hidden="true" /> : null}
                {requested ? "You asked for this job" : "I want this job"}
              </button>
            ) : (
              <Link href="/list-yourself" className="button quiet small">
                List yourself to ask for it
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
