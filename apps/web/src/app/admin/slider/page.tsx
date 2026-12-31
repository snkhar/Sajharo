import type { Metadata } from "next";
import { AdminSlider } from "@/components/admin/slider";

export const metadata: Metadata = { title: "Photo slider" };

export default function Page() {
  return <AdminSlider />;
}
