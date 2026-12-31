import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkerSearch } from "@/components/worker-list";

export const metadata: Metadata = {
  title: "Find workers",
  description: "Search plumbers, electricians, masons, painters, cleaners and helpers by city, and call them directly.",
};

export default function WorkersPage() {
  return (
    <section className="tint tall">
      <div className="wrap page">
        <Suspense fallback={<h1>Find workers</h1>}>
          <WorkerSearch />
        </Suspense>
      </div>
    </section>
  );
}
