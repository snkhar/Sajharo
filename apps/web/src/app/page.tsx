import { activeDesign } from "@kaamsathi/shared";
import { HomePage } from "@/components/home/home-page";
import { homeContent } from "@/content/home";

export default function Home() {
  return <HomePage config={activeDesign} content={homeContent} />;
}
