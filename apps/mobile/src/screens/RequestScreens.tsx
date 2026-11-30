import { useState } from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { demoRequests, type RequestStatus } from "../content/customer";
import { AppText, Chip, ChipRow, DemoNote, PressCard, Screen, Surface } from "../components/ui";
import type { RequestsStackParamList } from "../navigation/types";

type ListProps = NativeStackScreenProps<RequestsStackParamList, "RequestsMain">;
type DetailProps = NativeStackScreenProps<RequestsStackParamList, "RequestDetail">;

const filters: { id: "all" | RequestStatus; label: string }[] = [
  { id: "all", label: "History" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

export function RequestsScreen({ navigation }: ListProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const items = demoRequests.filter((item) => filter === "all" || item.status === filter);
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        My requests
      </AppText>
      <DemoNote>Sample booking history. These requests were not sent to KaamSathi.</DemoNote>
      <ChipRow>
        {filters.map((item) => (
          <Chip key={item.id} label={item.label} selected={filter === item.id} onPress={() => setFilter(item.id)} />
        ))}
      </ChipRow>
      {items.map((item) => (
        <PressCard key={item.id} onPress={() => navigation.navigate("RequestDetail", { requestId: item.id })}>
          <AppText size="xs" tone="accent" weight="bold">
            {item.flow === "labour" ? "DAILY WAGE" : "HOME SERVICE"} · {item.status.toUpperCase()}
          </AppText>
          <AppText weight="bold">{item.title}</AppText>
          <AppText size="sm" tone="muted">
            {item.place} · {item.when}
          </AppText>
        </PressCard>
      ))}
      {items.length === 0 ? <AppText tone="muted">No sample requests in this view.</AppText> : null}
    </Screen>
  );
}

export function RequestDetailScreen({ route }: DetailProps) {
  const item = demoRequests.find((request) => request.id === route.params.requestId);
  if (!item) {
    return (
      <Screen>
        <AppText>That sample request is not available.</AppText>
      </Screen>
    );
  }
  return (
    <Screen>
      <DemoNote>Status tracking uses sample data only.</DemoNote>
      <AppText size="xl" weight="bold">
        {item.title}
      </AppText>
      <AppText tone="muted">
        {item.place} · {item.when}
      </AppText>
      <AppText>{item.summary}</AppText>
      <Surface>
        {item.steps.map((step) => (
          <View key={step.label} style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
            <AppText tone={step.state === "stopped" ? "muted" : "accent"} weight="bold">
              {step.state === "done" ? "●" : step.state === "current" ? "◐" : step.state === "stopped" ? "○" : "·"}
            </AppText>
            <AppText>{step.label}</AppText>
          </View>
        ))}
      </Surface>
    </Screen>
  );
}
