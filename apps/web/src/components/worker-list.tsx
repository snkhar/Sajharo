"use client";

import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { cities, findTrade, isCity, trades, type City } from "@/content/trades";
import type { Worker } from "@/content/samples";
import { rupees } from "@/lib/format";
import { Avatar } from "./figure";
import { useMarketplace } from "./marketplace";

const defaultCity: City = "Kathmandu";

export function TradeOptions({ any = false }: { any?: boolean }) {
  return (
    <>
      {any ? <option value="">Any work</option> : null}
      {trades.map((trade) => (
        <option key={trade.id} value={trade.id}>
          {trade.name}
        </option>
      ))}
    </>
  );
}

export function CityOptions() {
  return cities.map((city) => (
    <option key={city} value={city}>
      {city}
    </option>
  ));
}

export function HeroSearch() {
  return (
    <Form action="/workers" className="search">
      <select name="trade" aria-label="Type of work" defaultValue="">
        <TradeOptions any />
      </select>
      <select name="city" aria-label="City" defaultValue={defaultCity}>
        <CityOptions />
      </select>
      <button type="submit" className="button">
        Find workers
      </button>
    </Form>
  );
}

function Status({ worker }: { worker: Worker }) {
  return <span className={worker.freeToday ? "free" : "busy"}>{worker.freeToday ? "Free today" : "Busy today"}</span>;
}

export function FreeToday() {
  const { workers } = useMarketplace();
  const free = workers.filter((worker) => worker.freeToday && worker.city === defaultCity).slice(0, 4);
  return (
    <ul className="cards">
      {free.map((worker) => (
        <li key={worker.id} className="card">
          <div className="person">
            <Avatar worker={worker} />
            <div>
              <h3>
                <Link href={`/workers/${worker.id}`}>{worker.name}</Link>
              </h3>
              <p>{findTrade(worker.trade)?.name}</p>
              <p>
                {worker.area}, {worker.city}
              </p>
            </div>
          </div>
          <div className="split">
            <span>
              <strong className="rate">{rupees(worker.dailyRate)}</strong> per day
            </span>
            <Status worker={worker} />
          </div>
          <Link href={`/workers/${worker.id}`} className="button" aria-label={`See and call ${worker.name}`}>
            See and call
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function WorkerSearch() {
  const params = useSearchParams();
  const { workers } = useMarketplace();
  const [freeOnly, setFreeOnly] = useState(false);
  const trade = findTrade(params.get("trade"));
  const cityParam = params.get("city");
  const city = isCity(cityParam) ? cityParam : defaultCity;
  const found = workers.filter(
    (worker) => worker.city === city && (!trade || worker.trade === trade.id) && (!freeOnly || worker.freeToday),
  );

  function show(next: { trade?: string; city?: string }) {
    const query = new URLSearchParams({ city: next.city ?? city });
    const nextTrade = next.trade ?? trade?.id ?? "";
    if (nextTrade) {
      query.set("trade", nextTrade);
    }
    window.history.replaceState(null, "", `/workers?${query}`);
  }

  return (
    <>
      <h1>
        {trade ? trade.plural : "Workers"} in {city}
      </h1>
      <div className="filters">
        <label className="field">
          Work
          <select value={trade?.id ?? ""} onChange={(event) => show({ trade: event.target.value })}>
            <TradeOptions any />
          </select>
        </label>
        <label className="field">
          City
          <select value={city} onChange={(event) => show({ city: event.target.value })}>
            <CityOptions />
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={freeOnly} onChange={(event) => setFreeOnly(event.target.checked)} />
          Free today only
        </label>
      </div>
      {found.length > 0 ? (
        <ul className="rows">
          {found.map((worker) => (
            <li key={worker.id} className="row">
              <Avatar worker={worker} />
              <div className="row-main">
                <h2>
                  <Link href={`/workers/${worker.id}`}>{worker.name}</Link>
                </h2>
                <p>
                  {findTrade(worker.trade)?.name}, {worker.area}
                </p>
              </div>
              <div className="row-side">
                <p>{worker.years ? `${worker.years} years of experience` : "New on Sajharo"}</p>
                <Status worker={worker} />
              </div>
              <p className="row-rate">
                <strong className="rate">{rupees(worker.dailyRate)}</strong> per day
              </p>
              <Link href={`/workers/${worker.id}`} className="button" aria-label={`See and call ${worker.name}`}>
                See and call
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <p>Nobody is listed for this yet. Post the job and let workers come to you.</p>
          <Link href="/post-a-job" className="button">
            Post a job
          </Link>
        </div>
      )}
    </>
  );
}
