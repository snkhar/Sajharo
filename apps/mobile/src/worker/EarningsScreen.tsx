import { AppText, DemoNote, Screen, Surface, useTokens } from "../components/ui";
import { jobTitle, money, statusText } from "./format";
import { useWorker } from "./worker-context";

export function EarningsScreen() {
  const { copy } = useTokens();
  const { workspace } = useWorker();
  const completed = workspace.jobs.filter((job) => job.status === "completed");
  const total = completed.reduce((sum, job) => sum + job.sampleAmount, 0);
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.earnings.title}
      </AppText>
      <DemoNote>{copy.worker.earnings.note}</DemoNote>
      <Surface glow>
        <AppText size="sm" tone="muted">
          {copy.worker.earnings.total}
        </AppText>
        <AppText size="xl" weight="bold">
          {money(copy.worker.earnings.amount, total)}
        </AppText>
      </Surface>
      <AppText weight="bold">{copy.worker.earnings.completed}</AppText>
      {completed.length === 0 ? <AppText tone="muted">{copy.worker.earnings.empty}</AppText> : null}
      {completed.map((job) => (
        <Surface key={job.id}>
          <AppText weight="semibold">{jobTitle(copy, job.id)}</AppText>
          <AppText size="sm" tone="muted">
            {copy.worker.track[job.track]} · {statusText(copy, job)}
          </AppText>
          <AppText tone="accent" weight="semibold">
            {money(copy.worker.earnings.amount, job.sampleAmount)}
          </AppText>
        </Surface>
      ))}
    </Screen>
  );
}
