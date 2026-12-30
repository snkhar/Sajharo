import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkerProfile } from "@/components/worker-profile";
import { sampleWorkers } from "@/content/samples";

export const metadata: Metadata = { title: "Worker" };

export function generateStaticParams() {
  return sampleWorkers.map(({ id }) => ({ id }));
}

export default function WorkerPage() {
  return (
    <section className="tall">
      <div className="wrap page">
        <Suspense fallback={<p>Opening the listing</p>}>
          <WorkerProfile />
        </Suspense>
      </div>
    </section>
  );
}
