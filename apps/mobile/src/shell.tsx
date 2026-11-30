import { createContext, useContext, useState, type ReactNode } from "react";

export type AppArea = "customer" | "worker";

const AppModeContext = createContext<{ area: AppArea; setArea: (area: AppArea) => void } | null>(null);

export function AppShell({ children }: { children: ReactNode }) {
  const [area, setArea] = useState<AppArea>("customer");
  return <AppModeContext.Provider value={{ area, setArea }}>{children}</AppModeContext.Provider>;
}

export function useAppMode() {
  const value = useContext(AppModeContext);
  if (!value) throw new Error("useAppMode must be used within AppShell");
  return value;
}
