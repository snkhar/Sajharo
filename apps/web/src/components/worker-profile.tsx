"use client";
/* eslint-disable @next/next/no-img-element -- photos are already small, and new ones are blob: URLs that next/image cannot load */

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { samplePhone } from "@/content/samples";
import { findTrade } from "@/content/trades";
import { store } from "@/data/client";
import { useLoad } from "@/data/use-load";
import { rupees } from "@/lib/format";
import { Figure } from "./figure";
import { LoadFailed, Loading } from "./load-state";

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
        Back to workers
      </Link>
      <div className="profile">
        <div className="portrait">
          {worker.photoUrl ? <img src={worker.photoUrl} alt={worker.name} /> : <Figure figure={worker.figure} />}
        </div>
        <div className="profile-body">
          <h1>{worker.name}</h1>
          <p className="lead">
            {findTrade(worker.trade)?.name}, {worker.area}, {worker.city}
          </p>
          {worker.about ? <p>{worker.about}</p> : null}
          <dl className="facts">
            <div>
              <dt>per day</dt>
              <dd>{rupees(worker.dailyRate)}</dd>
            </div>
            <div>
              <dt>experience</dt>
              <dd>{worker.years ? `${worker.years} years` : "Not added"}</dd>
            </div>
            <div>
              <dt>status</dt>
              <dd className={worker.available ? "free" : "busy"}>{worker.available ? "Free for work" : "Busy now"}</dd>
            </div>
          </dl>
          <PhoneNumber key={worker.id} workerId={worker.id} />
          <p className="muted">Agree on the price before work starts, and pay after the work is done.</p>
        </div>
      </div>
    </>
  );
}
