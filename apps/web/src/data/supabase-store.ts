import type { SupabaseClient } from "@supabase/supabase-js";
import { findTrade, type City, type TradeId } from "@/content/trades";
import { nepalDay } from "@/lib/format";
import type { Job, Store, Worker } from "./types";

type WorkerRow = {
  id: string;
  name: string;
  trade: TradeId;
  city: City;
  area: string;
  years: number | null;
  daily_rate: number;
  available: boolean;
  about: string;
  photo_path: string | null;
};

type JobRow = {
  id: string;
  title: string;
  people: number;
  city: City;
  area: string;
  work_date: string;
  start_time: string | null;
  daily_pay: number;
};

const workerColumns = "id, name, trade, city, area, years, daily_rate, available, about, photo_path";
const jobColumns = "id, title, people, city, area, work_date, start_time, daily_pay";
const photoBucket = "worker-photos";
const uuid = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
/** Postgres code for a row that already exists. */
const duplicate = "23505";
const pageSize = 100;

export function createSupabaseStore(client: SupabaseClient): Store {
  const photos = client.storage.from(photoBucket);

  function toWorker(row: WorkerRow): Worker {
    return {
      id: row.id,
      name: row.name,
      trade: row.trade,
      city: row.city,
      area: row.area,
      years: row.years,
      dailyRate: row.daily_rate,
      available: row.available,
      about: row.about,
      figure: findTrade(row.trade)?.figure ?? "w1",
      photoUrl: row.photo_path ? photos.getPublicUrl(row.photo_path).data.publicUrl : null,
    };
  }

  function toJob(row: JobRow): Job {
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

  async function phoneOf(workerId: string): Promise<string | null> {
    const { data } = await client.rpc("worker_phone", { worker: workerId }).throwOnError();
    return data;
  }

  async function photoPathOf(userId: string): Promise<string | null> {
    const { data } = await client.from("workers").select("photo_path").eq("owner_id", userId).maybeSingle().throwOnError();
    return data?.photo_path ?? null;
  }

  return {
    async listWorkers({ city, trade, availableOnly, limit = pageSize }) {
      let query = client.from("workers").select(workerColumns).eq("city", city);
      if (trade) query = query.eq("trade", trade);
      if (availableOnly) query = query.eq("available", true);
      const { data } = await query
        .order("available", { ascending: false })
        .order("updated_at", { ascending: false })
        .limit(limit)
        .overrideTypes<WorkerRow[], { merge: false }>()
        .throwOnError();
      return data.map(toWorker);
    },

    async getWorker(id) {
      if (!uuid.test(id)) {
        return null;
      }
      const { data } = await client.from("workers").select(workerColumns).eq("id", id).maybeSingle<WorkerRow>().throwOnError();
      return data && toWorker(data);
    },

    getPhone: phoneOf,

    async jobBoard(user) {
      const open = client
        .from("jobs")
        .select(jobColumns)
        .eq("closed", false)
        .gte("work_date", nepalDay())
        .order("work_date")
        .order("created_at", { ascending: false })
        .limit(pageSize)
        .overrideTypes<JobRow[], { merge: false }>()
        .throwOnError();
      if (!user) {
        const { data } = await open;
        return { jobs: data.map(toJob), mine: new Set(), requested: new Set() };
      }
      const [jobs, mine, requests] = await Promise.all([
        open,
        client.from("jobs").select("id").eq("owner_id", user.id).throwOnError(),
        client.from("job_requests").select("job_id, workers!inner(owner_id)").eq("workers.owner_id", user.id).throwOnError(),
      ]);
      return {
        jobs: jobs.data.map(toJob),
        mine: new Set(mine.data.map((row) => row.id as string)),
        requested: new Set(requests.data.map((row) => row.job_id as string)),
      };
    },

    async myListing(user) {
      const { data } = await client.from("workers").select(workerColumns).eq("owner_id", user.id).maybeSingle<WorkerRow>().throwOnError();
      return data && { ...toWorker(data), phone: (await phoneOf(data.id)) ?? "" };
    },

    async saveListing(user, input) {
      const oldPath = await photoPathOf(user.id);
      let path = input.photo === undefined ? oldPath : null;
      if (input.photo) {
        path = `${user.id}/${Date.now()}.jpg`;
        const { error } = await photos.upload(path, input.photo, { contentType: "image/jpeg" });
        if (error) throw error;
      }
      const { data, error } = await client.rpc("save_listing", {
        name: input.name,
        phone: input.phone,
        trade: input.trade,
        city: input.city,
        area: input.area,
        years: input.years,
        daily_rate: input.dailyRate,
        about: input.about,
        photo_path: path,
      });
      // Keep only the photo the listing uses. A leftover file does no harm, so failures here are ignored.
      const unused = error ? path : oldPath;
      if (unused && unused !== (error ? oldPath : path)) {
        await photos.remove([unused]);
      }
      if (error) throw error;
      return data as string;
    },

    async setAvailable(id, available) {
      await client.from("workers").update({ available }).eq("id", id).throwOnError();
    },

    async removeListing(user, id) {
      const path = await photoPathOf(user.id);
      await client.from("workers").delete().eq("id", id).throwOnError();
      if (path) {
        await photos.remove([path]);
      }
    },

    async postJob(input) {
      await client
        .from("jobs")
        .insert({
          title: input.title,
          people: input.people,
          city: input.city,
          area: input.area,
          work_date: input.date,
          start_time: input.time,
          daily_pay: input.dailyPay,
        })
        .throwOnError();
    },

    async closeJob(id) {
      await client.from("jobs").update({ closed: true }).eq("id", id).throwOnError();
    },

    async myJobs(user) {
      const { data } = await client
        .from("jobs")
        .select(`${jobColumns}, closed, job_requests(workers(${workerColumns}))`)
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false })
        .limit(pageSize)
        .overrideTypes<(JobRow & { closed: boolean; job_requests: { workers: WorkerRow }[] })[], { merge: false }>()
        .throwOnError();
      return data.map((row) => ({ ...toJob(row), closed: row.closed, interested: row.job_requests.map((item) => toWorker(item.workers)) }));
    },

    async requestJob(jobId, workerId) {
      const { error } = await client.from("job_requests").insert({ job_id: jobId, worker_id: workerId });
      if (error && error.code !== duplicate) throw error;
    },

    async withdrawRequest(jobId, workerId) {
      await client.from("job_requests").delete().eq("job_id", jobId).eq("worker_id", workerId).throwOnError();
    },
  };
}
