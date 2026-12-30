"use client";
/* eslint-disable @next/next/no-img-element -- photos are local previews (blob: URLs) that next/image cannot optimise */

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { findTrade } from "@/content/trades";
import { rupees } from "@/lib/format";
import { Figure } from "./figure";
import { useMarketplace } from "./marketplace";

export function WorkerProfile() {
  const { id } = useParams<{ id: string }>();
  const { workers } = useMarketplace();
  const [numberShown, setNumberShown] = useState(false);
  const worker = workers.find((item) => item.id === id);

  if (!worker) {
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
              <dd className={worker.freeToday ? "free" : "busy"}>{worker.freeToday ? "Free today" : "Busy today"}</dd>
            </div>
          </dl>
          {numberShown ? (
            <div className="phone" role="status">
              {worker.sample ? <strong>{worker.phone}</strong> : <a href={`tel:+977${worker.phone}`}>{worker.phone}</a>}
              {worker.sample ? <p>Sample number</p> : <p>Tap to call</p>}
            </div>
          ) : (
            <button type="button" className="button" onClick={() => setNumberShown(true)}>
              Show phone number
            </button>
          )}
          <p className="muted">Agree on the price before work starts, and pay after the work is done.</p>
        </div>
      </div>
    </>
  );
}
