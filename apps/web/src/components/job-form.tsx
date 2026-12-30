"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { isCity } from "@/content/trades";
import { parseAmount } from "@/lib/format";
import { Field, focusFirstError } from "./field";
import { Figure } from "./figure";
import { useMarketplace } from "./marketplace";
import { CityOptions } from "./worker-list";

const emptyDraft = { title: "", people: "", pay: "", city: "Kathmandu", area: "", when: "Tomorrow" };
type Draft = typeof emptyDraft;
type Errors = Partial<Record<keyof Draft, string>>;

const maxPeople = 50;

export function JobForm() {
  const router = useRouter();
  const { addJob } = useMarketplace();
  const [draft, setDraft] = useState(emptyDraft);
  const [errors, setErrors] = useState<Errors>({});

  function change(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const people = parseAmount(draft.people);
    const pay = parseAmount(draft.pay);
    const found: Errors = {};
    if (draft.title.trim().length < 4) found.title = "Write what needs doing.";
    if (!people || people > maxPeople) found.people = `Write a number from 1 to ${maxPeople}.`;
    if (!pay) found.pay = "Write the pay in numbers.";
    if (!draft.area.trim()) found.area = "Write the area.";
    setErrors(found);
    if (!people || !pay || !isCity(draft.city) || Object.keys(found).length > 0) {
      focusFirstError(event.currentTarget, Object.keys(found));
      return;
    }
    addJob({ title: draft.title.trim(), people, dailyPay: pay, city: draft.city, area: draft.area.trim(), when: draft.when });
    setDraft(emptyDraft);
    router.push("/jobs");
  }

  return (
    <div className="form-page">
      <div className="form-intro">
        <h1>Post a job</h1>
        <p className="lead">Workers near you will see it. You talk to them and choose who comes.</p>
        <div className="trio" aria-hidden="true">
          <Figure figure="w7" />
          <Figure figure="w3" />
          <Figure figure="w5" />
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
        <Field id="job-when" label="When?" wide>
          <select name="when" value={draft.when} onChange={change}>
            <option>Today</option>
            <option>Tomorrow</option>
            <option>This week</option>
          </select>
        </Field>
        <button type="submit" className="button wide">
          Post this job
        </button>
        <p className="muted wide">This is a preview. Nothing is saved, and your job goes away when you reload the page.</p>
      </form>
    </div>
  );
}
