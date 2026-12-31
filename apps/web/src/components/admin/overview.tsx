"use client";

import Link from "next/link";
import { store } from "@/data/client";
import type { Overview as Counts } from "@/data/types";
import { useLoad } from "@/data/use-load";
import { LoadFailed, Loading } from "../load-state";

const cards: { key: keyof Counts; label: string; href?: "/admin/workers" | "/admin/jobs" | "/admin/reports" }[] = [
  { key: "openReports", label: "Reports to check", href: "/admin/reports" },
  { key: "workers", label: "Workers listed", href: "/admin/workers" },
  { key: "newWorkers", label: "New workers in 7 days", href: "/admin/workers" },
  { key: "freeWorkers", label: "Free for work now" },
  { key: "hiddenWorkers", label: "Hidden listings", href: "/admin/workers" },
  { key: "openJobs", label: "Open jobs", href: "/admin/jobs" },
  { key: "jobRequests", label: "Times workers asked for a job" },
  { key: "accounts", label: "Accounts" },
];

export function Overview() {
  const { data, failed, reload } = useLoad("overview", () => store.admin.overview());
  return (
    <>
      <h1>Overview</h1>
      {failed ? (
        <LoadFailed what="the numbers" retry={reload} />
      ) : !data ? (
        <Loading what="the numbers" />
      ) : (
        <ul className="stats">
          {cards.map(({ key, label, href }) => {
            const content = (
              <>
                <strong>{data[key].toLocaleString("en-IN")}</strong>
                {label}
              </>
            );
            return (
              <li key={key} className={key === "openReports" && data[key] > 0 ? "urgent" : undefined}>
                {href ? <Link href={href}>{content}</Link> : <div>{content}</div>}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
