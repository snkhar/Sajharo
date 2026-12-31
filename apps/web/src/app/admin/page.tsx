import type { Metadata } from "next";
import { Overview } from "@/components/admin/overview";

export const metadata: Metadata = { title: "Overview" };

// AdminShell holds the page back until it knows who is signed in.
export const instant = false;

export default function Page() {
  return <Overview />;
}
