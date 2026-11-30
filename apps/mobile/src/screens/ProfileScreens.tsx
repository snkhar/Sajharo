import { useState } from "react";
import { Switch, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import appConfig from "../../app.json";
import { notificationIds, type Address } from "../content/customer";
import { displayName, fill, type Copy } from "../i18n";
import { AppText, DemoNote, PressCard, PrimaryButton, Screen, Surface, useTokens } from "../components/ui";
import { useAppMode } from "../shell";
import type { ThemeChoice } from "../theme/customer-context";
import type { ProfileStackParamList } from "../navigation/types";

type ProfileProps = NativeStackScreenProps<ProfileStackParamList, "ProfileMain">;
type InfoProps = NativeStackScreenProps<ProfileStackParamList, "PersonalInfo">;
type AddressProps = NativeStackScreenProps<ProfileStackParamList, "Addresses">;
type LanguageProps = NativeStackScreenProps<ProfileStackParamList, "Language">;
type NoticeProps = NativeStackScreenProps<ProfileStackParamList, "NotificationSettings">;
type HelpProps = NativeStackScreenProps<ProfileStackParamList, "Help">;
type SettingsProps = NativeStackScreenProps<ProfileStackParamList, "Settings">;

export function NotificationsScreen() {
  const { copy } = useTokens();
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.notifications.title}
      </AppText>
      <DemoNote>{copy.notifications.note}</DemoNote>
      {notificationIds.map((id) => {
        const item = copy.notifications[id];
        return (
          <Surface key={id}>
            <AppText size="xs" tone="muted">
              {item.time}
            </AppText>
            <AppText weight="bold">{item.title}</AppText>
            <AppText size="sm" tone="muted">
              {item.body}
            </AppText>
          </Surface>
        );
      })}
    </Screen>
  );
}

export function ProfileScreen({ navigation }: ProfileProps) {
  const { profile, copy, language, theme } = useTokens();
  const languageLabel = language === "en" ? copy.profile.english : copy.profile.nepali;
  const themeLabel = theme === "system" ? copy.settings.system : theme === "light" ? copy.settings.light : copy.settings.dark;
  const rows: { label: string; detail: string; screen: keyof ProfileStackParamList }[] = [
    { label: copy.profile.personal, detail: displayName(profile.name, copy), screen: "PersonalInfo" },
    { label: copy.profile.addresses, detail: copy.profile.addressesDetail, screen: "Addresses" },
    { label: copy.profile.settings, detail: `${languageLabel} · ${themeLabel}`, screen: "Settings" },
    { label: copy.profile.help, detail: copy.profile.helpDetail, screen: "Help" },
  ];
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        {copy.profile.title}
      </AppText>
      <DemoNote>{copy.profile.demoNote}</DemoNote>
      <Surface>
        <AppText size="lg" weight="bold">
          {displayName(profile.name, copy)}
        </AppText>
        <AppText tone="muted">{profile.phone}</AppText>
        <AppText tone="muted">{profile.email}</AppText>
      </Surface>
      {rows.map((row) => (
        <PressCard key={row.screen} onPress={() => navigation.navigate(row.screen)}>
          <AppText weight="bold">{row.label}</AppText>
          <AppText size="sm" tone="muted">
            {row.detail}
          </AppText>
        </PressCard>
      ))}
    </Screen>
  );
}

export function SettingsScreen(_props: SettingsProps) {
  const { copy, language, setLanguage, theme, setTheme, notificationsEnabled, setNotificationsEnabled, colors } = useTokens();
  const { setArea } = useAppMode();
  const themes: ThemeChoice[] = ["light", "dark", "system"];
  return (
    <Screen>
      <AppText tone="muted">{copy.settings.intro}</AppText>
      <Surface>
        <AppText weight="bold">{copy.settings.language}</AppText>
        <AppText size="sm" tone="muted">
          {copy.settings.languageDetail}
        </AppText>
        <Choice label={copy.profile.english} selected={language === "en"} onPress={() => setLanguage("en")} />
        <Choice label={copy.profile.nepali} selected={language === "ne"} onPress={() => setLanguage("ne")} />
      </Surface>
      <Surface>
        <AppText weight="bold">{copy.settings.appearance}</AppText>
        <AppText size="sm" tone="muted">
          {copy.settings.appearanceDetail}
        </AppText>
        <AppText size="sm" tone="muted">
          {copy.settings.systemDetail}
        </AppText>
        {themes.map((item) => (
          <Choice
            key={item}
            label={item === "light" ? copy.settings.light : item === "dark" ? copy.settings.dark : copy.settings.system}
            selected={theme === item}
            onPress={() => setTheme(item)}
          />
        ))}
      </Surface>
      <Surface>
        <AppText weight="bold">{copy.settings.notifications}</AppText>
        <AppText size="sm" tone="muted">
          {copy.profile.noticeNote}
        </AppText>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <AppText weight="semibold" size="sm">
            {copy.profile.noticeTitle}
          </AppText>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
        <AppText tone="muted">{notificationsEnabled ? copy.profile.noticeOn : copy.profile.noticeOff}</AppText>
      </Surface>
      <PressCard onPress={() => setArea("worker")}>
        <AppText weight="bold">{copy.settings.workerTitle}</AppText>
        <AppText size="sm" tone="muted">
          {copy.settings.workerDetail}
        </AppText>
      </PressCard>
      <Surface>
        <AppText weight="bold">{copy.settings.aboutTitle}</AppText>
        <AppText tone="muted">{copy.settings.aboutBody}</AppText>
        <AppText size="sm" weight="semibold">
          {fill(copy.settings.version, { version: appConfig.expo.version })}
        </AppText>
      </Surface>
    </Screen>
  );
}

export function PersonalInfoScreen(_props: InfoProps) {
  const { profile, updateProfile, colors, config, copy } = useTokens();
  const [draft, setDraft] = useState({ ...profile, name: displayName(profile.name, copy) });
  const [message, setMessage] = useState<"" | "invalid" | "saved">("");
  return (
    <Screen>
      <DemoNote>{copy.profile.personalNote}</DemoNote>
      <Field label={copy.profile.name} value={draft.name} onChange={(name) => setDraft({ ...draft, name })} colors={colors} radius={config.radius.md} />
      <Field label={copy.profile.phone} value={draft.phone} onChange={(phone) => setDraft({ ...draft, phone })} colors={colors} radius={config.radius.md} />
      <Field label={copy.profile.email} value={draft.email} onChange={(email) => setDraft({ ...draft, email })} colors={colors} radius={config.radius.md} />
      <PrimaryButton
        label={copy.profile.saveProfile}
        onPress={() => {
          if (draft.name.trim().length < 2 || !draft.email.includes("@")) {
            setMessage("invalid");
            return;
          }
          updateProfile({ name: draft.name.trim(), phone: draft.phone.trim(), email: draft.email.trim() });
          setMessage("saved");
        }}
      />
      {message === "invalid" ? <AppText>{copy.profile.profileInvalid}</AppText> : null}
      {message === "saved" ? <AppText>{copy.profile.profileSaved}</AppText> : null}
    </Screen>
  );
}

export function AddressesScreen(_props: AddressProps) {
  const { addresses, addAddress, colors, config, copy } = useTokens();
  const [label, setLabel] = useState("");
  const [line, setLine] = useState("");
  const [message, setMessage] = useState<"" | "invalid" | "saved">("");
  return (
    <Screen>
      <DemoNote>{copy.profile.addressNote}</DemoNote>
      {addresses.map((address) => (
        <Surface key={address.id}>
          <AppText weight="bold">{addressLabel(address, copy)}</AppText>
          <AppText>{addressLine(address, copy)}</AppText>
          <AppText size="sm" tone="muted">
            {address.kind === "sample" ? copy.profile.sampleAddressNote : copy.profile.previewAddressNote}
          </AppText>
        </Surface>
      ))}
      <Field label={copy.profile.label} value={label} onChange={setLabel} colors={colors} radius={config.radius.md} />
      <Field label={copy.profile.address} value={line} onChange={setLine} colors={colors} radius={config.radius.md} />
      <PrimaryButton
        label={copy.profile.addAddress}
        onPress={() => {
          if (label.trim().length < 2 || line.trim().length < 4) {
            setMessage("invalid");
            return;
          }
          addAddress({ label: label.trim(), line: line.trim() });
          setLabel("");
          setLine("");
          setMessage("saved");
        }}
      />
      {message === "invalid" ? <AppText>{copy.profile.addressInvalid}</AppText> : null}
      {message === "saved" ? <AppText>{copy.profile.addressSaved}</AppText> : null}
    </Screen>
  );
}

export function LanguageScreen(_props: LanguageProps) {
  const { language, setLanguage, copy } = useTokens();
  return (
    <Screen>
      <DemoNote>{copy.profile.languageNote}</DemoNote>
      <Choice label={copy.profile.english} selected={language === "en"} onPress={() => setLanguage("en")} />
      <Choice label={copy.profile.nepali} selected={language === "ne"} onPress={() => setLanguage("ne")} />
    </Screen>
  );
}

export function NotificationSettingsScreen(_props: NoticeProps) {
  const { notificationsEnabled, setNotificationsEnabled, colors, copy } = useTokens();
  return (
    <Screen>
      <DemoNote>{copy.profile.noticeNote}</DemoNote>
      <Surface>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <AppText weight="bold">{copy.profile.noticeTitle}</AppText>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
        <AppText tone="muted">{notificationsEnabled ? copy.profile.noticeOn : copy.profile.noticeOff}</AppText>
      </Surface>
    </Screen>
  );
}

export function HelpScreen(_props: HelpProps) {
  const { copy } = useTokens();
  return (
    <Screen>
      <DemoNote>{copy.profile.helpNote}</DemoNote>
      <Surface>
        <AppText weight="bold">{copy.profile.call}</AppText>
        <AppText>+977 1 234 5678</AppText>
      </Surface>
      <Surface>
        <AppText weight="bold">{copy.profile.emailLabel}</AppText>
        <AppText>hello@kaamsathi.com</AppText>
      </Surface>
      <Surface>
        <AppText weight="bold">{copy.profile.flowsTitle}</AppText>
        <AppText tone="muted">{copy.profile.flowsBody}</AppText>
      </Surface>
    </Screen>
  );
}

function addressLabel(address: Address, copy: Copy) {
  if (address.kind === "custom") return address.label;
  return address.id === "home" ? copy.profile.samples.home : copy.profile.samples.site;
}

function addressLine(address: Address, copy: Copy) {
  if (address.kind === "custom") return address.line;
  return address.id === "home" ? copy.profile.samples.homeLine : copy.profile.samples.siteLine;
}

function Choice({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { copy } = useTokens();
  return (
    <PressCard onPress={onPress} glow={selected}>
      <AppText weight="bold">{label}</AppText>
      <AppText size="sm" tone={selected ? "accent" : "muted"}>
        {selected ? copy.common.selected : copy.common.tapToUse}
      </AppText>
    </PressCard>
  );
}

function Field({
  label,
  value,
  onChange,
  colors,
  radius,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  colors: { text: string; muted: string; border: string; surface: string };
  radius: number;
}) {
  return (
    <View style={{ gap: 6 }}>
      <AppText weight="semibold">{label}</AppText>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholderTextColor={colors.muted}
        style={{
          minHeight: 48,
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: radius,
          color: colors.text,
          backgroundColor: colors.surface,
          paddingHorizontal: 12,
        }}
      />
    </View>
  );
}
