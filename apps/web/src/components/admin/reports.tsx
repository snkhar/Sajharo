"use client";

import Link from "next/link";
import { store } from "@/data/client";
import { reportReasons, type Report } from "@/data/types";
import { useChange } from "@/data/use-change";
import { useLoad } from "@/data/use-load";
import { LoadFailed, Loading } from "../load-state";

const dateLabel = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export function AdminReports() {
  const { data, failed, reload } = useLoad("reports", () => store.admin.reports());
  return (
    <>
      <h1>Reports</h1>
      <p className="muted">Call the worker first. If the report is right, hide the listing. Then mark the report as done.</p>
      {failed ? (
        <LoadFailed what="reports" retry={reload} />
      ) : !data ? (
        <Loading what="reports" />
      ) : data.length === 0 ? (
        <p className="empty">No reports to check.</p>
      ) : (
        <ul className="rows">
          {data.map((report) => (
            <ReportRow key={report.id} report={report} reload={reload} />
          ))}
        </ul>
      )}
    </>
  );
}

function ReportRow({ report, reload }: { report: Report; reload: () => void }) {
  const { busy, run, problem } = useChange(reload);
  async function hide() {
    await store.admin.markWorker(report.worker.id, { hidden: true, verified: false });
    await store.admin.resolveReport(report.id);
  }
  return (
    <li className="row">
      <div className="row-main">
        <h2>{reportReasons[report.reason]}</h2>
        <p>
          About <Link href={`/workers/${report.worker.id}`}>{report.worker.name}</Link>, {dateLabel.format(new Date(report.createdAt))}
        </p>
        {report.note ? <p className="muted">{report.note}</p> : null}
      </div>
      <div className="actions">
        <button type="button" className="button danger small" disabled={busy} onClick={() => run(hide)}>
          Hide the listing
        </button>
        <button type="button" className="button quiet small" disabled={busy} onClick={() => run(() => store.admin.resolveReport(report.id))}>
          Nothing wrong
        </button>
      </div>
      {problem}
    </li>
  );
}
