import type { Metadata } from "next";
import Link from "next/link";
import { JobList } from "@/components/job-list";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Daily work near you. Choose a job and tell the customer you want it.",
};

export default function JobsPage() {
  return (
    <section className="tint tall">
      <div className="wrap page">
        <div className="heading">
          <div>
            <h1>Jobs looking for people</h1>
            <p className="muted">List yourself once, then ask for any job. The customer picks and calls.</p>
          </div>
          <Link href="/post-a-job" className="button">
            Post a job
          </Link>
        </div>
        <JobList />
      </div>
    </section>
  );
}
