import { useState } from "react";
import { TextInput, View, type TextStyle } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { WorkerCategory } from "@kaamsathi/types";
import { AppText, Chip, DemoNote, PrimaryButton, Screen, useTokens } from "../components/ui";
import { skillIds, workerCategories, type SkillId } from "./demo";
import type { GateParamList } from "./types";
import { useWorker } from "./worker-context";

type LoginProps = NativeStackScreenProps<GateParamList, "Login">;
type RegisterProps = NativeStackScreenProps<GateParamList, "Register">;

export function LoginScreen({ navigation }: LoginProps) {
  const { colors, config, copy, weight } = useTokens();
  const { enterDemo } = useWorker();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.gate.loginTitle}
      </AppText>
      <DemoNote>{copy.worker.gate.loginBody}</DemoNote>
      <AppText weight="semibold">{copy.worker.gate.phone}</AppText>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        placeholder={copy.worker.gate.phonePlaceholder}
        placeholderTextColor={colors.muted}
        style={inputStyle(colors, config.radius.md, config.typography.size.md, weight("medium"))}
      />
      {error ? <AppText tone="accent">{copy.worker.gate.phoneError}</AppText> : null}
      <PrimaryButton
        label={copy.worker.gate.continueDemo}
        onPress={() => {
          if (phone.replace(/\D/g, "").length < 8) {
            setError(true);
            return;
          }
          enterDemo();
        }}
      />
      <PrimaryButton label={copy.worker.gate.create} onPress={() => navigation.navigate("Register")} />
    </Screen>
  );
}

export function RegisterScreen({ navigation }: RegisterProps) {
  const { colors, config, copy, weight } = useTokens();
  const { workspace, saveProfile } = useWorker();
  const worker = workspace.worker;
  const [name, setName] = useState(worker.name);
  const [phone, setPhone] = useState(worker.phone);
  const [email, setEmail] = useState(worker.email);
  const [city, setCity] = useState(worker.city);
  const [category, setCategory] = useState<WorkerCategory>(worker.primaryCategory);
  const [years, setYears] = useState(String(worker.experienceYears));
  const [skills, setSkills] = useState<string[]>(worker.skillIds);
  const [error, setError] = useState("");
  function toggle(skill: SkillId) {
    setSkills((current) => (current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]));
  }
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.worker.gate.registerTitle}
      </AppText>
      <DemoNote>{copy.worker.gate.registerBody}</DemoNote>
      <Field label={copy.worker.gate.name} value={name} onChange={setName} colors={colors} radius={config.radius.md} size={config.typography.size.md} fontWeight={weight("medium")} />
      <Field label={copy.worker.gate.phone} value={phone} onChange={setPhone} colors={colors} radius={config.radius.md} size={config.typography.size.md} fontWeight={weight("medium")} />
      <Field label={copy.worker.gate.email} value={email} onChange={setEmail} colors={colors} radius={config.radius.md} size={config.typography.size.md} fontWeight={weight("medium")} />
      <Field label={copy.worker.gate.city} value={city} onChange={setCity} colors={colors} radius={config.radius.md} size={config.typography.size.md} fontWeight={weight("medium")} />
      <AppText weight="semibold">{copy.worker.gate.category}</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {workerCategories.map((item) => (
          <Chip key={item} label={copy.worker.categories[item]} selected={category === item} onPress={() => setCategory(item)} />
        ))}
      </View>
      <Field label={copy.worker.gate.experience} value={years} onChange={setYears} colors={colors} radius={config.radius.md} size={config.typography.size.md} fontWeight={weight("medium")} />
      <AppText weight="semibold">{copy.worker.gate.skills}</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {skillIds.map((skill) => (
          <Chip key={skill} label={copy.worker.skills[skill]} selected={skills.includes(skill)} onPress={() => toggle(skill)} />
        ))}
      </View>
      {error ? <AppText tone="accent">{error}</AppText> : null}
      <PrimaryButton
        label={copy.worker.gate.saveProfile}
        onPress={() => {
          if (name.trim().length < 2) {
            setError(copy.worker.gate.nameError);
            return;
          }
          if (!email.includes("@")) {
            setError(copy.worker.gate.emailError);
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
            skillIds: skills,
          });
        }}
      />
      <PrimaryButton label={copy.worker.gate.haveProfile} onPress={() => navigation.navigate("Login")} />
    </Screen>
  );
}

function Field({
  label,
  value,
  onChange,
  colors,
  radius,
  size,
  fontWeight,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  colors: { text: string; muted: string; border: string; surface: string };
  radius: number;
  size: number;
  fontWeight: TextStyle["fontWeight"];
}) {
  return (
    <View style={{ gap: 6 }}>
      <AppText weight="semibold">{label}</AppText>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholderTextColor={colors.muted}
        style={inputStyle(colors, radius, size, fontWeight)}
      />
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
  } as const;
}
