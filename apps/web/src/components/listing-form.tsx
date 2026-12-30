"use client";
/* eslint-disable @next/next/no-img-element -- photos are already small, and new ones are blob: URLs that next/image cannot load */

import { useRouter } from "next/navigation";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { findTrade, isCity, trades } from "@/content/trades";
import { isPreview, store } from "@/data/client";
import type { Listing, User } from "@/data/types";
import { useLoad } from "@/data/use-load";
import { parseAmount, parseMobile, rupees } from "@/lib/format";
import { shrinkPhoto } from "@/lib/photo";
import { Field, focusFirstError } from "./field";
import { Figure } from "./figure";
import { LoadFailed, Loading } from "./load-state";
import { SignIn, useUser } from "./session";
import { CityOptions, TradeOptions } from "./worker-list";

const maxYears = 70;

function toDraft(listing: Listing | null) {
  return {
    name: listing?.name ?? "",
    phone: listing?.phone ?? "",
    trade: listing?.trade ?? "plumbing",
    city: listing?.city ?? "Kathmandu",
    area: listing?.area ?? "",
    rate: listing ? String(listing.dailyRate) : "",
    years: listing?.years ? String(listing.years) : "",
    about: listing?.about ?? "",
  };
}

type Draft = Record<keyof ReturnType<typeof toDraft>, string>;
type Errors = Partial<Record<keyof Draft | "photo", string>>;
type Photo = { blob: Blob; url: string };

export function ListingPage() {
  const user = useUser();
  const { data: listing, failed, reload } = useLoad(user ? `listing:${user.id}` : null, async () => (user ? store.myListing(user) : null));

  if (user === null) {
    return (
      <SignIn title="List yourself free" reason="Sign in first, so only you can change your listing. Customers do not see your email." />
    );
  }
  if (failed) {
    return <LoadFailed what="your listing" retry={reload} />;
  }
  if (!user || listing === undefined) {
    return <Loading what="the form" />;
  }
  return <ListingForm key={listing?.id ?? "new"} user={user} listing={listing} />;
}

function ListingForm({ user, listing }: { user: User; listing: Listing | null }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(() => toDraft(listing));
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const trade = findTrade(draft.trade) ?? trades[0];
  const rate = parseAmount(draft.rate);
  const photoUrl = photo?.url ?? listing?.photoUrl;

  useEffect(() => () => {
    if (photo) URL.revokeObjectURL(photo.url);
  }, [photo]);

  function change(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    try {
      const blob = await shrinkPhoto(file);
      setPhoto({ blob, url: URL.createObjectURL(blob) });
      setErrors((current) => ({ ...current, photo: undefined }));
    } catch {
      setPhoto(null);
      setErrors((current) => ({ ...current, photo: "This photo could not be opened. Choose a JPG or PNG photo." }));
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phone = parseMobile(draft.phone);
    const years = draft.years.trim() ? parseAmount(draft.years) : null;
    const found: Errors = {};
    if (draft.name.trim().length < 2) found.name = "Write your name.";
    if (!phone) found.phone = "Write your 10-digit mobile number.";
    if (!draft.area.trim()) found.area = "Write your area, so people nearby can find you.";
    if (!rate) found.rate = "Write your daily rate in numbers.";
    if (draft.years.trim() && (!years || years > maxYears)) found.years = `Write a number from 1 to ${maxYears}, or leave it empty.`;
    setErrors(found);
    if (!phone || !rate || !isCity(draft.city) || Object.keys(found).length > 0) {
      focusFirstError(event.currentTarget, Object.keys(found));
      return;
    }
    setSaving(true);
    setSaveFailed(false);
    try {
      const id = await store.saveListing(user, {
        name: draft.name.trim(),
        phone,
        trade: trade.id,
        city: draft.city,
        area: draft.area.trim(),
        years,
        dailyRate: rate,
        about: draft.about.trim(),
        photo: photo?.blob,
      });
      router.push(`/workers/${id}`);
    } catch (error) {
      console.error(error);
      setSaveFailed(true);
    }
    setSaving(false);
  }

  return (
    <div className="form-page">
      <div className="form-intro">
        <h1>{listing ? "Change your listing" : "List yourself free"}</h1>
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
        <Field id="listing-years" label="Years of experience (optional)" error={errors.years} wide>
          <input name="years" value={draft.years} onChange={change} inputMode="numeric" placeholder="5" maxLength={2} />
        </Field>
        <Field id="listing-about" label="What work do you do? (optional)" wide>
          <textarea name="about" value={draft.about} onChange={change} rows={3} maxLength={300} />
        </Field>
        <Field id="listing-photo" label="Your photo (optional)" error={errors.photo} wide>
          <input name="photo" type="file" accept="image/*" onChange={choosePhoto} />
        </Field>
        <button type="submit" className="button wide" disabled={saving}>
          {saving ? "Saving" : listing ? "Save changes" : "Put my name up"}
        </button>
        {saveFailed ? (
          <p role="alert" className="error wide">
            Your listing was not saved. Check your internet and try again.
          </p>
        ) : null}
        <p className="muted wide">
          {isPreview
            ? "This is a preview. Nothing is saved, and your listing goes away when you reload the page."
            : "Anyone visiting Sajharo can see this listing and your number. You can remove it any time from My page."}
        </p>
      </form>
    </div>
  );
}
