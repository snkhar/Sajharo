"use client";

import { CalendarCheck, PhoneCall, Users } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { isCity } from "@/content/trades";
import { isPreview, store } from "@/data/client";
import { nepalDay, parseAmount } from "@/lib/format";
import { Field, focusFirstError } from "./field";
import { Loading } from "./load-state";
import { SignIn, useUser } from "./session";
import { CityOptions } from "./worker-list";

const emptyDraft = { title: "", people: "", pay: "", city: "Kathmandu", area: "", date: "", time: "" };
type Draft = typeof emptyDraft;
type Errors = Partial<Record<keyof Draft, string>>;

const maxPeople = 50;

export function JobPage() {
  const user = useUser();
  if (user === null) {
    return <SignIn title="Post a job" reason="Sign in first, so you can see who wants the job and close it when it is filled." />;
  }
  return user ? <JobForm /> : <Loading what="the form" />;
}

function JobForm() {
  const router = useRouter();
  const [draft, setDraft] = useState(emptyDraft);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  function change(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const people = parseAmount(draft.people);
    const pay = parseAmount(draft.pay);
    const found: Errors = {};
    if (draft.title.trim().length < 4) found.title = "Write what needs doing.";
    if (!people || people > maxPeople) found.people = `Write a number from 1 to ${maxPeople}.`;
    if (!pay) found.pay = "Write the pay in numbers.";
    if (!draft.area.trim()) found.area = "Write the area.";
    if (!draft.date) found.date = "Choose the day.";
    else if (draft.date < nepalDay()) found.date = "Choose today or a later day.";
    setErrors(found);
    if (!people || !pay || !isCity(draft.city) || Object.keys(found).length > 0) {
      focusFirstError(event.currentTarget, Object.keys(found));
      return;
    }
    setSaving(true);
    setSaveFailed(false);
    try {
      await store.postJob({
        title: draft.title.trim(),
        people,
        dailyPay: pay,
        city: draft.city,
        area: draft.area.trim(),
        date: draft.date,
        time: draft.time || null,
      });
      setDraft(emptyDraft);
      router.push("/account");
    } catch (error) {
      console.error(error);
      setSaveFailed(true);
    }
    setSaving(false);
  }

  return (
    <div className="form-page">
      <div className="form-intro">
        <h1>Post a job</h1>
        <p className="lead">Workers near you will see it. You talk to them and choose who comes.</p>
        <ul className="points">
          <li>
            <Users size={20} aria-hidden="true" />
            Ask for one person or up to {maxPeople}.
          </li>
          <li>
            <CalendarCheck size={20} aria-hidden="true" />
            Workers who want the job show up on My page.
          </li>
          <li>
            <PhoneCall size={20} aria-hidden="true" />
            Call the ones you like and agree on the details.
          </li>
        </ul>
        <div className="form-photo">
          <Image src="/photos/shifting.jpg" alt="A worker loading a box into a van" fill sizes="(max-width: 860px) 100vw, 500px" />
        </div>
      </div>
      <form className="panel" onSubmit={submit} noValidate>
        <Field id="job-title" label="What needs doing?" error={errors.title} wide>
          <input name="title" value={draft.title} onChange={change} placeholder="Unload a truck of bricks" maxLength={80} />
        </Field>
        <Field id="job-people" label="How many people?" error={errors.people}>
          <input name="people" value={draft.people} onChange={change} inputMode="numeric" placeholder="4" maxLength={3} />
        </Field>
        <Field id="job-pay" label="Pay per person, per day" error={errors.pay}>
          <input name="pay" value={draft.pay} onChange={change} inputMode="numeric" placeholder="1200" maxLength={9} />
        </Field>
        <Field id="job-city" label="City">
          <select name="city" value={draft.city} onChange={change}>
            <CityOptions />
          </select>
        </Field>
        <Field id="job-area" label="Area or tole" error={errors.area}>
          <input name="area" value={draft.area} onChange={change} placeholder="Kalanki" maxLength={60} />
        </Field>
        <Field id="job-date" label="Which day?" error={errors.date}>
          <input name="date" type="date" value={draft.date} onChange={change} />
        </Field>
        <Field id="job-time" label="Start time (optional)">
          <input name="time" type="time" value={draft.time} onChange={change} />
        </Field>
        <button type="submit" className="button wide" disabled={saving}>
          {saving ? "Posting" : "Post this job"}
        </button>
        {saveFailed ? (
          <p role="alert" className="error wide">
            Your job was not posted. Check your internet and try again.
          </p>
        ) : null}
        {isPreview ? (
          <p className="muted wide">This is a preview. Nothing is saved, and your job goes away when you reload the page.</p>
        ) : null}
      </form>
    </div>
  );
}
