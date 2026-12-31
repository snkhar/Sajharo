import type { SupabaseClient } from "@supabase/supabase-js";
import {
  isBuiltInPhoto,
  jobColumns,
  slideColumns,
  slideReader,
  toJob,
  workerColumns,
  workerReader,
  type JobRow,
  type SlideRow,
  type WorkerRow,
} from "./supabase-rows";
import type { AdminStore, ReportReason } from "./types";

type ReportRow = { id: string; reason: ReportReason; note: string; created_at: string; workers: { id: string; name: string } };

const pageSize = 200;

export function createSupabaseAdmin(client: SupabaseClient): AdminStore {
  const toWorker = workerReader(client);
  const toSlide = slideReader(client);
  const slidePhotos = client.storage.from("slide-photos");

  async function slidePhotoPath(id: string): Promise<string | null> {
    const { data } = await client.from("slides").select("photo_path").eq("id", id).maybeSingle().throwOnError();
    return data?.photo_path ?? null;
  }

  // A leftover file does no harm, so a failed clean-up is ignored.
  async function dropSlidePhoto(path: string | null) {
    if (path && !isBuiltInPhoto(path)) {
      await slidePhotos.remove([path]);
    }
  }

  return {
    async isAdmin() {
      const { data } = await client.rpc("is_admin").throwOnError();
      return data === true;
    },

    async overview() {
      const { data } = await client.rpc("admin_overview").throwOnError();
      return data;
    },

    async slides() {
      const { data } = await client.from("slides").select(slideColumns).order("position").overrideTypes<SlideRow[], { merge: false }>().throwOnError();
      return data.map(toSlide);
    },

    async saveSlide({ id, photo, ...input }) {
      const row: Record<string, unknown> = {
        heading: input.heading,
        highlight: input.highlight,
        body: input.body,
        button_label: input.buttonLabel,
        button_href: input.buttonHref,
        visible: input.visible,
      };
      const oldPath = id && photo ? await slidePhotoPath(id) : null;
      if (photo) {
        row.photo_path = `${Date.now()}.jpg`;
        const { error } = await slidePhotos.upload(String(row.photo_path), photo, { contentType: "image/jpeg" });
        if (error) throw error;
      }
      if (id) {
        await client.from("slides").update(row).eq("id", id).throwOnError();
        await dropSlidePhoto(oldPath);
        return;
      }
      const { data: last } = await client.from("slides").select("position").order("position", { ascending: false }).limit(1).maybeSingle().throwOnError();
      await client.from("slides").insert({ ...row, position: (last?.position ?? -1) + 1 }).throwOnError();
    },

    async orderSlides(ids) {
      await Promise.all(ids.map((id, position) => client.from("slides").update({ position }).eq("id", id).throwOnError()));
    },

    async removeSlide(id) {
      const path = await slidePhotoPath(id);
      await client.from("slides").delete().eq("id", id).throwOnError();
      await dropSlidePhoto(path);
    },

    async workers({ search, view }) {
      let query = client.from("workers").select(`${workerColumns}, hidden`);
      if (search) query = query.ilike("name", `%${search.replace(/[\\%_]/g, "\\$&")}%`);
      if (view === "hidden") query = query.eq("hidden", true);
      if (view === "unchecked") query = query.eq("verified", false);
      const { data } = await query
        .order("created_at", { ascending: false })
        .limit(pageSize)
        .overrideTypes<(WorkerRow & { hidden: boolean })[], { merge: false }>()
        .throwOnError();
      return data.map((row) => ({ ...toWorker(row), hidden: row.hidden }));
    },

    async markWorker(id, { hidden, verified }) {
      await client.rpc("admin_set_worker", { worker: id, hidden, verified }).throwOnError();
    },

    async removeWorker(id) {
      const { data } = await client.from("workers").delete().eq("id", id).select("photo_path").maybeSingle().throwOnError();
      if (data?.photo_path) {
        await client.storage.from("worker-photos").remove([data.photo_path]);
      }
    },

    async jobs() {
      const { data } = await client
        .from("jobs")
        .select(`${jobColumns}, closed, hidden`)
        .order("created_at", { ascending: false })
        .limit(pageSize)
        .overrideTypes<(JobRow & { closed: boolean; hidden: boolean })[], { merge: false }>()
        .throwOnError();
      return data.map((row) => ({ ...toJob(row), closed: row.closed, hidden: row.hidden }));
    },

    async setJobHidden(id, hidden) {
      await client.rpc("admin_set_job_hidden", { job: id, hidden }).throwOnError();
    },

    async removeJob(id) {
      await client.from("jobs").delete().eq("id", id).throwOnError();
    },

    async reports() {
      const { data } = await client
        .from("worker_reports")
        .select("id, reason, note, created_at, workers(id, name)")
        .eq("resolved", false)
        .order("created_at", { ascending: false })
        .limit(pageSize)
        .overrideTypes<ReportRow[], { merge: false }>()
        .throwOnError();
      return data.map((row) => ({ id: row.id, reason: row.reason, note: row.note, createdAt: row.created_at, worker: row.workers }));
    },

    async resolveReport(id) {
      await client.from("worker_reports").update({ resolved: true }).eq("id", id).throwOnError();
    },

    async admins() {
      const { data } = await client.rpc("admin_list").throwOnError();
      return data;
    },

    async addAdmin(email) {
      const { data } = await client.rpc("admin_add", { email }).throwOnError();
      return data === true;
    },

    async removeAdmin(id) {
      await client.rpc("admin_remove", { person: id }).throwOnError();
    },
  };
}
