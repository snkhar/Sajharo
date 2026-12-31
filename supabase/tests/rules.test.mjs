// Checks who can read and change what. Run against a local Supabase only:
//   npx supabase start
//   SUPABASE_URL=... SUPABASE_PUBLISHABLE_KEY=... SUPABASE_SECRET_KEY=... npm run test:db
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createClient } from "@supabase/supabase-js";

const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key, SUPABASE_SECRET_KEY: secret } = process.env;
assert.ok(url && key && secret, "Set SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY and SUPABASE_SECRET_KEY");
assert.match(url, /^http:\/\/(127\.0\.0\.1|localhost):/, "These tests add and delete accounts, so they only run on a local Supabase");

const options = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(url, secret, options);
const visitor = createClient(url, key, options);
const people = [];

async function signUp(label) {
  const email = `${label}-${Date.now()}@example.com`;
  const password = "local-test-only";
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  assert.ifError(error);
  const client = createClient(url, key, options);
  assert.ifError((await client.auth.signInWithPassword({ email, password })).error);
  people.push(data.user.id);
  return { client, id: data.user.id };
}

const listing = {
  name: "Hari Tamang", phone: "9800000001", trade: "masonry", city: "Kathmandu", area: "Kalanki",
  years: 15, daily_rate: 1800, about: "Brickwork", photo_path: null,
};
const day = (offset) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
const job = { title: "Unload a truck", people: 4, city: "Kathmandu", area: "Kalanki", work_date: day(2), daily_pay: 1200 };

let worker, customer, stranger, workerId, jobId;

before(async () => {
  [worker, customer, stranger] = await Promise.all([signUp("worker"), signUp("customer"), signUp("stranger")]);
});
after(() => Promise.all(people.map((id) => admin.auth.admin.deleteUser(id))));

test("a visitor cannot add a listing, a job, or read numbers in bulk", async () => {
  assert.ok((await visitor.rpc("save_listing", listing)).error);
  assert.ok((await visitor.from("workers").insert({ name: "X Y", trade: "ac", city: "Pokhara", area: "a", daily_rate: 1 })).error);
  assert.ok((await visitor.from("jobs").insert(job)).error);
  assert.ok((await visitor.from("worker_phones").select()).error);
});

test("a worker saves one listing and can change it", async () => {
  const first = await worker.client.rpc("save_listing", listing);
  assert.ifError(first.error);
  workerId = first.data;
  const second = await worker.client.rpc("save_listing", { ...listing, daily_rate: 2000, phone: "9800000002" });
  assert.equal(second.data, workerId);
  const { data } = await visitor.from("workers").select().eq("id", workerId).single();
  assert.equal(data.daily_rate, 2000);
  assert.equal(data.phone, undefined);
});

test("a visitor can get one worker's number to call", async () => {
  assert.equal((await visitor.rpc("worker_phone", { worker: workerId })).data, "9800000002");
});

test("bad details are refused and leave nothing behind", async () => {
  assert.ok((await stranger.client.rpc("save_listing", { ...listing, phone: "12345" })).error);
  assert.equal((await visitor.from("workers").select().eq("owner_id", stranger.id)).data.length, 0);
  assert.ok((await stranger.client.rpc("save_listing", { ...listing, photo_path: `${worker.id}/a.jpg` })).error);
});

test("people cannot change or take over another person's listing", async () => {
  await stranger.client.from("workers").update({ name: "Changed" }).eq("id", workerId);
  await stranger.client.from("workers").delete().eq("id", workerId);
  await stranger.client.from("worker_phones").update({ phone: "9811111111" }).eq("worker_id", workerId);
  assert.equal((await stranger.client.from("worker_phones").select()).data.length, 0);
  assert.equal((await visitor.from("workers").select().eq("id", workerId).single()).data.name, "Hari Tamang");
  assert.equal((await visitor.rpc("worker_phone", { worker: workerId })).data, "9800000002");
  assert.ok((await worker.client.from("workers").update({ owner_id: stranger.id }).eq("id", workerId)).error);
});

test("a customer posts a job, but not for a past day or in another name", async () => {
  const posted = await customer.client.from("jobs").insert(job).select().single();
  assert.ifError(posted.error);
  jobId = posted.data.id;
  assert.ok((await customer.client.from("jobs").insert({ ...job, work_date: day(-3) })).error);
  assert.ok((await customer.client.from("jobs").insert({ ...job, owner_id: stranger.id })).error);
  assert.ok((await customer.client.from("jobs").update({ daily_pay: 1 }).eq("id", jobId)).error);
});

test("only the worker and the customer see a request", async () => {
  const request = { job_id: jobId, worker_id: workerId };
  assert.ok((await stranger.client.from("job_requests").insert(request)).error);
  assert.ifError((await worker.client.from("job_requests").insert(request)).error);
  assert.equal((await customer.client.from("job_requests").select()).data.length, 1);
  assert.equal((await worker.client.from("job_requests").select()).data.length, 1);
  assert.equal((await stranger.client.from("job_requests").select()).data.length, 0);
  assert.ok((await visitor.from("job_requests").select()).error);
});

test("people cannot ask for their own job", async () => {
  const own = await worker.client.from("jobs").insert(job).select().single();
  assert.ok((await worker.client.from("job_requests").insert({ job_id: own.data.id, worker_id: workerId })).error);
});

test("a closed job is hidden from everyone but its owner", async () => {
  await stranger.client.from("jobs").update({ closed: true }).eq("id", jobId);
  assert.equal((await visitor.from("jobs").select().eq("id", jobId)).data.length, 1);
  assert.ifError((await customer.client.from("jobs").update({ closed: true }).eq("id", jobId)).error);
  assert.equal((await visitor.from("jobs").select().eq("id", jobId)).data.length, 0);
  assert.equal((await customer.client.from("jobs").select().eq("id", jobId)).data.length, 1);
});

test("photos go only into the owner's folder, and only as JPEG", async () => {
  const photo = new Blob([new Uint8Array([255, 216, 255])], { type: "image/jpeg" });
  const bucket = (person) => person.client.storage.from("worker-photos");
  assert.ifError((await bucket(worker).upload(`${worker.id}/a.jpg`, photo)).error);
  assert.ok((await bucket(stranger).upload(`${worker.id}/b.jpg`, photo)).error);
  assert.ok((await bucket(worker).upload(`${worker.id}/c.svg`, new Blob(["<svg/>"], { type: "image/svg+xml" }))).error);
  assert.ok((await visitor.storage.from("worker-photos").upload("x/a.jpg", photo)).error);
  await bucket(stranger).remove([`${worker.id}/a.jpg`]);
  assert.equal((await fetch(bucket(worker).getPublicUrl(`${worker.id}/a.jpg`).data.publicUrl)).status, 200);
  assert.ifError((await bucket(worker).remove([`${worker.id}/a.jpg`])).error);
});

test("only admins can use the admin functions", async () => {
  for (const { client } of [{ client: visitor }, stranger]) {
    assert.ok((await client.rpc("admin_overview")).error);
    assert.ok((await client.rpc("admin_list")).error);
    assert.ok((await client.rpc("admin_add", { email: "a@example.com" })).error);
    assert.ok((await client.from("admins").select()).error);
    assert.ok((await client.from("admins").insert({ user_id: stranger.id })).error);
    assert.ok((await client.from("slides").insert({ photo_path: "/x.jpg", heading: "Hello", button_label: "Go", button_href: "/jobs" })).error);
  }
  await stranger.client.from("slides").delete().neq("heading", "");
  assert.equal((await visitor.from("slides").select()).data.length, 3);
});

test("admins hide a listing, and its owner cannot undo that", async () => {
  const boss = await signUp("boss");
  const { data: worker2 } = await stranger.client.rpc("save_listing", { ...listing, phone: "9800000009" });
  assert.ifError((await visitor.rpc("report_worker", { worker: worker2, reason: "fake", note: "Nobody answers" })).error);
  assert.equal((await boss.client.from("worker_reports").select()).data.length, 0);

  assert.ifError((await admin.from("admins").insert({ user_id: boss.id })).error);
  assert.equal((await boss.client.from("worker_reports").select()).data.length, 1);
  assert.equal((await boss.client.rpc("admin_overview")).data.openReports, 1);

  assert.ok((await stranger.client.from("workers").update({ verified: true }).eq("id", worker2)).error);
  assert.ifError((await boss.client.rpc("admin_set_worker", { worker: worker2, hidden: true, verified: true })).error);
  assert.equal((await visitor.from("workers").select().eq("id", worker2)).data.length, 0);
  assert.equal((await visitor.rpc("worker_phone", { worker: worker2 })).data, null);
  assert.ok((await stranger.client.from("workers").update({ hidden: false }).eq("id", worker2)).error);

  await stranger.client.rpc("save_listing", { ...listing, phone: "9800000008" });
  const { data: seen } = await boss.client.from("workers").select("hidden, verified").eq("id", worker2).single();
  assert.deepEqual(seen, { hidden: true, verified: false });

  assert.equal((await boss.client.rpc("admin_add", { email: "nobody@example.com" })).data, false);
  assert.ok((await boss.client.rpc("admin_remove", { person: boss.id })).error);
  assert.ifError((await boss.client.from("workers").delete().eq("id", worker2)).error);
  assert.equal((await boss.client.from("worker_reports").select()).data.length, 0);
});
