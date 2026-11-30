import { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { demoRequests, type RequestStatus } from "../content/customer";
import { AppText, Chip, ChipRow, DemoNote, PressCard, Screen, Surface, useTokens } from "../components/ui";
import type { RequestsStackParamList } from "../navigation/types";

type ListProps = NativeStackScreenProps<RequestsStackParamList, "RequestsMain">;
type DetailProps = NativeStackScreenProps<RequestsStackParamList, "RequestDetail">;

const filterIds: ("all" | RequestStatus)[] = ["all", "active", "completed", "cancelled"];

export function RequestsScreen({ navigation }: ListProps) {
  const { copy } = useTokens();
  const [filter, setFilter] = useState<(typeof filterIds)[number]>("all");
  const items = demoRequests.filter((item) => filter === "all" || item.status === filter);
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.requests.title}
      </AppText>
      <DemoNote>{copy.requests.note}</DemoNote>
      <ChipRow>
        {filterIds.map((item) => (
          <Chip key={item} label={copy.requests.filters[item]} selected={filter === item} onPress={() => setFilter(item)} />
        ))}
      </ChipRow>
      {items.map((item) => {
        const detail = copy.requests[item.id];
        return (
          <PressCard key={item.id} onPress={() => navigation.navigate("RequestDetail", { requestId: item.id })}>
            <AppText size="xs" tone="accent" weight="bold">
              {copy.requests.flow[item.flow]} · {copy.requests.filters[item.status]}
            </AppText>
            <AppText weight="bold">{detail.title}</AppText>
            <AppText size="sm" tone="muted">
              {copy.locations[item.place]} · {detail.when}
            </AppText>
          </PressCard>
        );
      })}
      {items.length === 0 ? <AppText tone="muted">{copy.requests.empty}</AppText> : null}
    </Screen>
  );
}

export function RequestDetailScreen({ route }: DetailProps) {
  const { copy } = useTokens();
  const item = demoRequests.find((request) => request.id === route.params.requestId);
  if (!item) {
    return (
      <Screen>
        <AppText>{copy.requests.missing}</AppText>
      </Screen>
    );
  }
  const detail = copy.requests[item.id];
  return (
    <Screen>
      <DemoNote>{copy.requests.detailNote}</DemoNote>
      <AppText size="xl" weight="bold">
        {detail.title}
      </AppText>
      <AppText tone="muted">
        {copy.locations[item.place]} · {detail.when}
      </AppText>
      <AppText>{detail.summary}</AppText>
      <Surface>
        {item.steps.map((step, index) => (
          <View key={`${item.id}-${index}`} style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
            <AppText tone={step === "stopped" ? "muted" : "accent"} weight="bold">
              {step === "done" ? "●" : step === "current" ? "◐" : step === "stopped" ? "○" : "·"}
            </AppText>
            <AppText>{detail.steps[index]}</AppText>
          </View>
        ))}
      </Surface>
    </Screen>
  );
}
