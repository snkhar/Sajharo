"use client";

import { useCallback, useEffect, useState } from "react";

type Loaded<T> = { key: string; data?: T; failed?: boolean };

/**
 * Loads data when `key` changes and each time the page is shown again.
 * `load` should depend only on what is in `key`. A null key waits.
 */
export function useLoad<T>(key: string | null, load: () => Promise<T>) {
  const [result, setResult] = useState<Loaded<T> | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (key === null) {
      return;
    }
    let current = true;
    load().then(
      (data) => current && setResult({ key, data }),
      (error: unknown) => {
        console.error(error);
        if (current) setResult({ key, failed: true });
      },
    );
    return () => {
      current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` stands for everything `load` uses
  }, [key, round]);

  const reload = useCallback(() => setRound((value) => value + 1), []);
  const fresh = result && result.key === key ? result : null;
  return { data: fresh?.data, failed: fresh?.failed ?? false, reload };
}
