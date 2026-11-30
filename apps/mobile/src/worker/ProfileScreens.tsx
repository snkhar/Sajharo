import { useState } from "react";
import { TextInput, View, type TextStyle } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { WorkerCategory } from "@kaamsathi/types";
import { AppText, Chip, DemoNote, PressCard, PrimaryButton, Screen, Surface, useTokens } from "../components/ui";
import { fill } from "../i18n";
import { useAppMode } from "../shell";
import type { ThemeChoice } from "../theme/customer-context";
import { skillIds, workerCategories, type SkillId } from "./demo";
import { cityName, skillName } from "./format";
import type { WorkerProfileStackParamList } from "./types";
import { useWorker } from "./worker-context";

type MainProps = NativeStackScreenProps<WorkerProfileStackParamList, "WorkerProfileMain">;
type PersonalProps = NativeStackScreenProps<WorkerProfileStackParamList, "WorkerPersonal">;
type SkillsProps = NativeStackScreenProps<WorkerProfileStackParamList, "WorkerSkills">;

export function WorkerProfileScreen({ navigation }: MainProps) {
  const { copy } = useTokens();
  const { workspace } = useWorker();
  const worker = workspace.worker;
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.profile.title}
      </AppText>
      <DemoNote>{copy.worker.profile.demo}</DemoNote>
      <Surface>
        <AppText size="lg" weight="bold">
          {worker.name}
        </AppText>
        <AppText size="sm" tone="muted">
          {copy.worker.profile.id}: {worker.id}
        </AppText>
        <AppText>{copy.worker.categories[worker.primaryCategory]}</AppText>
        <AppText size="sm">{cityName(copy, worker.city)}</AppText>
        <AppText size="sm">{fill(copy.worker.profile.experience, { years: worker.experienceYears })}</AppText>
        <AppText size="sm" tone="accent">
          {copy.worker.profile[worker.verification]}
        </AppText>
      </Surface>
      <PressCard onPress={() => navigation.navigate("WorkerPersonal")}>
        <AppText weight="bold">{copy.worker.profile.personal}</AppText>
      </PressCard>
      <PressCard onPress={() => navigation.navigate("WorkerSkills")}>
        <AppText weight="bold">{copy.worker.profile.skills}</AppText>
        <AppText size="sm" tone="muted">
          {worker.skillIds.map((id) => skillName(copy, id)).join(", ")}
        </AppText>
      </PressCard>
      <PressCard onPress={() => navigation.navigate("WorkerVerification")}>
        <AppText weight="bold">{copy.worker.profile.verification}</AppText>
        <AppText size="sm" tone="muted">
          {copy.worker.profile[worker.verification]}
        </AppText>
      </PressCard>
      <PressCard onPress={() => navigation.navigate("WorkerSettings")}>
        <AppText weight="bold">{copy.worker.profile.settings}</AppText>
      </PressCard>
    </Screen>
  );
}

export function WorkerPersonalScreen(_props: PersonalProps) {
  const { colors, config, copy, weight } = useTokens();
  const { workspace, saveProfile } = useWorker();
  const worker = workspace.worker;
  const [name, setName] = useState(worker.name);
  const [phone, setPhone] = useState(worker.phone);
  const [email, setEmail] = useState(worker.email);
  const [city, setCity] = useState(worker.city);
  const [years, setYears] = useState(String(worker.experienceYears));
  const [category, setCategory] = useState<WorkerCategory>(worker.primaryCategory);
  const [message, setMessage] = useState("");
  const field = inputStyle(colors, config.radius.md, config.typography.size.md, weight("medium"));
  return (
    <Screen>
      <AppText size="lg" weight="bold">
        {copy.worker.profile.personal}
      </AppText>
      <Labeled label={copy.worker.gate.name} value={name} onChange={setName} style={field} />
      <Labeled label={copy.worker.gate.phone} value={phone} onChange={setPhone} style={field} />
      <Labeled label={copy.worker.gate.email} value={email} onChange={setEmail} style={field} />
      <Labeled label={copy.worker.gate.city} value={city} onChange={setCity} style={field} />
      <Labeled label={copy.worker.gate.experience} value={years} onChange={setYears} style={field} />
      <AppText weight="semibold">{copy.worker.gate.category}</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {workerCategories.map((item) => (
          <Chip key={item} label={copy.worker.categories[item]} selected={category === item} onPress={() => setCategory(item)} />
        ))}
      </View>
      {message ? <AppText tone="accent">{message}</AppText> : null}
      <PrimaryButton
        label={copy.worker.profile.save}
        onPress={() => {
          if (name.trim().length < 2 || !email.includes("@")) {
            setMessage(copy.worker.gate.nameError);
            return;
          }
          const experienceYears = Number(years);
          saveProfile({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            city: city.trim() || worker.city,
            primaryCategory: category,
            experienceYears: Number.isFinite(experienceYears) ? Math.max(0, Math.min(60, experienceYears)) : worker.experienceYears,
            skillIds: worker.skillIds,
          });
          setMessage(copy.worker.profile.saved);
        }}
      />
    </Screen>
  );
}

export function WorkerSkillsScreen(_props: SkillsProps) {
  const { copy } = useTokens();
  const { workspace, saveProfile } = useWorker();
  const worker = workspace.worker;
  const [skills, setSkills] = useState<string[]>(worker.skillIds);
  const [category, setCategory] = useState<WorkerCategory>(worker.primaryCategory);
  const [message, setMessage] = useState("");
  function toggle(skill: SkillId) {
    setSkills((current) => (current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]));
  }
  return (
    <Screen>
      <AppText size="lg" weight="bold">
        {copy.worker.profile.skills}
      </AppText>
      <AppText weight="semibold">{copy.worker.gate.category}</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {workerCategories.map((item) => (
          <Chip key={item} label={copy.worker.categories[item]} selected={category === item} onPress={() => setCategory(item)} />
        ))}
      </View>
      <AppText weight="semibold">{copy.worker.gate.skills}</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {skillIds.map((skill) => (
          <Chip key={skill} label={copy.worker.skills[skill]} selected={skills.includes(skill)} onPress={() => toggle(skill)} />
        ))}
      </View>
      {message ? <AppText tone="accent">{message}</AppText> : null}
      <PrimaryButton
        label={copy.worker.profile.save}
        onPress={() => {
          saveProfile({
            name: worker.name,
            phone: worker.phone,
            email: worker.email,
            city: worker.city,
            primaryCategory: category,
            experienceYears: worker.experienceYears,
            skillIds: skills,
          });
          setMessage(copy.worker.profile.saved);
        }}
      />
    </Screen>
  );
}

export function WorkerVerificationScreen() {
  const { copy } = useTokens();
  const { workspace } = useWorker();
  return (
    <Screen>
      <AppText size="lg" weight="bold">
        {copy.worker.profile.verification}
      </AppText>
      <DemoNote>{copy.worker.profile.verificationBody}</DemoNote>
      <Surface>
        <AppText weight="semibold">{copy.worker.profile[workspace.worker.verification]}</AppText>
      </Surface>
    </Screen>
  );
}

export function WorkerSettingsScreen() {
  const { copy, language, setLanguage, theme, setTheme } = useTokens();
  const { setArea } = useAppMode();
  const { leaveDemo } = useWorker();
  const themes: ThemeChoice[] = ["light", "dark", "system"];
  return (
    <Screen>
      <AppText size="lg" weight="bold">
        {copy.worker.profile.settings}
      </AppText>
      <Surface>
        <AppText weight="bold">{copy.settings.language}</AppText>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <Chip label={copy.profile.english} selected={language === "en"} onPress={() => setLanguage("en")} />
          <Chip label={copy.profile.nepali} selected={language === "ne"} onPress={() => setLanguage("ne")} />
        </View>
      </Surface>
      <Surface>
        <AppText weight="bold">{copy.settings.appearance}</AppText>
        <AppText size="sm" tone="muted">
          {copy.settings.appearanceDetail}
        </AppText>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {themes.map((item) => (
            <Chip
              key={item}
              label={item === "light" ? copy.settings.light : item === "dark" ? copy.settings.dark : copy.settings.system}
              selected={theme === item}
              onPress={() => setTheme(item)}
            />
          ))}
        </View>
      </Surface>
      <PrimaryButton label={copy.worker.profile.customerApp} onPress={() => setArea("customer")} />
      <PrimaryButton label={copy.worker.profile.leave} onPress={leaveDemo} />
    </Screen>
  );
}

function Labeled({
  label,
  value,
  onChange,
  style,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  style: object;
}) {
  return (
    <View style={{ gap: 6 }}>
      <AppText weight="semibold">{label}</AppText>
      <TextInput value={value} onChangeText={onChange} style={style} />
    </View>
  );
}

function inputStyle(
  colors: { text: string; border: string; surface: string },
  radius: number,
  size: number,
  fontWeight: TextStyle["fontWeight"],
) {
  return {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    color: colors.text,
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    fontSize: size,
    fontWeight,
  };
}
