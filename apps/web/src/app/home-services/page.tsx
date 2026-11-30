import type { Metadata } from "next";
import { activeDesign } from "@kaamsathi/shared";
import { HomeServicesPage } from "@/components/home/home-services-page";
import { homeContent } from "@/content/home";

export const metadata: Metadata = {
  title: "Home services",
  description: "Browse home-service categories and preview specialist professionals.",
};

export default function HomeServicesRoute() {
  return <HomeServicesPage config={activeDesign} content={homeContent} />;
}
