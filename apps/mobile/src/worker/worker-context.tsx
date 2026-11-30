import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  acceptRequest,
  advanceJob,
  cancelJob,
  rejectRequest,
  setServiceAvailability,
  toAdminWorkerSnapshot,
} from "@kaamsathi/shared";
import type { AdminWorkerSnapshot, AvailabilityState, JobActionResult, ServiceTrack, WorkerCategory, WorkerWorkspace } from "@kaamsathi/types";
import { demoWorkspace } from "./demo";

const STORAGE_KEY = "kaamsathi.worker.workspace";

type WorkerContextValue = {
  workspace: WorkerWorkspace;
  ready: boolean;
  snapshot: AdminWorkerSnapshot;
  notice: string;
  clearNotice: () => void;
  enterDemo: () => void;
  leaveDemo: () => void;
  saveProfile: (patch: {
    name: string;
    phone: string;
    email: string;
    city: string;
    primaryCategory: WorkerCategory;
    experienceYears: number;
    skillIds: string[];
  }) => void;
  setTrack: (track: ServiceTrack, state: AvailabilityState) => void;
  accept: (jobId: string) => JobActionResult;
  reject: (jobId: string) => JobActionResult;
  advance: (jobId: string) => JobActionResult;
  cancel: (jobId: string) => JobActionResult;
};

const WorkerContext = createContext<WorkerContextValue | null>(null);

function isWorkspace(value: unknown): value is WorkerWorkspace {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<WorkerWorkspace>;
  return Boolean(record.worker && Array.isArray(record.jobs));
}

export function WorkerProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<WorkerWorkspace>(demoWorkspace);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw) as unknown;
        if (isWorkspace(parsed)) setWorkspace(parsed);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(workspace)).catch(() => undefined);
  }, [ready, workspace]);

  const value = useMemo<WorkerContextValue>(() => {
    const apply = (result: JobActionResult) => {
      if (result.ok) setWorkspace(result.workspace);
      return result;
    };
    return {
      workspace,
      ready,
      snapshot: toAdminWorkerSnapshot(workspace),
      notice,
      clearNotice: () => setNotice(""),
      enterDemo: () => setWorkspace((current) => ({ ...current, entered: true })),
      leaveDemo: () => setWorkspace((current) => ({ ...current, entered: false })),
      saveProfile: (patch) =>
        setWorkspace((current) => ({
          ...current,
          entered: true,
          worker: { ...current.worker, ...patch, availability: current.worker.availability },
        })),
      setTrack: (track, state) =>
        setWorkspace((current) => setServiceAvailability(current, track, state, new Date().toISOString())),
      accept: (jobId) => apply(acceptRequest(workspace, jobId)),
      reject: (jobId) => apply(rejectRequest(workspace, jobId)),
      advance: (jobId) => apply(advanceJob(workspace, jobId)),
      cancel: (jobId) => apply(cancelJob(workspace, jobId)),
    };
  }, [notice, ready, workspace]);

  if (!ready) return null;
  return <WorkerContext.Provider value={value}>{children}</WorkerContext.Provider>;
}

export function useWorker() {
  const value = useContext(WorkerContext);
  if (!value) throw new Error("useWorker must be used within WorkerProvider");
  return value;
}
