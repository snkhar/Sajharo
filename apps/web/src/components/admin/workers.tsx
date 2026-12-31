"use client";

import { BadgeCheck, Search } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { findTrade } from "@/content/trades";
import { store } from "@/data/client";
import type { AdminWorker, WorkerView } from "@/data/types";
import { useChange } from "@/data/use-change";
import { useLoad } from "@/data/use-load";
import { rupees } from "@/lib/format";
import { LoadFailed, Loading } from "../load-state";
import { WorkerPhoto } from "../worker-card";
import { ConfirmButton } from "./confirm-button";

const views: { id: WorkerView; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unchecked", label: "Not checked" },
  { id: "hidden", label: "Hidden" },
];

export function AdminWorkers() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<WorkerView>("all");
  const text = useDeferredValue(search.trim());
  const { data, failed, reload } = useLoad(`${view}:${text}`, () => store.admin.workers({ search: text, view }));
  return (
    <>
      <h1>Workers</h1>
      <p className="muted">Mark a worker as checked only after you call the number and speak to them. Customers see the badge.</p>
      <div className="filters">
        <label className="field">
          Name
          <span className="with-icon">
            <Search size={18} aria-hidden="true" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name" />
          </span>
        </label>
        <div role="group" aria-label="Show" className="choices">
          {views.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {failed ? (
        <LoadFailed what="workers" retry={reload} />
      ) : !data ? (
        <Loading what="workers" />
      ) : data.length === 0 ? (
        <p className="empty">No workers here.</p>
      ) : (
        <ul className="rows">
          {data.map((worker) => (
            <WorkerRow key={worker.id} worker={worker} reload={reload} />
          ))}
        </ul>
      )}
    </>
  );
}

function WorkerRow({ worker, reload }: { worker: AdminWorker; reload: () => void }) {
  const { busy, run, problem } = useChange(reload);
  const { id, hidden, verified } = worker;
  return (
    <li className="row">
      <WorkerPhoto worker={worker} className="avatar" />
      <div className="row-main">
        <h2>
          <Link href={`/workers/${id}`}>{worker.name}</Link>
        </h2>
        <p className="muted">
          {findTrade(worker.trade)?.name}, {worker.area}, {worker.city}, {rupees(worker.dailyRate)} a day
        </p>
        <p className="marks">
          {verified ? (
            <span className="tag">
              <BadgeCheck size={16} aria-hidden="true" />
              Checked
            </span>
          ) : null}
          {hidden ? <span className="status">Hidden from the website</span> : null}
        </p>
      </div>
      <div className="actions">
        <button type="button" className="button quiet small" disabled={busy} onClick={() => run(() => store.admin.markWorker(id, { hidden, verified: !verified }))}>
          {verified ? "Take off badge" : "Mark as checked"}
        </button>
        <button type="button" className="button quiet small" disabled={busy} onClick={() => run(() => store.admin.markWorker(id, { hidden: !hidden, verified }))}>
          {hidden ? "Show again" : "Hide"}
        </button>
        <ConfirmButton disabled={busy} onConfirm={() => run(() => store.admin.removeWorker(id))} />
      </div>
      {problem}
    </li>
  );
}
