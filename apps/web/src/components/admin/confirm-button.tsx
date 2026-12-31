"use client";

import { useState } from "react";

/** A remove button that asks once before it acts. */
export function ConfirmButton({ label = "Remove", disabled, onConfirm }: { label?: string; disabled: boolean; onConfirm: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="button quiet small" onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  }
  return (
    <>
      <button type="button" className="button danger small" disabled={disabled} onClick={onConfirm}>
        Yes, remove
      </button>
      <button type="button" className="button quiet small" onClick={() => setAsking(false)}>
        Keep
      </button>
    </>
  );
}
