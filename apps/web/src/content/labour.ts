import type { LabourPageCopy } from "@kaamsathi/shared";

export const labourContent: LabourPageCopy = {
  eyebrow: "Daily wage labour",
  title: "Request a crew. KaamSathi sends the workers.",
  description:
    "Construction, loading, house shifting, cleaning labour, farm work, events, and general labour. You describe the job. You do not browse or select individual workers.",
  arrangeNote: "This is a platform-assigned request. KaamSathi arranges the crew.",
  demoNote: "Demo form. Nothing is saved or sent.",
  submitLabel: "Preview labour request",
  resetLabel: "Edit request",
  requiredMessage: "Complete the required fields. This preview stays in your browser.",
  successTitle: "Demo only — this request was not sent",
  successBody:
    "In the live product, KaamSathi would arrange {count} worker(s) for {work} in {location}, starting {when} for {duration}. No booking was created.",
  workTypes: [
    "Construction labour",
    "Loading and unloading",
    "House shifting",
    "Cleaning labour",
    "Farming and agricultural work",
    "Event helpers",
    "General labour",
    "Other",
  ],
  otherWorkType: "Other",
  otherPlaceholder: "Describe the custom work",
  fields: {
    workType: "Type of work",
    workers: "Number of workers",
    location: "Work location",
    date: "Required date",
    time: "Starting time",
    duration: "Duration",
    durationUnit: "Duration unit",
    instructions: "Additional instructions",
  },
  durationUnits: ["Hours", "Days"],
  workersHint: "Workers requested",
};
