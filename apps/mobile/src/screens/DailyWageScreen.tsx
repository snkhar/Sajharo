import { useEffect, useRef, useState } from "react";
import { TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { workCategoryIds, type WorkCategoryId } from "../content/customer";
import { fill } from "../i18n";
import { AppText, Chip, ChipRow, DemoNote, GhostButton, PrimaryButton, Screen, Surface, useTokens } from "../components/ui";
import type { HomeStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<HomeStackParamList, "DailyWage">;
type LabourError = keyof ReturnType<typeof useTokens>["copy"]["labour"]["errors"];

export function DailyWageScreen(_props: Props) {
  const { colors, config, location, weight, copy } = useTokens();
  const placeLabel = copy.locations[location];
  const [work, setWork] = useState<WorkCategoryId | "">("");
  const [custom, setCustom] = useState("");
  const [workers, setWorkers] = useState(2);
  const [place, setPlace] = useState(placeLabel);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState(4);
  const [unit, setUnit] = useState<"hours" | "days">("hours");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<LabourError[]>([]);
  const [ready, setReady] = useState(false);
  const lastPlace = useRef(placeLabel);

  useEffect(() => {
    setPlace((current) => (current === lastPlace.current ? placeLabel : current));
    lastPlace.current = placeLabel;
  }, [placeLabel]);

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
    const nextErrors: LabourError[] = [];
    const today = new Date().toISOString().slice(0, 10);
    if (!work) nextErrors.push("category");
    if (work === "other" && custom.trim().length < 3) nextErrors.push("custom");
    if (workers < 1 || workers > 50) nextErrors.push("workers");
    if (place.trim().length < 2) nextErrors.push("place");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) nextErrors.push("date");
    if (!/^\d{2}:\d{2}$/.test(time)) nextErrors.push("time");
    if (duration < 1) nextErrors.push("duration");
    setErrors(nextErrors);
    setReady(nextErrors.length === 0);
  }

  const label = work === "other" ? custom.trim() : work ? copy.work[work] : "";
  const preview = ready
    ? fill(copy.labour.preview, {
        workers,
        label,
        place: place.trim(),
        date,
        time,
        duration,
        unit: unit === "hours" ? copy.labour.hoursUnit : copy.labour.daysUnit,
      })
    : "";

  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.labour.title}
      </AppText>
      <AppText tone="muted">{copy.labour.body}</AppText>
      <DemoNote>{copy.labour.note}</DemoNote>

      <AppText weight="semibold">{copy.labour.category}</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {workCategoryIds.map((item) => (
          <Chip key={item} label={copy.work[item]} selected={work === item} onPress={() => setWork(item)} />
        ))}
      </View>
      {work === "other" ? (
        <TextInput
          value={custom}
          onChangeText={setCustom}
          placeholder={copy.labour.customPlaceholder}
          placeholderTextColor={colors.muted}
          style={fieldStyle()}
        />
      ) : null}

      <AppText weight="semibold">{copy.labour.workers}</AppText>
      <Surface>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <GhostButton label="−" onPress={() => setWorkers((value) => Math.max(1, value - 1))} />
          <AppText size="xl" weight="bold">
            {workers}
          </AppText>
          <GhostButton label="+" onPress={() => setWorkers((value) => Math.min(50, value + 1))} />
        </View>
      </Surface>

      <AppText weight="semibold">{copy.labour.location}</AppText>
      <TextInput
        value={place}
        onChangeText={setPlace}
        placeholder={copy.labour.locationPlaceholder}
        placeholderTextColor={colors.muted}
        style={fieldStyle()}
      />

      <AppText weight="semibold">{copy.labour.date}</AppText>
      <TextInput
        value={date}
        onChangeText={setDate}
        placeholder={copy.labour.datePlaceholder}
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        style={fieldStyle()}
      />

      <AppText weight="semibold">{copy.labour.time}</AppText>
      <TextInput
        value={time}
        onChangeText={setTime}
        placeholder={copy.labour.timePlaceholder}
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        style={fieldStyle()}
      />

      <AppText weight="semibold">{copy.labour.duration}</AppText>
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
        <Chip label={copy.labour.hours} selected={unit === "hours"} onPress={() => setUnit("hours")} />
        <Chip label={copy.labour.days} selected={unit === "days"} onPress={() => setUnit("days")} />
      </ChipRow>

      <AppText weight="semibold">{copy.labour.notes}</AppText>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder={copy.labour.notesPlaceholder}
        placeholderTextColor={colors.muted}
        multiline
        style={[fieldStyle(), { minHeight: 96, textAlignVertical: "top", paddingTop: 12 }]}
      />

      {errors.length > 0 ? (
        <View accessibilityRole="alert" style={{ gap: 4 }}>
          {errors.map((error) => (
            <AppText key={error} size="sm" tone="accent">
              {copy.labour.errors[error]}
            </AppText>
          ))}
        </View>
      ) : null}

      <PrimaryButton label={copy.labour.submit} onPress={submit} />
      {preview ? (
        <Surface glow>
          <AppText weight="bold">{copy.common.demoPreview}</AppText>
          <AppText size="sm">{preview}</AppText>
          {notes.trim() ? <AppText size="sm" tone="muted">{notes.trim()}</AppText> : null}
          <GhostButton
            label={copy.labour.edit}
            onPress={() => {
              setReady(false);
              setErrors([]);
            }}
          />
        </Surface>
      ) : null}
    </Screen>
  );
}
