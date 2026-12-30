/* eslint-disable @next/next/no-img-element -- photos are already small, and new ones are blob: URLs that next/image cannot load */
import type { FigureId } from "@/content/trades";
import type { Worker } from "@/data/types";

type FigureProps = {
  figure: FigureId;
  /** Which part of the 200 x 360 drawing to show. */
  viewBox?: string;
  className?: string;
};

export function Figure({ figure, viewBox = "0 0 200 360", className }: FigureProps) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className}>
      <use href={`/workers.svg#${figure}`} width="200" height="360" />
    </svg>
  );
}

/** The worker's own photo, or a drawing of their trade when they have not added one. */
export function Avatar({ worker }: { worker: Pick<Worker, "figure" | "photoUrl" | "name"> }) {
  return (
    <span className="avatar">
      {worker.photoUrl ? <img src={worker.photoUrl} alt={worker.name} /> : <Figure figure={worker.figure} viewBox="42 8 116 116" />}
    </span>
  );
}

const crew: { figure: FigureId; x: number; y: number; scale: number }[] = [
  { figure: "w4", x: -14, y: 62, scale: 1 },
  { figure: "w5", x: 362, y: 66, scale: 0.98 },
  { figure: "w3", x: 118, y: 48, scale: 1.04 },
  { figure: "w1", x: 238, y: 44, scale: 1.05 },
];

export function CrewScene() {
  return (
    <svg viewBox="0 0 560 430" role="img" aria-label="A painter, a mason, a plumber and a cleaner with their tools" className="crew">
      <rect width="560" height="430" fill="#22c55e" />
      <path d="M0 214L70 142l42 38 74-96 60 74 48-46 66 82 52-62 62 74 46-50 40 44v216H0z" fill="#169c49" />
      <rect y="292" width="560" height="106" fill="#0f2a3f" />
      <path d="M0 292h560v7H0z" fill="#07111f" />
      <rect y="398" width="560" height="32" fill="#8fa0b2" />
      {crew.map((person) => (
        <use
          key={person.figure}
          href={`/workers.svg#${person.figure}`}
          x={person.x}
          y={person.y}
          width={200 * person.scale}
          height={360 * person.scale}
        />
      ))}
    </svg>
  );
}
