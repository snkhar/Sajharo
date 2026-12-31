"use client";

import { Flag } from "lucide-react";
import { useState, type FormEvent } from "react";
import { store } from "@/data/client";
import { reportReasons, type ReportReason } from "@/data/types";
import { useChange } from "@/data/use-change";
import { Field } from "./field";

export function ReportWorker({ workerId }: { workerId: string }) {
  const [step, setStep] = useState<"closed" | "open" | "sent">("closed");
  const [reason, setReason] = useState<ReportReason>("fake");
  const [note, setNote] = useState("");
  const { busy, run, problem } = useChange(() => setStep("sent"));

  if (step === "sent") {
    return <p role="status">Thank you. We will check this listing.</p>;
  }
  if (step === "closed") {
    return (
      <button type="button" className="text-button" onClick={() => setStep("open")}>
        <Flag size={16} aria-hidden="true" />
        Report this listing
      </button>
    );
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    run(() => store.reportWorker(workerId, reason, note.trim()));
  }
  return (
    <form className="report" onSubmit={submit}>
      <Field id="report-reason" label="What is wrong?" wide>
        <select value={reason} onChange={(event) => setReason(event.target.value as ReportReason)}>
          {Object.entries(reportReasons).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </Field>
      <Field id="report-note" label="Tell us more (optional)" wide>
        <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} maxLength={300} />
      </Field>
      <div className="actions">
        <button type="submit" className="button small" disabled={busy}>
          Send report
        </button>
        <button type="button" className="button quiet small" onClick={() => setStep("closed")}>
          Cancel
        </button>
      </div>
      {problem}
    </form>
  );
}
