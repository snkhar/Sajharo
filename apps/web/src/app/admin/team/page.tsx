import type { Metadata } from "next";
import { AdminTeam } from "@/components/admin/team";

export const metadata: Metadata = { title: "Admins" };

// AdminShell holds the page back until it knows who is signed in.
export const instant = false;

export default function Page() {
  return <AdminTeam />;
}
