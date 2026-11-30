import { useState } from "react";
import { Switch, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { demoNotifications } from "../content/customer";
import { AppText, DemoNote, PressCard, PrimaryButton, Screen, Surface, useTokens } from "../components/ui";
import type { ProfileStackParamList } from "../navigation/types";

type ProfileProps = NativeStackScreenProps<ProfileStackParamList, "ProfileMain">;
type InfoProps = NativeStackScreenProps<ProfileStackParamList, "PersonalInfo">;
type AddressProps = NativeStackScreenProps<ProfileStackParamList, "Addresses">;
type LanguageProps = NativeStackScreenProps<ProfileStackParamList, "Language">;
type NoticeProps = NativeStackScreenProps<ProfileStackParamList, "NotificationSettings">;
type HelpProps = NativeStackScreenProps<ProfileStackParamList, "Help">;

export function NotificationsScreen() {
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        Notifications
      </AppText>
      <DemoNote>Illustrative messages. Nothing here was delivered by a live service.</DemoNote>
      {demoNotifications.map((item) => (
        <Surface key={item.id}>
          <AppText size="xs" tone="muted">
            {item.time}
          </AppText>
          <AppText weight="bold">{item.title}</AppText>
          <AppText size="sm" tone="muted">
            {item.body}
          </AppText>
        </Surface>
      ))}
    </Screen>
  );
}

export function ProfileScreen({ navigation }: ProfileProps) {
  const { appearance, setAppearance, profile, language, notificationsEnabled } = useTokens();
  const rows: { label: string; detail: string; screen: keyof ProfileStackParamList }[] = [
    { label: "Personal information", detail: profile.name, screen: "PersonalInfo" },
    { label: "Saved addresses", detail: "Sample places", screen: "Addresses" },
    { label: "Language", detail: language === "en" ? "English" : "नेपाली", screen: "Language" },
    { label: "Notifications", detail: notificationsEnabled ? "Preview on" : "Preview off", screen: "NotificationSettings" },
    { label: "Help and support", detail: "Sample contact", screen: "Help" },
  ];
  return (
    <Screen>
      <AppText size="xl" weight="bold">
        Profile
      </AppText>
      <DemoNote>{profile.note}</DemoNote>
      <Surface>
        <AppText size="lg" weight="bold">
          {profile.name}
        </AppText>
        <AppText tone="muted">{profile.phone}</AppText>
        <AppText tone="muted">{profile.email}</AppText>
      </Surface>
      <Surface>
        <AppText weight="bold">Appearance</AppText>
        <AppText size="sm" tone="muted">
          Uses the existing {appearance === "dark" ? "KaamSathi Futuristic" : "KaamSathi Premium Light"} preset.
        </AppText>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Choice label="Dark" selected={appearance === "dark"} onPress={() => setAppearance("dark")} />
          <Choice label="Light" selected={appearance === "light"} onPress={() => setAppearance("light")} />
        </View>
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

export function PersonalInfoScreen(_props: InfoProps) {
  const { profile, updateProfile, colors, config } = useTokens();
  const [draft, setDraft] = useState(profile);
  const [message, setMessage] = useState("");
  return (
    <Screen>
      <DemoNote>Edits stay in this preview. They are not saved to an account.</DemoNote>
      <Field label="Name" value={draft.name} onChange={(name) => setDraft({ ...draft, name })} colors={colors} radius={config.radius.md} />
      <Field label="Phone" value={draft.phone} onChange={(phone) => setDraft({ ...draft, phone })} colors={colors} radius={config.radius.md} />
      <Field label="Email" value={draft.email} onChange={(email) => setDraft({ ...draft, email })} colors={colors} radius={config.radius.md} />
      <PrimaryButton
        label="Keep in this preview"
        onPress={() => {
          if (draft.name.trim().length < 2 || !draft.email.includes("@")) {
            setMessage("Enter a name and an email address.");
            return;
          }
          updateProfile({ ...draft, note: profile.note });
          setMessage("Updated in this preview only.");
        }}
      />
      {message ? <AppText>{message}</AppText> : null}
    </Screen>
  );
}

export function AddressesScreen(_props: AddressProps) {
  const { addresses, addAddress, colors, config } = useTokens();
  const [label, setLabel] = useState("");
  const [line, setLine] = useState("");
  const [message, setMessage] = useState("");
  return (
    <Screen>
      <DemoNote>Addresses are sample data plus anything you add in this preview.</DemoNote>
      {addresses.map((address) => (
        <Surface key={address.id}>
          <AppText weight="bold">{address.label}</AppText>
          <AppText>{address.line}</AppText>
          <AppText size="sm" tone="muted">
            {address.note}
          </AppText>
        </Surface>
      ))}
      <Field label="Label" value={label} onChange={setLabel} colors={colors} radius={config.radius.md} />
      <Field label="Address" value={line} onChange={setLine} colors={colors} radius={config.radius.md} />
      <PrimaryButton
        label="Add preview address"
        onPress={() => {
          if (label.trim().length < 2 || line.trim().length < 4) {
            setMessage("Enter a label and an address.");
            return;
          }
          addAddress({ label: label.trim(), line: line.trim() });
          setLabel("");
          setLine("");
          setMessage("Added in this preview only.");
        }}
      />
      {message ? <AppText>{message}</AppText> : null}
    </Screen>
  );
}

export function LanguageScreen(_props: LanguageProps) {
  const { language, setLanguage } = useTokens();
  return (
    <Screen>
      <DemoNote>Language preference is stored in this preview. The sample screens stay in English.</DemoNote>
      <Choice label="English" selected={language === "en"} onPress={() => setLanguage("en")} />
      <Choice label="नेपाली" selected={language === "ne"} onPress={() => setLanguage("ne")} />
    </Screen>
  );
}

export function NotificationSettingsScreen(_props: NoticeProps) {
  const { notificationsEnabled, setNotificationsEnabled, colors } = useTokens();
  return (
    <Screen>
      <DemoNote>These switches do not register a device or send messages.</DemoNote>
      <Surface>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <AppText weight="bold">Preview notifications</AppText>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
        <AppText tone="muted">{notificationsEnabled ? "The sample inbox stays visible." : "The sample inbox is marked off."}</AppText>
      </Surface>
    </Screen>
  );
}

export function HelpScreen(_props: HelpProps) {
  return (
    <Screen>
      <DemoNote>Support details below are sample contact text from the brand preview.</DemoNote>
      <Surface>
        <AppText weight="bold">Call</AppText>
        <AppText>+977 1 234 5678</AppText>
      </Surface>
      <Surface>
        <AppText weight="bold">Email</AppText>
        <AppText>hello@kaamsathi.com</AppText>
      </Surface>
      <Surface>
        <AppText weight="bold">Daily wage and home services</AppText>
        <AppText tone="muted">
          Daily-wage customers request a crew. Home-service customers choose a sample profile. The two flows stay separate.
        </AppText>
      </Surface>
    </Screen>
  );
}

function Choice({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { colors, config } = useTokens();
  return (
    <PressCard onPress={onPress} glow={selected}>
      <AppText weight="bold">{label}</AppText>
      <AppText size="sm" tone={selected ? "accent" : "muted"}>
        {selected ? "Selected" : "Tap to use"}
      </AppText>
      <View style={{ height: 0, backgroundColor: colors.canvas, borderRadius: config.radius.sm }} />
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
