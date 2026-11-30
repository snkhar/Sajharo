"use client";

import { useId, useState, type FormEvent } from "react";
import type { LabourPageCopy } from "@kaamsathi/shared";

type LabourCopy = LabourPageCopy;

type LabourRequestProps = {
  copy: LabourCopy;
  location: string;
};

type Draft = {
  workType: string;
  customWork: string;
  workers: string;
  date: string;
  time: string;
  duration: string;
  unit: string;
  instructions: string;
};

const emptyDraft = (unit: string): Draft => ({
  workType: "",
  customWork: "",
  workers: "",
  date: "",
  time: "",
  duration: "",
  unit,
  instructions: "",
});

export function LabourRequest({ copy, location }: LabourRequestProps) {
  const formId = useId();
  const defaultUnit = copy.durationUnits[0] ?? "Hours";
  const [draft, setDraft] = useState<Draft>(() => emptyDraft(defaultUnit));
  const [locationOverride, setLocationOverride] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");
  const locationValue = locationOverride ?? location;
  const workLabel =
    draft.workType === copy.otherWorkType ? draft.customWork.trim() : draft.workType;
  const workerCount = Number(draft.workers);

  function update(partial: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...partial }));
    setPreview("");
    setError("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing =
      !draft.workType ||
      (draft.workType === copy.otherWorkType && draft.customWork.trim().length < 3) ||
      !Number.isInteger(workerCount) ||
      workerCount < 1 ||
      workerCount > 50 ||
      locationValue.trim().length < 2 ||
      !draft.date ||
      draft.date < new Date().toISOString().slice(0, 10) ||
      !draft.time ||
      !Number.isFinite(Number(draft.duration)) ||
      Number(draft.duration) < 1;

    if (missing) {
      setPreview("");
      setError(copy.requiredMessage);
      return;
    }

    setError("");
    setPreview(
      copy.successBody
        .replace("{count}", String(workerCount))
        .replace("{work}", workLabel)
        .replace("{location}", locationValue.trim())
        .replace("{when}", `${draft.date} at ${draft.time}`)
        .replace("{duration}", `${draft.duration} ${draft.unit.toLowerCase()}`),
    );
  }

  return (
    <form className="ks-form" onSubmit={onSubmit} noValidate>
      <p className="ks-demo-flag">{copy.demoNote}</p>
      <div className="ks-form-grid">
        <label className="ks-field ks-field-wide">
          <span>{copy.fields.workType}</span>
          <select
            name="workType"
            value={draft.workType}
            onChange={(event) => update({ workType: event.target.value })}
          >
            <option value="">Select work</option>
            {copy.workTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        {draft.workType === copy.otherWorkType ? (
          <label className="ks-field ks-field-wide">
            <span>{copy.otherPlaceholder}</span>
            <input
              name="customWork"
              value={draft.customWork}
              onChange={(event) => update({ customWork: event.target.value })}
              placeholder={copy.otherPlaceholder}
            />
          </label>
        ) : null}
        <label className="ks-field">
          <span>{copy.fields.workers}</span>
          <input
            name="workers"
            inputMode="numeric"
            min={1}
            max={50}
            value={draft.workers}
            onChange={(event) => update({ workers: event.target.value.replace(/\D/g, "") })}
          />
        </label>
        <div className="ks-count-card" aria-live="polite">
          <strong key={draft.workers || "0"} className="ks-count">
            {draft.workers || "–"}
          </strong>
          <span>{copy.workersHint}</span>
        </div>
        <label className="ks-field ks-field-wide">
          <span>{copy.fields.location}</span>
          <input
            name="location"
            value={locationValue}
            onChange={(event) => {
              setLocationOverride(event.target.value);
              setPreview("");
              setError("");
            }}
          />
        </label>
        <label className="ks-field">
          <span>{copy.fields.date}</span>
          <input
            name="date"
            type="date"
            value={draft.date}
            onChange={(event) => update({ date: event.target.value })}
          />
        </label>
        <label className="ks-field">
          <span>{copy.fields.time}</span>
          <input
            name="time"
            type="time"
            value={draft.time}
            onChange={(event) => update({ time: event.target.value })}
          />
        </label>
        <label className="ks-field">
          <span>{copy.fields.duration}</span>
          <input
            name="duration"
            inputMode="numeric"
            min={1}
            value={draft.duration}
            onChange={(event) => update({ duration: event.target.value.replace(/\D/g, "") })}
          />
        </label>
        <label className="ks-field" htmlFor={`${formId}-unit`}>
          <span>{copy.fields.durationUnit}</span>
          <select
            id={`${formId}-unit`}
            name="durationUnit"
            value={draft.unit}
            onChange={(event) => update({ unit: event.target.value })}
          >
            {copy.durationUnits.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </label>
        <label className="ks-field ks-field-wide">
          <span>{copy.fields.instructions}</span>
          <textarea
            name="instructions"
            rows={3}
            value={draft.instructions}
            onChange={(event) => update({ instructions: event.target.value })}
          />
        </label>
      </div>
      {error ? (
        <p className="ks-form-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="ks-form-actions">
        <button className="ks-button ks-button-primary" type="submit">
          {copy.submitLabel}
        </button>
        {preview ? (
          <button
            className="ks-button ks-button-ghost"
            type="button"
            onClick={() => {
              setPreview("");
              setError("");
            }}
          >
            {copy.resetLabel}
          </button>
        ) : null}
      </div>
      {preview ? (
        <div className="ks-demo-result" role="status">
          <strong>{copy.successTitle}</strong>
          <p>{preview}</p>
        </div>
      ) : null}
    </form>
  );
}
