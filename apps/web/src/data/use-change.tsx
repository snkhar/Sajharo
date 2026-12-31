"use client";

import { useState } from "react";

/** Runs one change at a time, then calls `done`, usually to load the page's data again. */
export function useChange(done: () => void) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run(change: () => Promise<unknown>): Promise<boolean> {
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
