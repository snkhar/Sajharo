import type { Metadata } from "next";
import { AdminSlider } from "@/components/admin/slider";

export const metadata: Metadata = { title: "Photo slider" };

// AdminShell holds the page back until it knows who is signed in.
export const instant = false;

export default function Page() {
  return <AdminSlider />;
}
