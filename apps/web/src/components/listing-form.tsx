"use client";
/* eslint-disable @next/next/no-img-element -- photos are local previews (blob: URLs) that next/image cannot optimise */

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { findTrade, isCity, trades } from "@/content/trades";
import { parseAmount, parseMobile, rupees } from "@/lib/format";
import { Field, focusFirstError } from "./field";
import { Figure } from "./figure";
import { useMarketplace } from "./marketplace";
import { CityOptions, TradeOptions } from "./worker-list";

const emptyDraft = { name: "", phone: "", trade: "plumbing", city: "Kathmandu", area: "", rate: "", about: "" };
type Draft = typeof emptyDraft;
type Errors = Partial<Record<keyof Draft | "photo", string>>;

const maxPhotoBytes = 8 * 1024 * 1024;

export function ListingForm() {
  const router = useRouter();
  const { addWorker } = useMarketplace();
  const [draft, setDraft] = useState(emptyDraft);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const trade = findTrade(draft.trade) ?? trades[0];
  const rate = parseAmount(draft.rate);

  function change(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const problem = !file.type.startsWith("image/")
      ? "Choose a photo."
      : file.size > maxPhotoBytes
        ? "Choose a photo smaller than 8 MB."
        : undefined;
    setErrors((current) => ({ ...current, photo: problem }));
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
    }
    setPhotoUrl(problem ? null : URL.createObjectURL(file));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phone = parseMobile(draft.phone);
    const found: Errors = {};
    if (draft.name.trim().length < 2) found.name = "Write your name.";
    if (!phone) found.phone = "Write your 10-digit mobile number.";
    if (!draft.area.trim()) found.area = "Write your area, so people nearby can find you.";
    if (!rate) found.rate = "Write your daily rate in numbers.";
    setErrors(found);
    if (!phone || !rate || !isCity(draft.city) || Object.keys(found).length > 0) {
      focusFirstError(event.currentTarget, Object.keys(found));
      return;
    }
    const id = addWorker({
      name: draft.name.trim(),
      phone,
      trade: trade.id,
      city: draft.city,
      area: draft.area.trim(),
      years: null,
      dailyRate: rate,
      freeToday: true,
      about: draft.about.trim(),
      figure: trade.figure,
      photoUrl,
    });
    setDraft(emptyDraft);
    setPhotoUrl(null);
    router.push(`/workers/${id}`);
  }

  return (
    <div className="form-page">
      <div className="form-intro">
        <h1>List yourself free</h1>
        <p className="lead">Customers will see this and call you. You set your own daily rate.</p>
        <div className="listing-preview">
          <p>Your listing will look like this</p>
          <strong className="listing-name">{draft.name || "Your name"}</strong>
          <p>
            {trade.name}, {draft.area ? `${draft.area}, ` : ""}
            {draft.city}
          </p>
          <strong>{rate ? `${rupees(rate)} per day` : "Your daily rate"}</strong>
          {photoUrl ? <img src={photoUrl} alt="Your photo" /> : <Figure figure={trade.figure} viewBox="0 0 200 150" />}
        </div>
      </div>
      <form className="panel" onSubmit={submit} noValidate>
        <Field id="listing-name" label="Your name" error={errors.name}>
          <input name="name" value={draft.name} onChange={change} autoComplete="name" maxLength={60} />
        </Field>
        <Field id="listing-phone" label="Mobile number" error={errors.phone}>
          <input name="phone" value={draft.phone} onChange={change} inputMode="tel" autoComplete="tel-national" placeholder="98XXXXXXXX" maxLength={18} />
        </Field>
        <Field id="listing-trade" label="Your work">
          <select name="trade" value={draft.trade} onChange={change}>
            <TradeOptions />
          </select>
        </Field>
        <Field id="listing-city" label="City">
          <select name="city" value={draft.city} onChange={change}>
            <CityOptions />
          </select>
        </Field>
        <Field id="listing-area" label="Area or tole" error={errors.area}>
          <input name="area" value={draft.area} onChange={change} placeholder="Baneshwor" maxLength={60} />
        </Field>
        <Field id="listing-rate" label="Daily rate in rupees" error={errors.rate}>
          <input name="rate" value={draft.rate} onChange={change} inputMode="numeric" placeholder="1500" maxLength={9} />
        </Field>
        <Field id="listing-about" label="What work do you do? (optional)" wide>
          <textarea name="about" value={draft.about} onChange={change} rows={3} maxLength={300} />
        </Field>
        <Field id="listing-photo" label="Your photo (optional)" error={errors.photo} wide>
          <input name="photo" type="file" accept="image/*" onChange={choosePhoto} />
        </Field>
        <button type="submit" className="button wide">
          Put my name up
        </button>
        <p className="muted wide">This is a preview. Nothing is saved, and your listing goes away when you reload the page.</p>
      </form>
    </div>
  );
}
