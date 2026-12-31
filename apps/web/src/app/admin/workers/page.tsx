import type { Metadata } from "next";
import { AdminWorkers } from "@/components/admin/workers";

export const metadata: Metadata = { title: "Workers" };

export default function Page() {
  return <AdminWorkers />;
}
