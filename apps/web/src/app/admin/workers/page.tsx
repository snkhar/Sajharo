import type { Metadata } from "next";
import { AdminWorkers } from "@/components/admin/workers";

export const metadata: Metadata = { title: "Workers" };

// AdminShell holds the page back until it knows who is signed in.
export const instant = false;

export default function Page() {
  return <AdminWorkers />;
}
