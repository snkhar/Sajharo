import { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { WorkJob } from "@kaamsathi/types";
import { AppText, DemoNote, GhostButton, PressCard, PrimaryButton, Screen, Surface, useTokens } from "../components/ui";
import { fill } from "../i18n";
import { jobTitle, jobWhen, statusText } from "./format";
import type { WorkerJobStackParamList, WorkerRequestStackParamList } from "./types";
import { useWorker } from "./worker-context";

type RequestListProps = NativeStackScreenProps<WorkerRequestStackParamList, "RequestList">;
type JobListProps = NativeStackScreenProps<WorkerJobStackParamList, "JobList">;
type HistoryProps = NativeStackScreenProps<WorkerJobStackParamList, "JobHistory">;
type DetailProps = { route: { params: { jobId: string } } };

export function RequestListScreen({ navigation }: RequestListProps) {
  const { copy } = useTokens();
  const { workspace, accept, reject } = useWorker();
  const [message, setMessage] = useState("");
  const pending = workspace.jobs.filter((job) => job.status === "pending");
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.requests.title}
      </AppText>
      <DemoNote>{copy.worker.requests.note}</DemoNote>
      {message ? <AppText tone="accent">{message}</AppText> : null}
      {pending.length === 0 ? <AppText tone="muted">{copy.worker.requests.empty}</AppText> : null}
      {pending.map((job) => (
        <Surface key={job.id}>
          <JobSummary job={job} />
          <View style={{ gap: 8 }}>
            <PrimaryButton
              label={copy.worker.requests.accept}
              onPress={() => {
                const result = accept(job.id);
                if (!result.ok && result.reason === "away") setMessage(copy.worker.requests.awayBlock);
                else if (result.ok) setMessage(copy.worker.requests.accepted);
                else setMessage(copy.worker.jobs.missing);
              }}
            />
            <GhostButton
              label={copy.worker.requests.reject}
              onPress={() => {
                const result = reject(job.id);
                setMessage(result.ok ? copy.worker.requests.rejected : copy.worker.jobs.missing);
              }}
            />
            <GhostButton label={copy.worker.home.openJob} onPress={() => navigation.navigate("JobDetail", { jobId: job.id })} />
          </View>
        </Surface>
      ))}
    </Screen>
  );
}

export function JobListScreen({ navigation }: JobListProps) {
  const { copy } = useTokens();
  const { workspace } = useWorker();
  const active = workspace.jobs.filter((job) => job.status === "accepted" || job.status === "assigned" || job.status === "in_progress");
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.jobs.title}
      </AppText>
      <DemoNote>{copy.worker.jobs.note}</DemoNote>
      <GhostButton label={copy.worker.jobs.history} onPress={() => navigation.navigate("JobHistory")} />
      {active.length === 0 ? <AppText tone="muted">{copy.worker.jobs.empty}</AppText> : null}
      {active.map((job) => (
        <PressCard key={job.id} onPress={() => navigation.navigate("JobDetail", { jobId: job.id })}>
          <JobSummary job={job} />
        </PressCard>
      ))}
    </Screen>
  );
}

export function JobHistoryScreen({ navigation }: HistoryProps) {
  const { copy } = useTokens();
  const { workspace } = useWorker();
  const closed = workspace.jobs.filter((job) => job.status === "completed" || job.status === "cancelled");
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.jobs.history}
      </AppText>
      {closed.length === 0 ? <AppText tone="muted">{copy.worker.jobs.historyEmpty}</AppText> : null}
      {closed.map((job) => (
        <PressCard key={job.id} onPress={() => navigation.navigate("JobDetail", { jobId: job.id })}>
          <JobSummary job={job} />
        </PressCard>
      ))}
    </Screen>
  );
}

export function JobDetailScreen({ route }: DetailProps) {
  const { copy } = useTokens();
  const { workspace, accept, reject, advance, cancel } = useWorker();
  const [message, setMessage] = useState("");
  const job = workspace.jobs.find((item) => item.id === route.params.jobId);
  const availability = workspace.worker.availability;
  if (!job) {
    return (
      <Screen>
        <AppText>{copy.worker.jobs.missing}</AppText>
      </Screen>
    );
  }
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {jobTitle(copy, job.id)}
      </AppText>
      <DemoNote>{copy.worker.jobs.detailNote}</DemoNote>
      <Surface>
        <AppText>{jobWhen(copy, job.id)}</AppText>
        <AppText>
          {copy.worker.track[job.track]} · {copy.worker.categories[job.category]}
        </AppText>
        <AppText weight="semibold">{statusText(copy, job)}</AppText>
        <AppText size="sm" tone="muted">
          {fill(copy.worker.jobs.availabilityNow, {
            daily: copy.worker.availability[availability.dailyWage.state],
            home: copy.worker.availability[availability.homeService.state],
          })}
        </AppText>
      </Surface>
      {message ? <AppText tone="accent">{message}</AppText> : null}
      {job.status === "pending" ? (
        <>
          <PrimaryButton
            label={copy.worker.requests.accept}
            onPress={() => {
              const result = accept(job.id);
              if (!result.ok && result.reason === "away") setMessage(copy.worker.requests.awayBlock);
              else if (result.ok) setMessage(copy.worker.requests.accepted);
              else setMessage(copy.worker.jobs.missing);
            }}
          />
          <GhostButton
            label={copy.worker.requests.reject}
            onPress={() => setMessage(reject(job.id).ok ? copy.worker.requests.rejected : copy.worker.jobs.missing)}
          />
        </>
      ) : null}
      {job.status === "accepted" ? (
        <PrimaryButton label={copy.worker.jobs.assign} onPress={() => advance(job.id)} />
      ) : null}
      {job.status === "assigned" ? (
        <PrimaryButton label={copy.worker.jobs.start} onPress={() => advance(job.id)} />
      ) : null}
      {job.status === "in_progress" ? (
        <PrimaryButton label={copy.worker.jobs.complete} onPress={() => advance(job.id)} />
      ) : null}
      {job.status === "accepted" || job.status === "assigned" || job.status === "in_progress" ? (
        <GhostButton label={copy.worker.jobs.cancel} onPress={() => cancel(job.id)} />
      ) : null}
    </Screen>
  );
}

function JobSummary({ job }: { job: WorkJob }) {
  const { copy } = useTokens();
  return (
    <View style={{ gap: 4 }}>
      <AppText weight="bold">{jobTitle(copy, job.id)}</AppText>
      <AppText size="sm" tone="muted">
        {jobWhen(copy, job.id)}
      </AppText>
      <AppText size="sm">
        {copy.worker.track[job.track]} · {statusText(copy, job)}
      </AppText>
    </View>
  );
}
