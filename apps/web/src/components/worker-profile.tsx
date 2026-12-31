"use client";

import { ArrowLeft, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { samplePhone } from "@/content/samples";
import { findTrade } from "@/content/trades";
import { store } from "@/data/client";
import { useLoad } from "@/data/use-load";
import { rupees } from "@/lib/format";
import { LoadFailed, Loading } from "./load-state";
import { ReportWorker } from "./report-worker";
import { TradeIcon } from "./trade-icon";
import { CheckedBadge, Status, WorkerPhoto } from "./worker-card";

function PhoneNumber({ workerId }: { workerId: string }) {
  const [phone, setPhone] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  async function show() {
    setState("loading");
    try {
      const found = await store.getPhone(workerId);
      setPhone(found);
      setState(found ? "idle" : "failed");
    } catch (error) {
      console.error(error);
      setState("failed");
    }
  }

  if (phone) {
    return (
      <div className="phone" role="status">
        {phone === samplePhone ? <strong>{phone}</strong> : <a href={`tel:+977${phone}`}>{phone}</a>}
        <p>{phone === samplePhone ? "Sample number" : "Tap to call"}</p>
      </div>
    );
  }
  return (
    <>
      <button type="button" className="button" onClick={show} disabled={state === "loading"}>
        <Phone size={20} aria-hidden="true" />
        Show phone number
      </button>
      {state === "failed" ? (
        <p role="alert" className="error">
          Could not get the number. Try again.
        </p>
      ) : null}
    </>
  );
}

export function WorkerProfile() {
  const { id } = useParams<{ id: string }>();
  const { data: worker, failed, reload } = useLoad(id, () => store.getWorker(id));

  if (failed) {
    return <LoadFailed what="this listing" retry={reload} />;
  }
  if (worker === undefined) {
    return <Loading what="the listing" />;
  }
  if (worker === null) {
    return (
      <div className="empty">
        <h1>This worker is not listed</h1>
        <p>The listing may have been removed.</p>
        <Link href="/workers" className="button">
          Find workers
        </Link>
      </div>
    );
  }

  return (
    <>
      <Link href={`/workers?city=${worker.city}`} className="back">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to workers
      </Link>
      <div className="profile">
        <WorkerPhoto worker={worker} className="portrait" />
        <div className="profile-body">
          <p className="marks">
            <Status available={worker.available} />
            {worker.verified ? <CheckedBadge /> : null}
          </p>
          <h1>{worker.name}</h1>
          <p className="kind large">
            <TradeIcon trade={worker.trade} size={20} />
            {findTrade(worker.trade)?.name}
          </p>
          <p className="meta">
            <MapPin size={18} aria-hidden="true" />
            {worker.area}, {worker.city}
          </p>
          {worker.about ? <p>{worker.about}</p> : null}
          <dl className="facts">
            <div>
              <dt>a day</dt>
              <dd>{rupees(worker.dailyRate)}</dd>
            </div>
            <div>
              <dt>of work</dt>
              <dd>{worker.years ? `${worker.years} ${worker.years === 1 ? "year" : "years"}` : "Years not added"}</dd>
            </div>
          </dl>
          <PhoneNumber key={worker.id} workerId={worker.id} />
          <p className="muted">Agree on the price before work starts, and pay after the work is done.</p>
          <ReportWorker key={`report-${worker.id}`} workerId={worker.id} />
        </div>
      </div>
    </>
  );
}
