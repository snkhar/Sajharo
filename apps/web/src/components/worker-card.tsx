/* eslint-disable @next/next/no-img-element -- photos are already small, and new ones are blob: URLs that next/image cannot load */
import { BriefcaseBusiness, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { findTrade } from "@/content/trades";
import type { Worker } from "@/data/types";
import { rupees } from "@/lib/format";
import { TradeIcon } from "./trade-icon";

function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return picked.map((word) => Array.from(word)[0] ?? "").join("").toUpperCase();
}

type PhotoOf = Pick<Worker, "name" | "photoUrl">;

/** The worker's own photo, or their initials when they have not added one. */
export function WorkerPhoto({ worker, className }: { worker: PhotoOf; className: string }) {
  return (
    <span className={`photo ${className}`}>
      {worker.photoUrl ? <img src={worker.photoUrl} alt={worker.name} /> : <span aria-hidden="true">{initials(worker.name)}</span>}
    </span>
  );
}

export function Status({ available }: { available: boolean }) {
  return <span className={available ? "status free" : "status"}>{available ? "Free for work" : "Busy now"}</span>;
}

type CardProps = {
  worker: Omit<Worker, "id" | "about">;
  /** Left out in the form's preview, where there is no page to open yet. */
  href?: string;
};

export function WorkerCard({ worker, href }: CardProps) {
  return (
    <article className="card worker">
      <div className="worker-top">
        <WorkerPhoto worker={worker} className="cover" />
        <Status available={worker.available} />
      </div>
      <div className="worker-body">
        <p className="kind">
          <TradeIcon trade={worker.trade} size={16} />
          {findTrade(worker.trade)?.name}
        </p>
        <h3>{href ? <Link href={href}>{worker.name}</Link> : worker.name}</h3>
        <p className="meta">
          <MapPin size={16} aria-hidden="true" />
          {[worker.area, worker.city].filter(Boolean).join(", ")}
        </p>
        <p className="meta">
          <BriefcaseBusiness size={16} aria-hidden="true" />
          {worker.years ? `${worker.years} ${worker.years === 1 ? "year" : "years"} of work` : "New on Sajharo"}
        </p>
        <div className="worker-end">
          <p>
            <strong className="rate">{worker.dailyRate ? rupees(worker.dailyRate) : "Your rate"}</strong> a day
          </p>
          {href ? (
            <Link href={href} className="button small" aria-label={`See and call ${worker.name}`}>
              <Phone size={16} aria-hidden="true" />
              Call
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
