"use client";
/* eslint-disable @next/next/no-img-element -- slide photos are already sized for the web, and new ones are blob: URLs */

import { ArrowDown, ArrowUp, Plus } from "lucide-react";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { slideLinks } from "@/content/slides";
import { store } from "@/data/client";
import type { Slide } from "@/data/types";
import { useChange } from "@/data/use-change";
import { useLoad } from "@/data/use-load";
import { shrinkPhoto } from "@/lib/photo";
import { Field, focusFirstError } from "../field";
import { SlideView } from "../hero-slider";
import { LoadFailed, Loading } from "../load-state";
import { ConfirmButton } from "./confirm-button";

const photoWidth = 1920;
const blank: Omit<Slide, "id"> = {
  photoUrl: "",
  heading: "",
  highlight: "",
  body: "",
  buttonLabel: "Find workers",
  buttonHref: "/workers",
  visible: true,
};

export function AdminSlider() {
  const { data, failed, reload } = useLoad("admin-slides", () => store.admin.slides());
  /** The id being edited, "new", or null. */
  const [editing, setEditing] = useState<string | null>(null);

  if (failed) {
    return <LoadFailed what="the slider" retry={reload} />;
  }
  if (!data) {
    return <Loading what="the slider" />;
  }
  const editedSlide = data.find((slide) => slide.id === editing) ?? null;
  if (editing && (editing === "new" || editedSlide)) {
    return (
      <SlideForm
        slide={editedSlide}
        onCancel={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          reload();
        }}
      />
    );
  }
  return (
    <>
      <div className="heading">
        <div>
          <h1>Photo slider</h1>
          <p className="muted">The big photos at the top of the home page, in this order.</p>
        </div>
        <button type="button" className="button" onClick={() => setEditing("new")}>
          <Plus size={18} aria-hidden="true" />
          Add a photo
        </button>
      </div>
      {data.length === 0 ? <p className="empty">No slides. The home page shows its first three photos until you add one.</p> : null}
      <ul className="rows">
        {data.map((slide, index) => (
          <SlideRow key={slide.id} slide={slide} index={index} ids={data.map(({ id }) => id)} edit={() => setEditing(slide.id)} reload={reload} />
        ))}
      </ul>
    </>
  );
}

type RowProps = { slide: Slide; index: number; ids: string[]; edit: () => void; reload: () => void };

function SlideRow({ slide, index, ids, edit, reload }: RowProps) {
  const { busy, run, problem } = useChange(reload);

  function move(to: number) {
    const order = ids.filter((id) => id !== slide.id);
    order.splice(to, 0, slide.id);
    run(() => store.admin.orderSlides(order));
  }

  return (
    <li className="row">
      <img src={slide.photoUrl} alt="" className="slide-thumb" />
      <div className="row-main">
        <h2>
          {slide.heading} {slide.highlight}
        </h2>
        <p className="muted">
          Button: {slide.buttonLabel}, opens {slideLinks.find((link) => link.href === slide.buttonHref)?.label}
        </p>
        <p className="marks">{slide.visible ? null : <span className="status">Hidden from the website</span>}</p>
      </div>
      <div className="actions">
        <button type="button" className="icon-button" aria-label={`Move ${slide.heading} up`} disabled={busy || index === 0} onClick={() => move(index - 1)}>
          <ArrowUp size={18} aria-hidden="true" />
        </button>
        <button type="button" className="icon-button" aria-label={`Move ${slide.heading} down`} disabled={busy || index === ids.length - 1} onClick={() => move(index + 1)}>
          <ArrowDown size={18} aria-hidden="true" />
        </button>
        <button type="button" className="button quiet small" onClick={edit}>
          Change
        </button>
        <ConfirmButton disabled={busy} onConfirm={() => run(() => store.admin.removeSlide(slide.id))} />
      </div>
      {problem}
    </li>
  );
}

type Errors = Partial<Record<"photo" | "heading" | "buttonLabel", string>>;

function SlideForm({ slide, onCancel, onSaved }: { slide: Slide | null; onCancel: () => void; onSaved: () => void }) {
  const [draft, setDraft] = useState<Omit<Slide, "id">>(slide ?? blank);
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const { busy, run, problem } = useChange(onSaved);

  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo.url);
    },
    [photo],
  );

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
      const blob = await shrinkPhoto(file, photoWidth);
      setPhoto({ blob, url: URL.createObjectURL(blob) });
      setErrors((current) => ({ ...current, photo: undefined }));
    } catch {
      setErrors((current) => ({ ...current, photo: "This photo could not be opened. Choose a JPG or PNG photo." }));
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Errors = {};
    if (!photo && !slide) found.photo = "Choose a photo.";
    if (draft.heading.trim().length < 2) found.heading = "Write a heading.";
    if (draft.buttonLabel.trim().length < 2) found.buttonLabel = "Write the button text.";
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(event.currentTarget, Object.keys(found));
      return;
    }
    run(() =>
      store.admin.saveSlide({
        id: slide?.id ?? null,
        photo: photo?.blob,
        heading: draft.heading.trim(),
        highlight: draft.highlight.trim(),
        body: draft.body.trim(),
        buttonLabel: draft.buttonLabel.trim(),
        buttonHref: draft.buttonHref,
        visible: draft.visible,
      }),
    );
  }

  return (
    <>
      <h1>{slide ? "Change this photo" : "Add a photo"}</h1>
      <div className="slide-preview" inert>
        <SlideView slide={{ ...draft, heading: draft.heading || "Your heading", photoUrl: photo?.url ?? draft.photoUrl }} />
      </div>
      <form className="panel" onSubmit={submit} noValidate>
        <Field id="slide-photo" label={slide ? "New photo (optional)" : "Photo"} error={errors.photo} wide>
          <input name="photo" type="file" accept="image/*" onChange={choosePhoto} />
        </Field>
        <p className="muted wide">
          A wide photo works best, at least {photoWidth} pixels across. Keep people on the right side, because the text sits on the left.
        </p>
        <Field id="slide-heading" label="Heading" error={errors.heading}>
          <input name="heading" value={draft.heading} onChange={change} maxLength={60} />
        </Field>
        <Field id="slide-highlight" label="Green part of the heading (optional)">
          <input name="highlight" value={draft.highlight} onChange={change} maxLength={60} />
        </Field>
        <Field id="slide-body" label="Text under the heading (optional)" wide>
          <textarea name="body" value={draft.body} onChange={change} rows={2} maxLength={200} />
        </Field>
        <Field id="slide-button" label="Button text" error={errors.buttonLabel}>
          <input name="buttonLabel" value={draft.buttonLabel} onChange={change} maxLength={30} />
        </Field>
        <Field id="slide-link" label="Button opens">
          <select name="buttonHref" value={draft.buttonHref} onChange={change}>
            {slideLinks.map((link) => (
              <option key={link.href} value={link.href}>
                {link.label}
              </option>
            ))}
          </select>
        </Field>
        <label className="check wide">
          <input type="checkbox" checked={draft.visible} onChange={(event) => setDraft((current) => ({ ...current, visible: event.target.checked }))} />
          Show on the website
        </label>
        <div className="actions wide">
          <button type="submit" className="button" disabled={busy}>
            {busy ? "Saving" : "Save"}
          </button>
          <button type="button" className="button quiet" onClick={onCancel}>
            Cancel
          </button>
        </div>
        {problem}
      </form>
    </>
  );
}
