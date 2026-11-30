import type { WorkJob } from "@kaamsathi/types";
import type { Copy } from "../i18n";
import { fill } from "../i18n";
import { isDemoJobId, isSkillId } from "./demo";

export function stamp(iso: string) {
  return iso.slice(0, 16).replace("T", " ");
}

export function money(template: string, amount: number) {
  const grouped = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fill(template, { amount: grouped });
}

export function jobTitle(copy: Copy, id: string) {
  return isDemoJobId(id) ? copy.worker.jobsCopy[id].title : id;
}

export function jobWhen(copy: Copy, id: string) {
  return isDemoJobId(id) ? copy.worker.jobsCopy[id].when : "";
}

export function statusText(copy: Copy, job: WorkJob) {
  if (job.status === "cancelled" && job.closure === "rejected") return copy.worker.status.rejected;
  return copy.worker.status[job.status];
}

export function cityName(copy: Copy, city: string) {
  if (city === "kathmandu" || city === "lalitpur" || city === "bhaktapur" || city === "pokhara") {
    return copy.locations[city];
  }
  return city;
}

export function skillName(copy: Copy, id: string) {
  return isSkillId(id) ? copy.worker.skills[id] : id;
}
