import type { Metadata } from "next";
import { AdminReports } from "@/components/admin/reports";

export const metadata: Metadata = { title: "Reports" };

// AdminShell holds the page back until it knows who is signed in.
export const instant = false;

export default function Page() {
  return <AdminReports />;
}
