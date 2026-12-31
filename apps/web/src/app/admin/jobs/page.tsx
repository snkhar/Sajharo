import type { Metadata } from "next";
import { AdminJobs } from "@/components/admin/jobs";

export const metadata: Metadata = { title: "Jobs" };

// AdminShell holds the page back until it knows who is signed in.
export const instant = false;

export default function Page() {
  return <AdminJobs />;
}
