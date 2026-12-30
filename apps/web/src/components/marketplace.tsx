"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { sampleJobs, sampleWorkers, type Job, type Worker } from "@/content/samples";

type Marketplace = {
  workers: Worker[];
  jobs: Job[];
  requestedJobs: ReadonlySet<string>;
  addWorker: (worker: Omit<Worker, "id" | "sample">) => string;
  addJob: (job: Omit<Job, "id" | "mine">) => void;
  toggleJobRequest: (jobId: string) => void;
};

const MarketplaceContext = createContext<Marketplace | null>(null);

/**
 * Holds listings and jobs in memory so the whole flow can be tried before a
 * database exists. A page reload clears everything a visitor added.
 */
export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [workers, setWorkers] = useState(sampleWorkers);
  const [jobs, setJobs] = useState(sampleJobs);
  const [requestedJobs, setRequestedJobs] = useState<ReadonlySet<string>>(new Set());

  const value = useMemo<Marketplace>(
    () => ({
      workers,
      jobs,
      requestedJobs,
      addWorker: (worker) => {
        const id = `new-${workers.length + 1}`;
        setWorkers((current) => [{ ...worker, id, sample: false }, ...current]);
        return id;
      },
      addJob: (job) => setJobs((current) => [{ ...job, id: `new-${current.length + 1}`, mine: true }, ...current]),
      toggleJobRequest: (jobId) =>
        setRequestedJobs((current) => {
          const next = new Set(current);
          if (!next.delete(jobId)) {
            next.add(jobId);
          }
          return next;
        }),
    }),
    [workers, jobs, requestedJobs],
  );

  return <MarketplaceContext value={value}>{children}</MarketplaceContext>;
}

export function useMarketplace(): Marketplace {
  const value = useContext(MarketplaceContext);
  if (!value) {
    throw new Error("useMarketplace must be used inside MarketplaceProvider");
  }
  return value;
}
