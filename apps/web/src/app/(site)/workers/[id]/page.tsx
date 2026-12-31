import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkerProfile } from "@/components/worker-profile";
import { sampleWorkers } from "@/content/samples";
import { isPreview } from "@/data/client";

export const metadata: Metadata = { title: "Worker" };

export function generateStaticParams() {
  // Cache Components needs at least one path at build time. Real listings open on request.
  return isPreview ? sampleWorkers.map(({ id }) => ({ id })) : [{ id: "listing" }];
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
