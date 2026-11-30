import type { Metadata } from "next";
import { activeDesign } from "@kaamsathi/shared";
import { DailyWagePage } from "@/components/home/daily-wage-page";
import { homeContent } from "@/content/home";
import { labourContent } from "@/content/labour";

export const metadata: Metadata = {
  title: "Daily wage labour",
  description: "Request a platform-assigned daily-wage crew. KaamSathi arranges the workers.",
};

export default function DailyWageRoute() {
  return <DailyWagePage config={activeDesign} content={homeContent} labour={labourContent} />;
}
