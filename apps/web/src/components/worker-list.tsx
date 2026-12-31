"use client";

import { MapPin, Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { cities, findTrade, isCity, trades, type City } from "@/content/trades";
import { store } from "@/data/client";
import { useLoad } from "@/data/use-load";
import { LoadFailed, Loading } from "./load-state";
import { WorkerCard } from "./worker-card";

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
      <label>
        <Search size={20} aria-hidden="true" />
        <select name="trade" aria-label="Type of work" defaultValue="">
          <TradeOptions any />
        </select>
      </label>
      <label>
        <MapPin size={20} aria-hidden="true" />
        <select name="city" aria-label="City" defaultValue={defaultCity}>
          <CityOptions />
        </select>
      </label>
      <button type="submit" className="button">
        Find workers
      </button>
    </Form>
  );
}

export function FreeWorkers() {
  const { data: free, failed, reload } = useLoad("free", () => store.listWorkers({ city: defaultCity, availableOnly: true, limit: 4 }));
  if (failed) {
    return <LoadFailed what="workers" retry={reload} />;
  }
  if (!free) {
    return <Loading what="workers" />;
  }
  if (free.length === 0) {
    return (
      <div className="empty">
        <p>Nobody has listed themselves in {defaultCity} yet. Be the first.</p>
        <Link href="/list-yourself" className="button">
          List yourself free
        </Link>
      </div>
    );
  }
  return (
    <ul className="cards four">
      {free.map((worker) => (
        <li key={worker.id}>
          <WorkerCard worker={worker} href={`/workers/${worker.id}`} />
        </li>
      ))}
    </ul>
  );
}

export function WorkerSearch() {
  const params = useSearchParams();
  const [freeOnly, setFreeOnly] = useState(false);
  const trade = findTrade(params.get("trade"));
  const cityParam = params.get("city");
  const city = isCity(cityParam) ? cityParam : defaultCity;
  const {
    data: found,
    failed,
    reload,
  } = useLoad([city, trade?.id, freeOnly].join(), () => store.listWorkers({ city, trade: trade?.id, availableOnly: freeOnly }));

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
          Free for work only
        </label>
      </div>
      {failed ? (
        <LoadFailed what="workers" retry={reload} />
      ) : !found ? (
        <Loading what="workers" />
      ) : found.length > 0 ? (
        <ul className="cards">
          {found.map((worker) => (
            <li key={worker.id}>
              <WorkerCard worker={worker} href={`/workers/${worker.id}`} />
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
