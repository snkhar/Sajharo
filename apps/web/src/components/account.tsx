"use client";

import Link from "next/link";
import { useState } from "react";
import { findTrade } from "@/content/trades";
import { store, supabase } from "@/data/client";
import type { Listing, PostedJob, User } from "@/data/types";
import { useLoad } from "@/data/use-load";
import { rupees } from "@/lib/format";
import { JobSummary } from "./job-list";
import { LoadFailed, Loading } from "./load-state";
import { SignIn, useUser } from "./session";
import { WorkerPhoto } from "./worker-card";

/** Runs one change at a time, then refreshes the page's data. */
function useChange(done: () => void) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function run(change: () => Promise<void>): Promise<boolean> {
    setBusy(true);
    setFailed(false);
    try {
      await change();
      done();
      return true;
    } catch (error) {
      console.error(error);
      setFailed(true);
      return false;
    } finally {
      setBusy(false);
    }
  }
  const problem = failed ? (
    <p role="alert" className="error">
      That did not work. Check your internet and try again.
    </p>
  ) : null;
  return { busy, run, problem };
}

export function AccountPage() {
  const user = useUser();
  const { data, failed, reload } = useLoad(user ? `account:${user.id}` : null, async () => {
    if (!user) return null;
    const [listing, jobs] = await Promise.all([store.myListing(user), store.myJobs(user)]);
    return { listing, jobs };
  });

  if (user === null) {
    return <SignIn title="My page" reason="Sign in to see your listing and your jobs." />;
  }
  if (failed) {
    return <LoadFailed what="your page" retry={reload} />;
  }
  if (!user || !data) {
    return <Loading what="your page" />;
  }
  return (
    <div className="account">
      <div className="heading">
        <h1>My page</h1>
        {supabase ? (
          <p className="signed-in">
            <span className="muted">{user.email}</span>
            <button type="button" className="button quiet" onClick={() => supabase?.auth.signOut({ scope: "local" })}>
              Sign out
            </button>
          </p>
        ) : null}
      </div>
      <section aria-labelledby="my-listing">
        <h2 id="my-listing">My listing</h2>
        {data.listing ? <MyListing user={user} listing={data.listing} reload={reload} /> : <NoListing />}
      </section>
      <section aria-labelledby="my-jobs">
        <h2 id="my-jobs">Jobs I posted</h2>
        {data.jobs.length > 0 ? (
          <ul className="cards jobs">
            {data.jobs.map((job) => (
              <MyJob key={job.id} job={job} reload={reload} />
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>You have not posted a job.</p>
            <Link href="/post-a-job" className="button">
              Post a job
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

function NoListing() {
  return (
    <div className="empty">
      <p>Looking for work? Add your name, trade and daily rate.</p>
      <Link href="/list-yourself" className="button">
        List yourself free
      </Link>
    </div>
  );
}

function MyListing({ user, listing, reload }: { user: User; listing: Listing; reload: () => void }) {
  const { busy, run, problem } = useChange(reload);
  const [confirming, setConfirming] = useState(false);
  const [available, setAvailable] = useState(listing.available);

  /** Shows the new answer at once, and puts the old one back if it was not saved. */
  async function changeAvailable(next: boolean) {
    setAvailable(next);
    if (!(await run(() => store.setAvailable(listing.id, next)))) {
      setAvailable(!next);
    }
  }

  return (
    <div className="row">
      <WorkerPhoto worker={listing} className="avatar" />
      <div className="row-main">
        <h3>
          <Link href={`/workers/${listing.id}`}>{listing.name}</Link>
        </h3>
        <p>
          {findTrade(listing.trade)?.name}, {listing.area}, {listing.city}
        </p>
        <p>
          {rupees(listing.dailyRate)} a day, {listing.phone}
        </p>
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={available}
          disabled={busy}
          onChange={(event) => changeAvailable(event.target.checked)}
        />
        I am free for work
      </label>
      <div className="actions">
        <Link href="/list-yourself" className="button">
          Change
        </Link>
        {confirming ? (
          <>
            <button type="button" className="button danger" disabled={busy} onClick={() => run(() => store.removeListing(user, listing.id))}>
              Yes, remove it
            </button>
            <button type="button" className="button quiet" onClick={() => setConfirming(false)}>
              Keep it
            </button>
          </>
        ) : (
          <button type="button" className="button quiet" onClick={() => setConfirming(true)}>
            Remove
          </button>
        )}
      </div>
      {problem}
    </div>
  );
}

function MyJob({ job, reload }: { job: PostedJob; reload: () => void }) {
  const { busy, run, problem } = useChange(reload);
  return (
    <li className="card">
      <JobSummary job={job} />
      {job.interested.length > 0 ? (
        <div>
          <strong>Workers who want this job</strong>
          <ul className="interested">
            {job.interested.map((worker) => (
              <li key={worker.id}>
                <Link href={`/workers/${worker.id}`}>{worker.name}</Link>
                <span>{rupees(worker.dailyRate)} a day</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="muted">Nobody has asked for this job yet.</p>
      )}
      {job.closed ? (
        <p className="muted">Closed</p>
      ) : (
        <button type="button" className="button quiet" disabled={busy} onClick={() => run(() => store.closeJob(job.id))}>
          Close this job
        </button>
      )}
      {problem}
    </li>
  );
}
