"use client";

import { rupees } from "@/lib/format";
import { useMarketplace } from "./marketplace";

export function JobList({ limit }: { limit?: number }) {
  const { jobs, requestedJobs, toggleJobRequest } = useMarketplace();
  return (
    <ul className="cards jobs">
      {jobs.slice(0, limit).map((job) => {
        const requested = requestedJobs.has(job.id);
        return (
          <li key={job.id} className="card">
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
              <span>{job.when}</span>
              <strong>{rupees(job.dailyPay)} a day</strong>
            </div>
            {job.mine ? (
              <p className="button quiet">Your job is posted</p>
            ) : (
              <button
                type="button"
                className={requested ? "button quiet" : "button"}
                aria-pressed={requested}
                onClick={() => toggleJobRequest(job.id)}
              >
                {requested ? "You asked for this job" : "I want this job"}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
