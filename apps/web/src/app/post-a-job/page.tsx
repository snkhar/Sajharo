import type { Metadata } from "next";
import { JobForm } from "@/components/job-form";

export const metadata: Metadata = {
  title: "Post a job",
  description: "Say how many people you need and when. You talk to the workers and choose who comes.",
};

export default function PostJobPage() {
  return (
    <section className="dark tall">
      <div className="wrap page">
        <JobForm />
      </div>
    </section>
  );
}
