import { useState } from "react";
import { TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { workCategories } from "../content/customer";
import { AppText, Chip, ChipRow, DemoNote, GhostButton, PrimaryButton, Screen, Surface, useTokens } from "../components/ui";
import type { HomeStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<HomeStackParamList, "DailyWage">;

export function DailyWageScreen(_props: Props) {
  const { colors, config, location, weight } = useTokens();
  const [work, setWork] = useState("");
  const [custom, setCustom] = useState("");
  const [workers, setWorkers] = useState(2);
  const [place, setPlace] = useState(location);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState(4);
  const [unit, setUnit] = useState<"Hours" | "Days">("Hours");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [preview, setPreview] = useState("");

  function fieldStyle() {
    return {
      minHeight: 48,
      borderRadius: config.radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surfaceMuted,
      color: colors.text,
      paddingHorizontal: 12,
      fontSize: config.typography.size.md,
      fontWeight: weight("medium"),
    } as const;
  }

  function submit() {
    const nextErrors: string[] = [];
    const today = new Date().toISOString().slice(0, 10);
    if (!work) nextErrors.push("Choose a work category.");
    if (work === "Other" && custom.trim().length < 3) nextErrors.push("Describe the custom work in at least 3 characters.");
    if (workers < 1 || workers > 50) nextErrors.push("Choose between 1 and 50 workers.");
    if (place.trim().length < 2) nextErrors.push("Enter the work location.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) nextErrors.push("Enter today or a future date as YYYY-MM-DD.");
    if (!/^\d{2}:\d{2}$/.test(time)) nextErrors.push("Enter a start time as HH:MM.");
    if (duration < 1) nextErrors.push("Duration must be at least 1.");
    setErrors(nextErrors);
    if (nextErrors.length > 0) {
      setPreview("");
      return;
    }
    const label = work === "Other" ? custom.trim() : work;
    setPreview(
      `Demo only. KaamSathi would arrange ${workers} worker(s) for ${label} in ${place.trim()}, starting ${date} at ${time} for ${duration} ${unit.toLowerCase()}. No request was sent.`,
    );
  }

  return (
    <Screen>
      <AppText size="xl" weight="bold">
        Request a crew
      </AppText>
      <AppText tone="muted">
        KaamSathi arranges and sends the workers. You describe the job. You do not browse or choose individual workers.
      </AppText>
      <DemoNote>Nothing in this form is saved or sent.</DemoNote>

      <AppText weight="semibold">Work category</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {workCategories.map((item) => (
          <Chip key={item} label={item} selected={work === item} onPress={() => setWork(item)} />
        ))}
      </View>
      {work === "Other" ? (
        <TextInput value={custom} onChangeText={setCustom} placeholder="Describe the work" placeholderTextColor={colors.muted} style={fieldStyle()} />
      ) : null}

      <AppText weight="semibold">Number of workers</AppText>
      <Surface>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <GhostButton label="−" onPress={() => setWorkers((value) => Math.max(1, value - 1))} />
          <AppText size="xl" weight="bold">
            {workers}
          </AppText>
          <GhostButton label="+" onPress={() => setWorkers((value) => Math.min(50, value + 1))} />
        </View>
      </Surface>

      <AppText weight="semibold">Work location</AppText>
      <TextInput value={place} onChangeText={setPlace} placeholder="Where should the crew go?" placeholderTextColor={colors.muted} style={fieldStyle()} />

      <AppText weight="semibold">Required date</AppText>
      <TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor={colors.muted} autoCapitalize="none" style={fieldStyle()} />

      <AppText weight="semibold">Starting time</AppText>
      <TextInput value={time} onChangeText={setTime} placeholder="HH:MM" placeholderTextColor={colors.muted} autoCapitalize="none" style={fieldStyle()} />

      <AppText weight="semibold">Duration</AppText>
      <Surface>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <GhostButton label="−" onPress={() => setDuration((value) => Math.max(1, value - 1))} />
          <AppText size="xl" weight="bold">
            {duration}
          </AppText>
          <GhostButton label="+" onPress={() => setDuration((value) => value + 1)} />
        </View>
      </Surface>
      <ChipRow>
        <Chip label="Hours" selected={unit === "Hours"} onPress={() => setUnit("Hours")} />
        <Chip label="Days" selected={unit === "Days"} onPress={() => setUnit("Days")} />
      </ChipRow>

      <AppText weight="semibold">Additional instructions</AppText>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="Optional notes for the crew"
        placeholderTextColor={colors.muted}
        multiline
        style={[fieldStyle(), { minHeight: 96, textAlignVertical: "top", paddingTop: 12 }]}
      />

      {errors.length > 0 ? (
        <View accessibilityRole="alert" style={{ gap: 4 }}>
          {errors.map((error) => (
            <AppText key={error} size="sm" tone="accent">
              {error}
            </AppText>
          ))}
        </View>
      ) : null}

      <PrimaryButton label="Preview labour request" onPress={submit} />
      {preview ? (
        <Surface glow>
          <AppText weight="bold">Demo preview</AppText>
          <AppText size="sm">{preview}</AppText>
          {notes.trim() ? <AppText size="sm" tone="muted">{notes.trim()}</AppText> : null}
          <GhostButton
            label="Edit request"
            onPress={() => {
              setPreview("");
              setErrors([]);
            }}
          />
        </Surface>
      ) : null}
    </Screen>
  );
}
