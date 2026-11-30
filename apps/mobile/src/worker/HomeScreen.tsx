import { useNavigation } from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { View } from "react-native";
import { currentAssignment, lastAvailabilityUpdate } from "@kaamsathi/shared";
import type { AvailabilityState } from "@kaamsathi/types";
import { AppText, Chip, DemoNote, PressCard, Screen, Surface, useTokens } from "../components/ui";
import { fill } from "../i18n";
import { jobTitle, stamp, statusText } from "./format";
import type { WorkerTabParamList } from "./types";
import { useWorker } from "./worker-context";

export function WorkerHomeScreen() {
  const { copy } = useTokens();
  const navigation = useNavigation<BottomTabNavigationProp<WorkerTabParamList>>();
  const { workspace, setTrack, snapshot } = useWorker();
  const availability = workspace.worker.availability;
  const current = currentAssignment(workspace.jobs);
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.home.title}
      </AppText>
      <DemoNote>{copy.worker.home.body}</DemoNote>
      <Surface>
        <AppText weight="bold">{copy.worker.home.overall}</AppText>
        <AppText tone="accent" weight="semibold">
          {copy.worker.overall[snapshot.overallAvailability]}
        </AppText>
        <AppText size="sm" tone="muted">
          {fill(copy.worker.home.updated, { time: stamp(snapshot.lastAvailabilityUpdate) })}
        </AppText>
      </Surface>
      <TrackControl
        title={copy.worker.home.dailyTitle}
        body={copy.worker.home.dailyBody}
        state={availability.dailyWage.state}
        updated={availability.dailyWage.updatedAt}
        onChange={(state) => setTrack("daily_wage", state)}
      />
      <TrackControl
        title={copy.worker.home.homeTitle}
        body={copy.worker.home.homeBody}
        state={availability.homeService.state}
        updated={availability.homeService.updatedAt}
        onChange={(state) => setTrack("home_service", state)}
      />
      <AppText size="lg" weight="bold">
        {copy.worker.home.current}
      </AppText>
      {current ? (
        <PressCard
          onPress={() => navigation.navigate("WorkerJobs", { screen: "JobDetail", params: { jobId: current.id } })}
        >
          <AppText weight="bold">{jobTitle(copy, current.id)}</AppText>
          <AppText size="sm" tone="muted">
            {copy.worker.track[current.track]} · {statusText(copy, current)}
          </AppText>
          <AppText size="sm" tone="accent">
            {copy.worker.home.openJob}
          </AppText>
        </PressCard>
      ) : (
        <AppText tone="muted">{copy.worker.home.noCurrent}</AppText>
      )}
      <AppText size="xs" tone="muted">
        {fill(copy.worker.home.updated, { time: stamp(lastAvailabilityUpdate(availability)) })}
      </AppText>
    </Screen>
  );
}

function TrackControl({
  title,
  body,
  state,
  updated,
  onChange,
}: {
  title: string;
  body: string;
  state: AvailabilityState;
  updated: string;
  onChange: (state: AvailabilityState) => void;
}) {
  const { copy } = useTokens();
  const options: AvailabilityState[] = ["active", "away"];
  return (
    <Surface>
      <AppText weight="bold">{title}</AppText>
      <AppText size="sm" tone="muted">
        {body}
      </AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {options.map((option) => (
          <Chip key={option} label={copy.worker.availability[option]} selected={state === option} onPress={() => onChange(option)} />
        ))}
      </View>
      <AppText size="xs" tone="muted">
        {fill(copy.worker.home.updated, { time: stamp(updated) })}
      </AppText>
    </Surface>
  );
}
