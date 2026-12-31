import type { SupabaseClient } from "@supabase/supabase-js";
import type { City, TradeId } from "@/content/trades";
import type { Job, Slide, Worker } from "./types";

export type WorkerRow = {
  id: string;
  name: string;
  trade: TradeId;
  city: City;
  area: string;
  years: number | null;
  daily_rate: number;
  available: boolean;
  about: string;
  verified: boolean;
  photo_path: string | null;
};

export type JobRow = {
  id: string;
  title: string;
  people: number;
  city: City;
  area: string;
  work_date: string;
  start_time: string | null;
  daily_pay: number;
};

export type SlideRow = {
  id: string;
  photo_path: string;
  heading: string;
  highlight: string;
  body: string;
  button_label: string;
  button_href: Slide["buttonHref"];
  visible: boolean;
};

export const workerColumns = "id, name, trade, city, area, years, daily_rate, available, about, verified, photo_path";
export const jobColumns = "id, title, people, city, area, work_date, start_time, daily_pay";
export const slideColumns = "id, photo_path, heading, highlight, body, button_label, button_href, visible";

export function workerReader(client: SupabaseClient) {
  const photos = client.storage.from("worker-photos");
  return (row: WorkerRow): Worker => ({
    id: row.id,
    name: row.name,
    trade: row.trade,
    city: row.city,
    area: row.area,
    years: row.years,
    dailyRate: row.daily_rate,
    available: row.available,
    about: row.about,
    verified: row.verified,
    photoUrl: row.photo_path ? photos.getPublicUrl(row.photo_path).data.publicUrl : null,
  });
}

/** A path with a leading slash is a photo that ships with the website. */
export function isBuiltInPhoto(path: string): boolean {
  return path.startsWith("/");
}

export function slideReader(client: SupabaseClient) {
  const photos = client.storage.from("slide-photos");
  return (row: SlideRow): Slide => ({
    id: row.id,
    photoUrl: isBuiltInPhoto(row.photo_path) ? row.photo_path : photos.getPublicUrl(row.photo_path).data.publicUrl,
    heading: row.heading,
    highlight: row.highlight,
    body: row.body,
    buttonLabel: row.button_label,
    buttonHref: row.button_href,
    visible: row.visible,
  });
}

export function toJob(row: JobRow): Job {
  return {
    id: row.id,
    title: row.title,
    people: row.people,
    city: row.city,
    area: row.area,
    date: row.work_date,
    time: row.start_time,
    dailyPay: row.daily_pay,
  };
}
