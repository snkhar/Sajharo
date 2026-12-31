"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/data/client";
import { previewUser } from "@/data/preview-store";
import type { User } from "@/data/types";

/** Undefined while checking, null when signed out. */
type Session = User | null | undefined;

const SessionContext = createContext<Session>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Session>(supabase ? undefined : previewUser);

  useEffect(() => {
    if (!supabase) {
      return;
    }
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser((current) => {
        const next = session ? { id: session.user.id, email: session.user.email ?? null } : null;
        // The token refreshes often. Keep the same object so pages do not reload each time.
        return current && next && current.id === next.id ? current : next;
      });
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return <SessionContext value={user}>{children}</SessionContext>;
}

export function useUser(): Session {
  return useContext(SessionContext);
}

export function SignIn({ title, reason }: { title: string; reason: string }) {
  const [failed, setFailed] = useState(false);

  async function start() {
    setFailed(false);
    const { error } = (await supabase?.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}${window.location.pathname}` },
    })) ?? { error: null };
    setFailed(Boolean(error));
  }

  return (
    <div className="empty">
      <h1>{title}</h1>
      <p>{reason}</p>
      <button type="button" className="button" onClick={start}>
        Continue with Google
      </button>
      {failed ? (
        <p role="alert" className="error">
          Sign-in did not open. Check your internet and try again.
        </p>
      ) : null}
    </div>
  );
}
